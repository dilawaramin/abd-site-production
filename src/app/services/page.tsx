import { ContactBand, Intro, RequestActions, SectionHeading, ServiceCards } from "@/components/site-parts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Mobility Equipment Repair, Installation & Delivery in Toronto",
  "Compare on-site mobility equipment repairs and diagnostics, setup, delivery, and move support across the Greater Toronto Area.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <Intro
        eyebrow="Mobility equipment services"
        title="Repairs, installation, and delivery"
        description="From diagnosing a fault to getting a bed set up at its destination, we work where you use your equipment.">
        <RequestActions dark />
      </Intro>
      <section className="section">
        <SectionHeading title="Choose a service" link={{ href: "/equipment", label: "Browse by equipment" }} />
        <ServiceCards />
      </section>
      <ContactBand />
    </>
  );
}
