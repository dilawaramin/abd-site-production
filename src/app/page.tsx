import {
  ArrowRightIcon,
  ClockIcon,
  EnvelopeClosedIcon,
  MobileIcon,
} from "@radix-ui/react-icons";
import { Button, Card, Heading, Text } from "@radix-ui/themes";
import Image from "next/image";
import Link from "next/link";
import {
  aboutHighlights,
  aboutParagraphs,
  contactDetails,
  homeServiceCards,
  trustItems,
} from "@/content/site";
import styles from "@/styles/site.module.css";

export default function Home() {
  const primaryPhone = contactDetails.phones[0];

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <Heading as="h1" className={styles.heroTitle} size="8">
            Mobility equipment service that comes to you.
          </Heading>
          <Text as="p" className={styles.heroText} size="4">
            Wheelchair? Hospital bed? Scooter? We diagnose, report, repair,
            install, and deliver mobility equipment across the Greater Toronto
            Area and surrounding communities.
          </Text>

          <div className={styles.heroActions}>
            <Button asChild className={styles.primaryButton} radius="full" size="3">
              <Link href="/services">
                View services
                <ArrowRightIcon className={styles.buttonIcon} />
              </Link>
            </Button>
            <Button asChild className={styles.secondaryButton} radius="full" size="3">
              <a href={primaryPhone.href}>
                <MobileIcon className={styles.buttonIcon} />
                Call now
              </a>
            </Button>
          </div>

          <p className={styles.availabilityLine}>
            <ClockIcon aria-hidden className={styles.availabilityLineIcon} />
            <span>{contactDetails.availability}</span>
          </p>
        </div>

        <div className={styles.heroPanel}>
          <div className={styles.heroPanelMedia}>
            <Image
              alt="Mobility HQ logo"
              className={styles.heroPanelImage}
              height={720}
              priority
              src="/brand/mark-white-on-navy.jpg"
              width={720}
            />
          </div>

          <p className={styles.panelQuote}>
            We come to you when no one else can.
          </p>

          <div className={styles.panelMeta}>
            <div className={styles.panelMetaItem}>
              <span className={styles.panelMetaLabel}>Coverage</span>
              <p className={styles.panelMetaValue}>{contactDetails.area}</p>
            </div>
            <div className={styles.panelMetaItem}>
              <span className={styles.panelMetaLabel}>What we do</span>
              <p className={styles.panelMetaValue}>
                Diagnostics, repairs, installation, and delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>Why it matters</span>
            <Heading as="h2" className={styles.sectionTitle} size="7">
              Clear service, direct contact, and no runaround.
            </Heading>
          </div>
        </div>

        <div className={styles.metricGrid}>
          {trustItems.map((item) => (
            <Card className={styles.metricCard} key={item.label}>
              <span className={styles.metricLabel}>{item.label}</span>
              <Heading as="h3" className={styles.metricValue} size="6">
                {item.value}
              </Heading>
              <Text as="p" className={styles.metricDescription} size="3">
                {item.description}
              </Text>
            </Card>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>Services</span>
            <Heading as="h2" className={styles.sectionTitle} size="7">
              Repairs, installation, and delivery—on site.
            </Heading>
          </div>

        </div>

        <div className={styles.serviceGrid}>
          {homeServiceCards.map((card) => (
            <Card className={styles.serviceCard} key={card.title}>
              <span className={styles.cardKicker}>{card.kicker}</span>
              <Heading as="h3" className={styles.cardTitle} size="5">
                {card.title}
              </Heading>
              <Text as="p" className={styles.cardText} size="3">
                {card.description}
              </Text>
              <ul className={styles.serviceBullets}>
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className={styles.inlineLink} href={card.href}>
                See details
                <ArrowRightIcon className={styles.inlineLinkIcon} />
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section className={styles.splitSection}>
        <Card className={styles.storyCard}>
          <span className={styles.sectionEyebrow}>About Mobility HQ</span>
          <Heading as="h2" className={styles.splitTitle} size="6">
            Built around independence, reliability, and showing up.
          </Heading>
          <div className={styles.copyStack}>
            <Text as="p" className={styles.bodyText} size="3">
              {aboutParagraphs[0]}
            </Text>
            <Text as="p" className={styles.bodyText} size="3">
              {aboutParagraphs[1]}
            </Text>
          </div>
          <div className={styles.highlightList}>
            {aboutHighlights.map((item) => (
              <div className={styles.highlightItem} key={item.title}>
                <span className={styles.highlightTitle}>{item.title}</span>
                <p className={styles.highlightText}>{item.description}</p>
              </div>
            ))}
          </div>
          <Button asChild className={styles.secondaryButton} radius="full" size="3">
            <Link href="/about">
              Learn more
              <ArrowRightIcon className={styles.buttonIcon} />
            </Link>
          </Button>
        </Card>

        <div className={styles.noteCard}>
          <div className={styles.noteCardHeader}>
            <span className={styles.sectionEyebrow}>Direct contact</span>
            <h2 className={styles.noteCardTitle}>Reach us without forms or logins</h2>
          </div>
          <div className={styles.contactListTight}>
            <a className={styles.contactRow} href={primaryPhone.href}>
              <MobileIcon className={styles.contactRowIcon} aria-hidden />
              <span className={styles.contactRowText}>{primaryPhone.display}</span>
            </a>
            <a
              className={styles.contactRow}
              href={`mailto:${contactDetails.email}`}
            >
              <EnvelopeClosedIcon className={styles.contactRowIcon} aria-hidden />
              <span className={styles.contactRowText}>{contactDetails.email}</span>
            </a>
          </div>
          <p className={styles.noteCardFootnote}>
            On-site in long-term care, hospitals, homes, and airports across the
            GTA and surrounding areas.
          </p>
          <Button
            asChild
            className={`${styles.primaryButton} ${styles.noteCardAction}`}
            radius="full"
            size="3"
          >
            <Link href="/contact">
              Contact page
              <ArrowRightIcon className={styles.buttonIcon} />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
