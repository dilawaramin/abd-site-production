import { createHash } from "node:crypto";
import { contactDetails } from "@/content/site";

type Attachment = { filename: string; content: string };

export function emailDeliveryEnabled() {
  return Boolean(process.env.MHQ_RESEND_API_KEY && process.env.MHQ_REQUEST_FROM);
}

async function sendEmail(key: string, message: {
  to: string[];
  subject: string;
  text: string;
  reply_to?: string;
  attachments?: Attachment[];
}) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.MHQ_RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": key,
    },
    body: JSON.stringify({ from: process.env.MHQ_REQUEST_FROM, ...message }),
    signal: AbortSignal.timeout(7000),
    redirect: "error",
  });
  if (!response.ok) throw new Error(`Email provider returned ${response.status}`);
}

async function forwardToCrm(key: string, fields: Record<string, string>) {
  const url = process.env.MHQ_CRM_WEBHOOK_URL;
  const token = process.env.MHQ_CRM_WEBHOOK_TOKEN;
  if (!url || !token) return;

  const endpoint = new URL(url);
  if (endpoint.protocol !== "https:") throw new Error("CRM endpoint must use HTTPS");

  const { name, phone, email, equipment, location, urgency } = fields;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "Idempotency-Key": key,
    },
    body: JSON.stringify({ requestId: key, name, phone, email, equipment, location, urgency }),
    signal: AbortSignal.timeout(5000),
    redirect: "error",
  });
  if (!response.ok) throw new Error(`CRM returned ${response.status}`);
}

export async function deliverRequest(fields: Record<string, string>, text: string, attachment?: Attachment) {
  const key = createHash("sha256").update(text).update(attachment?.content ?? "").digest("hex");
  const urgent = fields.urgency === "Urgent / same-day";

  await sendEmail(`service-${key}`, {
    to: [process.env.MHQ_REQUEST_TO || contactDetails.email],
    subject: urgent ? "Urgent / same-day request · Mobility HQ" : "New service request · Mobility HQ",
    text,
    reply_to: fields.email || undefined,
    attachments: attachment ? [attachment] : undefined,
  });

  const followUp = [forwardToCrm(key, fields)];
  if (fields.email) {
    followUp.push(sendEmail(`confirmation-${key}`, {
      to: [fields.email],
      subject: "We received your Mobility HQ service request",
      text: `Thanks for contacting Mobility HQ. We received your request and will follow up using the contact information you provided. If your request is urgent, please call ${contactDetails.phones[0].display} to discuss availability.`,
      reply_to: contactDetails.email,
    }));
  }

  const [crm, confirmation] = await Promise.allSettled(followUp);
  if (crm.status === "rejected") console.error("Mobility HQ CRM forwarding failed");
  if (confirmation?.status === "rejected") console.error("Mobility HQ confirmation email failed");
}
