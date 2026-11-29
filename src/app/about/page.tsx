import { ContactBand, Intro, SectionHeading } from "@/components/site-parts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "About Our On-Site Mobility Equipment Team",
  "Meet Mobility HQ, a two-person team that services mobility equipment in homes, hospitals, care facilities, and transit settings across the GTA.",
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <Intro eyebrow="About Mobility HQ" title="A two-person team that comes to you"
        description="We started Mobility HQ to help people stay independent by keeping the equipment they use every day in working order."
        photo={{ src: "/home/hero-coverage.jpg", alt: "A wheelchair in a care facility hallway" }} />
      <section className="section">
        <SectionHeading title="Why we do this work" />
        <div className="prose-panel">
          <p>Arranging transport for a wheelchair, scooter, or hospital bed can be a job on its own. We bring diagnostics, repairs, setup, and delivery to homes, hospitals, long-term care facilities, and other settings where people need their equipment.</p>
          <p>We have more than three years of hands-on experience with mobility equipment across Southern Ontario. When timing is difficult, ask us about evening, weekend, or holiday appointments.</p>
          <p>If equipment was damaged, we can discuss a report. For a facility or partner visit, tell us what your team needs for access, purchasing, and documentation before we schedule the work.</p>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
