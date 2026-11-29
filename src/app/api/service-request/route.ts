import { equipmentOptions, formatRequest, maxPhotoSize, requestFields, urgencyOptions } from "@/content/request";
import { siteUrl } from "@/content/site";
import { deliverRequest, emailDeliveryEnabled } from "@/lib/request-delivery";

const maxRequestSize = maxPhotoSize + 64 * 1024;
const photoExtensions = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as const;

class RequestTooLarge extends Error {}

async function readForm(request: Request) {
  if (Number(request.headers.get("content-length")) > maxRequestSize) throw new RequestTooLarge();
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data") || !request.body) {
    throw new Error("Expected a multipart form");
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;

  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxRequestSize) {
      await reader.cancel();
      throw new RequestTooLarge();
    }
    chunks.push(value);
  }

  return new Response(new Uint8Array(Buffer.concat(chunks)), {
    headers: { "Content-Type": request.headers.get("content-type")! },
  }).formData();
}

function photoExtension(type: string, bytes: Buffer) {
  if (type === "image/jpeg" && bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) {
    return photoExtensions[type];
  }
  if (type === "image/png" && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    return photoExtensions[type];
  }
  if (type === "image/webp" && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") {
    return photoExtensions[type];
  }
}

function error(message: string, status: number, field?: string) {
  return Response.json({ message, field }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const originHost = origin ? URL.parse(origin)?.host : null;
  const siteHosts = [new URL(request.url).host, request.headers.get("host"), new URL(siteUrl).host];
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
    (origin && (!originHost || !siteHosts.includes(originHost)))) {
    return error("Please open the request form on our contact page.", 403);
  }

  let form: FormData;
  try {
    form = await readForm(request);
  } catch (cause) {
    return cause instanceof RequestTooLarge
      ? error("Choose an equipment photo under 3 MB.", 413, "photo")
      : error("We couldn’t read your request. Please try again.", 400);
  }

  if (form.get("company-website")) return error("We couldn’t accept this request. Please call us.", 400);

  const fields: Record<string, string> = {};
  for (const field of requestFields) {
    const { name, label, max } = field;
    const value = form.get(name) ?? ("optional" in field ? "" : null);
    if (typeof value !== "string" || value.trim().length > max) {
      return error(`Check the ${label.toLowerCase()} field.`, 400, name);
    }
    fields[name] = value.trim();
  }
  if (!fields.name) return error("Enter your name.", 400, "name");
  if (!/^[+\d().\s-]{7,32}$/.test(fields.phone) || fields.phone.replace(/\D/g, "").length < 7) {
    return error("Enter a phone number we can call.", 400, "phone");
  }
  if (fields.email && !/^[^\s@,<>"\r\n]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/i.test(fields.email)) {
    return error("Enter an email address like name@example.com.", 400, "email");
  }
  if (!equipmentOptions.includes(fields.equipment)) return error("Choose an equipment type.", 400, "equipment");
  if (!fields.location) return error("Enter your city or postal code.", 400, "location");
  if (!urgencyOptions.some((option) => option === fields.urgency)) {
    return error("Choose when you need help.", 400, "urgency");
  }
  if (form.get("consent") !== "on") return error("Confirm we can use your details to respond.", 400, "consent");

  let attachment;
  const photo = form.get("photo");
  if (photo instanceof File && photo.size > 0) {
    if (photo.size > maxPhotoSize) return error("Choose an equipment photo under 3 MB.", 413, "photo");
    const bytes = Buffer.from(await photo.arrayBuffer());
    const extension = photoExtension(photo.type, bytes);
    if (!extension) return error("Choose a JPEG, PNG, or WebP photo.", 400, "photo");
    attachment = { filename: `equipment-photo.${extension}`, content: bytes.toString("base64") };
  }

  if (!emailDeliveryEnabled()) return error("Online sending is unavailable. Open an email draft or call us.", 503);

  try {
    await deliverRequest(fields, formatRequest(form), attachment);
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("Mobility HQ service request delivery failed");
    return error("We couldn’t send your request. Your details are still here. Try again, open an email draft, or call us.", 502);
  }
}
