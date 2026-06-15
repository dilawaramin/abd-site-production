import type { Metadata } from "next";
import { ArrowRightIcon } from "@radix-ui/react-icons";
import { Button, Heading, Text } from "@radix-ui/themes";
import Image from "next/image";
import Link from "next/link";
import {
  aboutHighlights,
  aboutParagraphs,
  contactDetails,
  trustItems,
} from "@/content/site";
import styles from "@/styles/site.module.css";

export const metadata: Metadata = {
  title: "About",
};

const aboutPhotos = [
  {
    alt: "Hospital bed and care equipment in a clinical room",
    src: "/about/where-we-show-up.jpg",
  },
  {
    alt: "Blue mobility scooter parked outside a brick building",
    src: "/about/what-we-focus-on.jpg",
  },
  {
    alt: "Blood pressure monitor and diagnostic medical supplies",
    src: "/about/why-people-call-us.jpg",
  },
] as const;

export default function AboutPage() {
  return (
    <main className={`${styles.page} ${styles.aboutPage}`}>
      <header className={styles.aboutHero}>
        <div className={styles.aboutHeroCopy}>
          <span className={styles.sectionEyebrow}>About Mobility HQ</span>
          <Heading as="h1" className={styles.aboutHeroTitle} size="8">
            Practical service with a care-first mindset
          </Heading>
          <Text as="p" className={styles.aboutHeroText} size="4">
            Mobility HQ is built around responsiveness, trust, and helping people
            keep their equipment working when independence depends on it.
          </Text>
        </div>

        <dl className={styles.aboutHeroFacts} aria-label="Mobility HQ at a glance">
          {trustItems.map((item) => (
            <div className={styles.aboutHeroFact} key={item.label}>
              <dt className={styles.factLabel}>{item.label}</dt>
              <dd className={styles.factValue}>{item.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section className={styles.aboutStorySection}>
        <div className={styles.storyCard}>
          <span className={styles.sectionEyebrow}>Our story</span>
          <Heading as="h2" className={styles.splitTitle} size="6">
            Experience that stays close to the real-life use case
          </Heading>
          <div className={styles.copyStack}>
            {aboutParagraphs.map((paragraph) => (
              <Text as="p" className={styles.bodyText} key={paragraph} size="3">
                {paragraph}
              </Text>
            ))}
          </div>
        </div>

        <aside className={styles.aboutAside}>
          <div className={styles.aboutAsideBlock}>
            <h3 className={styles.asideTitle}>Where we work</h3>
            <p className={styles.asideProse}>
              Long-term care, hospitals, private homes, and airports in the
              Greater Toronto Area and surrounding communities.
            </p>
          </div>

          <div className={styles.aboutAsideBlock}>
            <h3 className={styles.asideTitle}>At a glance</h3>
            <dl className={styles.factList}>
              {trustItems.map((item) => (
                <div className={styles.factItem} key={item.label}>
                  <dt className={styles.factLabel}>{item.label}</dt>
                  <dd className={styles.factValue}>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </section>

      <section className={`${styles.section} ${styles.aboutShowSection}`}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>What defines the business</span>
            <Heading as="h2" className={styles.sectionTitle} size="7">
              Service built on showing up
            </Heading>
          </div>

        </div>

        <div className={styles.metricGrid}>
          {aboutHighlights.map((item, index) => (
            <div className={styles.metricCard} key={item.title}>
              <div className={styles.aboutMetricPhoto}>
                <Image
                  alt={aboutPhotos[index].alt}
                  className={styles.aboutPhotoImage}
                  fill
                  sizes="(max-width: 720px) 100vw, 33vw"
                  src={aboutPhotos[index].src}
                />
              </div>
              <Heading as="h3" className={styles.cardTitle} size="4">
                {item.title}
              </Heading>
              <Text as="p" className={styles.metricDescription} size="3">
                {item.description}
              </Text>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection} aria-label="Get in touch">
        <div className={`${styles.ctaCard} ${styles.aboutCtaCard}`}>
          <div className={styles.ctaText}>
            <h2 className={styles.ctaTitle}>Need support for equipment?</h2>
            <p className={styles.ctaSub}>
              Call for urgent timing, or email with details. We will respond with
              a clear next step.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <Button asChild className={styles.primaryButton} radius="full" size="3">
              <a href={contactDetails.phones[0].href}>
                Call now
                <ArrowRightIcon className={styles.buttonIcon} />
              </a>
            </Button>
            <Button asChild className={styles.secondaryButton} radius="full" size="3">
              <Link href="/contact">
                Contact page
                <ArrowRightIcon className={styles.buttonIcon} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
