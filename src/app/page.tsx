import { ClockIcon, GearIcon, GlobeIcon } from "@radix-ui/react-icons";
import {
  ContactBand, ExampleCards, FaqList, GuideCards, Intro, RequestActions,
  SectionHeading, ServiceCards, ServiceMap,
} from "@/components/site-parts";
import { audiences } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Mobility Equipment Service in Toronto & the GTA",
  "On-site repairs, installation, and delivery for wheelchairs, scooters, hospital beds, and more. Evening, weekend, and holiday appointments available.",
  "/",
);

const facts = [
  { Icon: GlobeIcon, title: "On-site across the GTA", detail: "Homes, facilities, and nearby communities" },
  { Icon: ClockIcon, title: "After-hours visits", detail: "Evenings, weekends, and holidays" },
  { Icon: GearIcon, title: "3+ years of experience", detail: "Specializing in mobility equipment" },
];

const steps = [
  { title: "Tell us what you need", detail: "Call or send a request with your equipment model, your location, and when you need help." },
  { title: "We assess the job", detail: "We’ll ask what happened, confirm what we can check, and talk through the visit." },
  { title: "We do the work on site", detail: "We repair or set up the equipment where you use it, or explain what parts or follow-up it needs." },
];

export default function Home() {
  return (
    <>
      <Intro
        eyebrow="Greater Toronto Area"
        title={<>Mobility service,<br /><em>at your door.</em></>}
        description="We repair, set up, and deliver wheelchairs, scooters, hospital beds, and other mobility equipment, with evening and weekend appointments."
        photo={{
          src: "/home/hero-mobility-scooter.jpg",
          alt: "Graphite mobility scooter with red accents on a dark studio backdrop",
          product: true,
        }}
      >
        <RequestActions dark />
      </Intro>

      <ul className="trust-strip" aria-label="Service at a glance">
        {facts.map(({ Icon, title, detail }) => (
          <li key={title}>
            <span className="fact-icon"><Icon aria-hidden /></span>
            <div><strong>{title}</strong><span>{detail}</span></div>
          </li>
        ))}
      </ul>

      <section className="section" data-reveal>
        <SectionHeading eyebrow="Services" title="Repairs, setup, and delivery"
          link={{ href: "/services", label: "View all services" }} />
        <ServiceCards />
      </section>

      <section className="section process dark" data-reveal>
        <SectionHeading eyebrow="How it works" title="What to expect from a visit" />
        <ol className="steps">
          {steps.map(({ title, detail }) => (
            <li key={title}><h3>{title}</h3><p>{detail}</p></li>
          ))}
        </ol>
      </section>

      <section className="section" data-reveal>
        <SectionHeading eyebrow="Who we serve" title="Get help where you need it" />
        <GuideCards items={audiences} base="/for" />
      </section>

      <section className="section" data-reveal>
        <SectionHeading eyebrow="Service examples" title="What an on-site visit can cover"
          link={{ href: "/work", label: "See service examples" }} />
        <p className="section-lead">Illustrative examples of the work we can discuss when you call.</p>
        <ExampleCards />
      </section>

      <section className="section" data-reveal>
        <SectionHeading eyebrow="Service area" title="Across Toronto and the GTA"
          link={{ href: "/service-areas", label: "Explore coverage" }} />
        <ServiceMap />
      </section>

      <section className="section" data-reveal>
        <SectionHeading title="Frequently asked questions" link={{ href: "/faq", label: "Read the FAQ" }} />
        <FaqList />
      </section>
      <ContactBand />
    </>
  );
}
