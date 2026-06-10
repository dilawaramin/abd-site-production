import type { Metadata } from "next";
import { ArrowRightIcon } from "@radix-ui/react-icons";
import { Button, Card, Heading, Text } from "@radix-ui/themes";
import Link from "next/link";
import { contactDetails, serviceCatalog } from "@/content/site";
import styles from "@/styles/site.module.css";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <main className={styles.page}>
      <header className={styles.subpageHero}>
        <Heading as="h1" className={styles.subpageTitle} size="8">
          Repairs, assembly, and delivery—organized clearly
        </Heading>
        <Text as="p" className={styles.heroText} size="4">
          Below is a consolidated view of what we do on site. If something is
          not listed, call or email and we can tell you if we can help.
        </Text>
        <p className={styles.heroLeadin}>
          We diagnose, report, and repair many types of damage for mobility
          products. Installation and delivery follow the same careful approach.
        </p>
      </header>

      <div className={styles.serviceSectionStack}>
        {serviceCatalog.map((section) => (
          <Card className={styles.serviceSectionCard} id={section.id} key={section.id}>
            <div className={styles.serviceIntro}>
              <Heading as="h2" className={styles.serviceSectionTitle} size="6">
                {section.title}
              </Heading>
              <Text as="p" className={styles.serviceSummary} size="3">
                {section.summary}
              </Text>
            </div>
            {section.groups.map((group) => (
              <div className={styles.serviceGroup} key={group.name}>
                <h3 className={styles.serviceGroupName}>{group.name}</h3>
                <ul className={styles.serviceGroupList}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Card>
        ))}
      </div>

      <section className={styles.ctaSection} aria-label="Get in touch">
        <div className={styles.ctaCard}>
          <div className={styles.ctaText}>
            <h2 className={styles.ctaTitle}>Have a specific situation?</h2>
            <p className={styles.ctaSub}>
              Call or write—tell us the equipment, the location, and the
              timing. We will route you to the right next step.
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
