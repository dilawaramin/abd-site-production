import type { Guide } from "@/content/guides";
import { ContactBand, Intro, RequestActions, SectionHeading } from "@/components/site-parts";

export function GuidePage({
  guide, eyebrow, indexLink, detailHeading,
}: { guide: Guide; eyebrow: string; indexLink: { href: string; label: string }; detailHeading: string }) {
  return (
    <>
      <Intro eyebrow={eyebrow} title={guide.heading} description={guide.description}>
        <RequestActions dark />
      </Intro>
      <section className="section">
        <SectionHeading title={detailHeading} link={indexLink} />
        <div className="prose-panel">{guide.details.map((text) => <p key={text}>{text}</p>)}</div>
      </section>
      <ContactBand />
    </>
  );
}
