import { ChevronDownIcon, EnvelopeClosedIcon, MobileIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";
import type { Guide } from "@/content/guides";
import { cities, faqs, workExamples } from "@/content/guides";
import { contactDetails, serviceCards } from "@/content/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
  }} />;
}

export function RequestActions({ dark = false }: { dark?: boolean }) {
  return (
    <div className="actions">
      <Link className="button primary" href="/contact#request">Request service</Link>
      <a className={`button ${dark ? "on-dark" : "outline"}`} href={contactDetails.phones[0].href}>
        <MobileIcon aria-hidden /> Call now
      </a>
    </div>
  );
}

type Photo = { src: string; alt: string; position?: string };

export function Intro({
  eyebrow, title, description, photo, children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  photo?: Photo;
  children?: React.ReactNode;
}) {
  return (
    <section className={`intro dark ${photo ? "with-photo" : ""}`} aria-labelledby="page-title">
      <div className="intro-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="page-title">{title}</h1>
        <p>{description}</p>
        {children}
      </div>
      {photo && (
        <div className="intro-photo">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 760px) 95vw, (max-width: 1320px) 44vw, 580px"
            style={{ objectPosition: photo.position }}
            preload
          />
        </div>
      )}
    </section>
  );
}

export function SectionHeading({
  eyebrow, title, link,
}: { eyebrow?: string; title: string; link?: { href: string; label: string } }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {link && <Link className="text-link" href={link.href}>{link.label}</Link>}
    </div>
  );
}

export function ServiceCards() {
  return (
    <div className="card-grid">
      {serviceCards.map((service) => (
        <article className="card" key={service.id} id={service.id}>
          <Link className="card-link" href={`/services/${service.id}`}>
            <div className="service-art" data-service={service.id}>
              <Image src={service.image} alt={service.alt} width={1448} height={1086}
                sizes="(max-width: 660px) 77vw, (max-width: 1020px) 32vw, 330px" />
            </div>
            <div className="card-copy">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="card-label">Service details</span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

export function GuideCards({
  items, base, label = "Learn more",
}: { items: readonly Pick<Guide, "id" | "title" | "description">[]; base: string; label?: string }) {
  return (
    <div className="card-grid">
      {items.map((item) => (
        <article className="card" key={item.id}>
          <Link className="card-link" href={`${base}/${item.id}`}>
            <div className="card-copy">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="card-label">{label}</span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

export function ExampleCards() {
  return (
    <div className="card-grid">
      {workExamples.map((example) => (
        <article className="card" key={example.title}>
          <div className="example-photo">
            <Image alt={example.alt} src={example.image} fill
              sizes="(max-width: 660px) 94vw, (max-width: 1320px) 31vw, 400px" />
          </div>
          <div className="card-copy">
            <h3>{example.title}</h3>
            <p>{example.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ServiceMap({ onAreaPage = false }: { onAreaPage?: boolean }) {
  return (
    <div className="service-map dark">
      <div className="map-graphic" aria-hidden="true">
        <div className="map-lake"><span>Lake Ontario</span></div>
        {cities.map(({ id, title, x, y }) => (
          <span className="map-pin" key={id} data-city={id}
            style={{ left: `${x}%`, top: `${y}%` }}>{title}</span>
        ))}
      </div>
      <div className="map-copy">
        <h3>Find your city</h3>
        <ul>
          {cities.map(({ id, title }) => (
            <li key={id}><a href={`${onAreaPage ? "" : "/service-areas"}#city-${id}`}>{title}</a></li>
          ))}
        </ul>
        <p>Nearby community? <Link href="/contact">Ask about your location.</Link></p>
      </div>
    </div>
  );
}

export function FaqList() {
  return (
    <div className="faq-list">
      {faqs.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}<ChevronDownIcon aria-hidden /></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqSchema() {
  return <JsonLd data={{
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  }} />;
}

export function ContactBand() {
  return (
    <section className="contact-band" data-reveal>
      <div>
        <h2>Let’s talk about your equipment.</h2>
        <p>Tell us what you have, where it’s located, and when you need help.</p>
      </div>
      <RequestActions />
    </section>
  );
}

export function ContactLinks() {
  return (
    <div className="contact-links">
      {contactDetails.phones.map((phone) => (
        <a className="text-link" href={phone.href} key={phone.href}>
          <MobileIcon aria-hidden /> {phone.display} <span>{phone.label}</span>
        </a>
      ))}
      <a className="text-link" href={`mailto:${contactDetails.email}`}>
        <EnvelopeClosedIcon aria-hidden /> {contactDetails.email}
      </a>
    </div>
  );
}
