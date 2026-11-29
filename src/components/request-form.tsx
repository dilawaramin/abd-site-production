"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { trackEvent } from "@/components/site-enhancements";
import { equipmentOptions, formatRequest, maxPhotoSize, photoTypes, urgencyOptions } from "@/content/request";
import { contactDetails } from "@/content/site";

function openDraft(form: FormData) {
  const photo = form.get("photo");
  const text = formatRequest(form) + (photo instanceof File && photo.size > 0
    ? "\n\nI’ll attach an equipment photo to this email."
    : "");
  const subject = form.get("urgency") === urgencyOptions[2] ? "Urgent / same-day service request" : "Mobility equipment service request";
  window.location.href = `mailto:${contactDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}

export function RequestForm({ online }: { online: boolean }) {
  const [urgent, setUrgent] = useState(false);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [issue, setIssue] = useState<{ message: string; field?: string }>();
  const formRef = useRef<HTMLFormElement>(null);

  function showIssue(message: string, field?: string) {
    setIssue({ message, field });
    if (field) document.getElementById(`request-${field}`)?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setIssue(undefined);
    setSent(false);
    if (!online) {
      openDraft(data);
      return;
    }

    const photo = data.get("photo");
    if (photo instanceof File && photo.size > maxPhotoSize) {
      showIssue("Choose an equipment photo under 3 MB.", "photo");
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/service-request", { method: "POST", body: data });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        showIssue(result.message || "We couldn’t send your request. Try again or call us.", result.field);
        return;
      }

      form.reset();
      setUrgent(false);
      setSent(true);
      trackEvent("Service Request");
    } catch {
      showIssue("We couldn’t send your request. Your details are still here. Try again, open an email draft, or call us.");
    } finally {
      setPending(false);
    }
  }

  function draft() {
    if (formRef.current?.reportValidity()) openDraft(new FormData(formRef.current));
  }

  const errorProps = (name: string) => issue?.field === name
    ? { "aria-invalid": true as const, "aria-describedby": "request-error" }
    : {};

  return (
    <form ref={formRef} className="request-form" onSubmit={submit} aria-label="Service request"
      method="post" action="/api/service-request" encType="multipart/form-data">
      <p className="small">Fields marked optional can be left blank.</p>
      {!online && <p className="form-note">This opens a draft in your email app. Send the draft to finish your request.</p>}
      <div className="field-grid">
        <label htmlFor="request-name">Your name
          <input id="request-name" name="name" autoComplete="name" required maxLength={100} {...errorProps("name")} />
        </label>
        <label htmlFor="request-phone">Phone
          <input id="request-phone" name="phone" type="tel" autoComplete="tel" required
            minLength={7} maxLength={32} {...errorProps("phone")} />
        </label>
        <label htmlFor="request-email">Email <span>(optional)</span>
          <input id="request-email" name="email" type="email" autoComplete="email" maxLength={160} {...errorProps("email")} />
        </label>
        <label htmlFor="request-location">City or postal code
          <input id="request-location" name="location" required maxLength={100} {...errorProps("location")} />
        </label>
        <label htmlFor="request-equipment">Equipment
          <select id="request-equipment" name="equipment" defaultValue="" required {...errorProps("equipment")}>
            <option value="" disabled>Choose equipment</option>
            {equipmentOptions.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label htmlFor="request-urgency">When do you need help?
          <select id="request-urgency" name="urgency" defaultValue="" required {...errorProps("urgency")}
            onChange={(event) => setUrgent(event.target.value === urgencyOptions[2])}>
            <option value="" disabled>Choose timing</option>
            {urgencyOptions.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      {urgent && (
        <p className="form-note" role="status">
          For urgent or same-day requests, <a href={contactDetails.phones[0].href}>call {contactDetails.phones[0].display}</a> to confirm availability.
        </p>
      )}
      <label htmlFor="request-notes">Equipment details <span>(optional)</span>
        <textarea id="request-notes" name="notes" rows={3} maxLength={1200}
          placeholder="Make, model, and what you need help with" {...errorProps("notes")} />
      </label>
      {online && (
        <label htmlFor="request-photo">Equipment photo <span>(optional)</span>
          <input id="request-photo" name="photo" type="file" accept={photoTypes.join(",")} {...errorProps("photo")} />
        </label>
      )}
      <p className="small">{online ? "JPEG, PNG, or WebP up to 3 MB. " : "You can attach a photo in your email app. "}Keep faces and medical information out of photos and notes.</p>
      <div hidden>
        <label htmlFor="request-company-website">Company website</label>
        <input id="request-company-website" name="company-website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent" htmlFor="request-consent">
        <input id="request-consent" name="consent" type="checkbox" required {...errorProps("consent")} />
        <span>Mobility HQ can use these details to respond to my request. <Link href="/privacy">Privacy policy</Link></span>
      </label>
      {issue && <p className="form-error" id="request-error" role="alert">{issue.message}</p>}
      {sent && <p className="form-success" role="status">Request received. We’ll follow up using the contact information you shared.</p>}
      <div className="actions">
        <button type="submit" className="button primary" disabled={pending}>
          {pending ? "Sending…" : online ? "Send service request" : "Open email draft"}
        </button>
        {online && issue && <button className="button outline" type="button" onClick={draft}>Open email draft</button>}
      </div>
      <noscript>Please call or email us to request service.</noscript>
    </form>
  );
}
