import { ContactBand, ExampleCards, Intro, SectionHeading } from "@/components/site-parts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Mobility Equipment Service Examples",
  "See examples of what an on-site service visit can cover, from scooter diagnostics to hospital bed setup and equipment damage assessments.",
  "/work",
);

export default function WorkPage() {
  return (
    <>
      <Intro eyebrow="Service examples" title="What we look at on site"
        description="These illustrative scenarios show how we approach common requests for repairs, setup, and move support." />
      <section className="section">
        <SectionHeading title="Common service scenarios" />
        <ExampleCards />
      </section>
      <ContactBand />
    </>
  );
}
