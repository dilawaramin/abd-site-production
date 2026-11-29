import { Intro } from "@/components/site-parts";
import { contactDetails } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Privacy",
  "How Mobility HQ uses contact information, service request details, and optional equipment photos.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <>
      <Intro eyebrow="Privacy" title="Your information and service requests"
        description="This page explains what you share when you contact Mobility HQ and how we use it to arrange service." />
      <section className="section prose-panel">
        <h2>What we collect and why</h2>
        <p>A service request asks for your name, phone number, equipment type, and location. You can also share an email address, equipment details, or an equipment photo. We use those details to respond, assess the request, and coordinate service. Please keep medical records, resident or patient names, and photos of people out of your request.</p>
        <h2>How a request is handled</h2>
        <p>Our email providers deliver and store messages. Where configured, a service management provider may receive contact and scheduling details to help us track the request. Equipment photos sent through the form go to our service inbox. We keep request records as needed for service, follow-up, and recordkeeping.</p>
        <h2>Site measurement</h2>
        <p>Where analytics are enabled, we use Plausible to measure aggregate visits, call link taps, and successful request submissions. Site analytics receive event names and page information. Form entries and uploaded photos stay out of analytics.</p>
        <h2>Privacy enquiries</h2>
        <p>To ask about our handling of your information, or to request access or a correction, email <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>.</p>
      </section>
    </>
  );
}
