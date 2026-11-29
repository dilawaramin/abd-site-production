import { ContactBand, FaqList, FaqSchema, Intro, SectionHeading } from "@/components/site-parts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Mobility Equipment Service FAQ",
  "Find answers about scooter repair costs, preparing for a hospital bed delivery, damage reports, and evening and weekend visits.",
  "/faq",
);

export default function FaqPage() {
  return (
    <>
      <Intro eyebrow="FAQ" title="Questions about a visit"
        description="Learn what affects repair costs, how to prepare for a delivery, and what to do when you need help today." />
      <section className="section">
        <SectionHeading title="Common service questions" />
        <FaqList />
      </section>
      <ContactBand />
      <FaqSchema />
    </>
  );
}
