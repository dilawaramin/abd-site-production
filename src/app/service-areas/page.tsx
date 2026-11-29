import { ContactBand, Intro, ServiceMap, SectionHeading } from "@/components/site-parts";
import { cities } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Mobility Equipment Service Areas in Toronto & the GTA",
  "Check on-site mobility equipment service in Toronto, Mississauga, Brampton, Vaughan, Markham, Oakville, and Hamilton.",
  "/service-areas",
);

export default function ServiceAreas() {
  return (
    <>
      <Intro eyebrow="Service areas" title="On-site service across the GTA"
        description="We come to homes, care facilities, and other service locations in the Greater Toronto Area. For nearby communities, contact us to confirm availability." />
      <section className="section">
        <SectionHeading title="Greater Toronto and nearby cities" />
        <ServiceMap onAreaPage />
      </section>
      <section className="section" data-reveal>
        <SectionHeading title="Plan a visit in your city" />
        <div className="card-grid">
          {cities.map(({ id, title, description, tips }) => (
            <article className="card card-copy" id={`city-${id}`} key={id} tabIndex={-1}>
              <h3>{title}</h3>
              <p>{description}</p>
              <p>{tips}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
