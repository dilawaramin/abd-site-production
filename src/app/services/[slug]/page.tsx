import { notFound } from "next/navigation";
import { ContactBand, Intro, JsonLd, RequestActions, SectionHeading } from "@/components/site-parts";
import { contactDetails, serviceCards, serviceCatalog, siteUrl } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceCards.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = serviceCards.find(({ id }) => id === slug);
  if (!service) notFound();
  return pageMetadata(`${service.title} for Mobility Equipment in Toronto`, service.description, `/services/${slug}`);
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = serviceCards.find(({ id }) => id === slug);
  const catalog = serviceCatalog.find(({ id }) => id === slug);
  if (!service || !catalog) notFound();

  return (
    <>
      <Intro eyebrow="On-site services" title={service.title} description={catalog.summary}>
        <RequestActions dark />
      </Intro>
      <section className="section">
        <SectionHeading title="What we can help with" link={{ href: "/services", label: "All services" }} />
        <div className="card-grid">
          {catalog.groups.map(({ name, items }) => (
            <article className="card card-copy" key={name}>
              <h3>{name}</h3>
              <ul className="bullet-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <ContactBand />
      <JsonLd data={{
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: `${siteUrl}/services/${slug}`,
        areaServed: contactDetails.area,
        provider: { "@id": `${siteUrl}/#business` },
      }} />
    </>
  );
}
