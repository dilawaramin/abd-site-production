import { ContactBand, GuideCards, Intro, SectionHeading } from "@/components/site-parts";
import { audiences } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Mobility Support for Families, Care Facilities & Partners",
  "See how Mobility HQ coordinates on-site service for families, hospitals, long-term care homes, equipment dealers, movers, and travel partners.",
  "/for",
);

export default function AudiencesPage() {
  return (
    <>
      <Intro eyebrow="Who we serve" title="Support for families, facilities, and partners"
        description="Find out how to arrange a visit at home, coordinate service for a facility, or plan an equipment handoff." />
      <section className="section">
        <SectionHeading title="Choose the support you need" />
        <GuideCards items={audiences} base="/for" />
      </section>
      <ContactBand />
    </>
  );
}
