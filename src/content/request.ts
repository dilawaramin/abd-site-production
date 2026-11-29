import { equipment } from "@/content/guides";

export const equipmentOptions = [...equipment.map(({ title }) => title), "Other or not sure"];
export const urgencyOptions = ["Flexible", "In the next few days", "Urgent / same-day"] as const;
export const maxPhotoSize = 3 * 1024 * 1024;
export const photoTypes = ["image/jpeg", "image/png", "image/webp"] as const;

export const requestFields = [
  { name: "name", label: "Your name", max: 100 },
  { name: "phone", label: "Phone", max: 32 },
  { name: "email", label: "Email", max: 160, optional: true },
  { name: "equipment", label: "Equipment", max: 80 },
  { name: "location", label: "City or postal code", max: 100 },
  { name: "urgency", label: "Timing", max: 30 },
  { name: "notes", label: "Equipment details", max: 1200, optional: true },
] as const;

export function formatRequest(form: FormData) {
  return requestFields
    .map(({ name, label, max }) => {
      const value = form.get(name);
      return typeof value === "string" && value.trim() ? `${label}: ${value.trim().slice(0, max)}` : null;
    })
    .filter(Boolean)
    .join("\n");
}
