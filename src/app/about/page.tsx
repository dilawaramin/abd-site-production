import type { Metadata } from "next";
import { ArrowRightIcon } from "@radix-ui/react-icons";
import { Button, Card, Heading, Text } from "@radix-ui/themes";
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

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <header className={styles.subpageHero}>
        <Heading as="h1" className={styles.subpageTitle} size="8">
          Practical service with a care-first mindset
        </Heading>
        <Text as="p" className={styles.heroText} size="4">
          Mobility HQ is built around responsiveness, trust, and helping people
          keep their equipment working when independence depends on it.
        </Text>
      </header>

      <section className={styles.copyLayout}>
        <Card className={styles.storyCard}>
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
        </Card>

        <div className={styles.stack}>
          <Card className={styles.surfaceCard}>
            <h3 className={styles.asideTitle}>Where we work</h3>
            <p className={styles.asideProse}>
              Long-term care, hospitals, private homes, and airports in the
              Greater Toronto Area and surrounding communities.
            </p>
          </Card>

          <Card className={styles.surfaceCard}>
            <h3 className={styles.asideTitle}>At a glance</h3>
            <dl className={styles.factList}>
              {trustItems.map((item) => (
                <div className={styles.factItem} key={item.label}>
                  <dt className={styles.factLabel}>{item.label}</dt>
                  <dd className={styles.factValue}>{item.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>What defines the business</span>
            <Heading as="h2" className={styles.sectionTitle} size="7">
              Service built on showing up
            </Heading>
          </div>

        </div>

        <div className={styles.metricGrid}>
          {aboutHighlights.map((item) => (
            <Card className={styles.metricCard} key={item.title}>
              <Heading as="h3" className={styles.cardTitle} size="4">
                {item.title}
              </Heading>
              <Text as="p" className={styles.metricDescription} size="3">
                {item.description}
              </Text>
            </Card>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection} aria-label="Get in touch">
        <div className={styles.ctaCard}>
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
