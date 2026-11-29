import { ContactLinks, Intro } from "@/components/site-parts";
import { RequestForm } from "@/components/request-form";
import { contactDetails } from "@/content/site";
import { emailDeliveryEnabled } from "@/lib/request-delivery";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "Request Mobility Equipment Service in Toronto",
  "Request mobility equipment repairs, setup, or delivery online, or call Mobility HQ directly to discuss urgent or same-day needs.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <Intro eyebrow="Contact Mobility HQ" title="Request service"
        description="Tell us what equipment you have, where it is, and how soon you need help." />
      <section className="section contact-layout" aria-labelledby="request-title">
        <div className="request-panel" id="request">
          <h2 id="request-title">Tell us what you need</h2>
          <RequestForm online={emailDeliveryEnabled()} />
        </div>
        <aside className="contact-side dark">
          <h2>Call or email us</h2>
          <p>Need help today? Call the main line to discuss same-day availability.</p>
          <ContactLinks />
          <h3>Appointment availability</h3>
          <p>{contactDetails.availability}.</p>
          <h3>On-site coverage</h3>
          <p>{contactDetails.area}.</p>
        </aside>
      </section>
    </>
  );
}
