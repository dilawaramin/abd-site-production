import { ContactBand, GuideCards, Intro, SectionHeading } from "@/components/site-parts";
import { equipment } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Equipment We Service in Toronto & the GTA",
  "Find on-site service for wheelchairs, scooters, hospital beds, patient lifts, walkers, and bath and transfer equipment.",
  "/equipment",
);

export default function EquipmentPage() {
  return (
    <>
      <Intro eyebrow="What we work on" title="Equipment we service"
        description="Find your equipment type to see what we can help with and what to tell us when you request a visit." />
      <section className="section">
        <SectionHeading title="Find your equipment" />
        <GuideCards items={equipment} base="/equipment" label="Equipment details" />
      </section>
      <ContactBand />
    </>
  );
}
