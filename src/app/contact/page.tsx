import type { Metadata } from "next";
import {
  EnvelopeClosedIcon,
  GlobeIcon,
  MobileIcon,
} from "@radix-ui/react-icons";
import { Button, Card, Heading, Text } from "@radix-ui/themes";
import Link from "next/link";
import { contactDetails } from "@/content/site";
import styles from "@/styles/site.module.css";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <header className={styles.subpageHero}>
        <Heading as="h1" className={styles.subpageTitle} size="8">
          Direct contact, clear coverage, no extra steps
        </Heading>
        <Text as="p" className={styles.heroText} size="4">
          Call or email with what you need and where you are. We will coordinate
          the visit and follow up with plain language, not paperwork portals.
        </Text>
        <p className={styles.heroAvailability}>{contactDetails.availability}</p>
      </header>

      <ul className={styles.contactRowGrid} aria-label="Ways to reach Mobility HQ">
        <li>
          <Card className={styles.contactPanel}>
            <div className={styles.contactPanelTop}>
              <div className={styles.contactPanelIcon} aria-hidden>
                <MobileIcon className={styles.contactPanelIconSvg} />
              </div>
              <div className={styles.contactPanelText}>
                <Heading as="h2" className={styles.contactPanelTitle} size="5">
                  Phone
                </Heading>
                <Text as="p" className={styles.contactPanelBody} size="2">
                  Fastest for scheduling and on-site questions.
                </Text>
              </div>
            </div>
            <div className={styles.contactPanelActions}>
              <ul className={styles.contactNumberList}>
                {contactDetails.phones.map((phone) => (
                  <li key={phone.href}>
                    <a className={styles.contactNumberLink} href={phone.href}>
                      {phone.display}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </li>
        <li>
          <Card className={styles.contactPanel}>
            <div className={styles.contactPanelTop}>
              <div className={styles.contactPanelIcon} aria-hidden>
                <EnvelopeClosedIcon className={styles.contactPanelIconSvg} />
              </div>
              <div className={styles.contactPanelText}>
                <Heading as="h2" className={styles.contactPanelTitle} size="5">
                  Email
                </Heading>
                <Text as="p" className={styles.contactPanelBody} size="2">
                  Share photos, model numbers, or a written summary of the
                  problem.
                </Text>
              </div>
            </div>
            <div className={styles.contactPanelActions}>
              <a
                className={styles.contactEmailLink}
                href={`mailto:${contactDetails.email}`}
              >
                {contactDetails.email}
              </a>
            </div>
          </Card>
        </li>
        <li>
          <Card className={styles.contactPanel}>
            <div className={styles.contactPanelTop}>
              <div className={styles.contactPanelIcon} aria-hidden>
                <GlobeIcon className={styles.contactPanelIconSvg} />
              </div>
              <div className={styles.contactPanelText}>
                <Heading as="h2" className={styles.contactPanelTitle} size="5">
                  Coverage
                </Heading>
                <Text as="p" className={styles.contactPanelBody} size="2">
                  On-site work across the region we serve. Ask if you are
                  outside the core GTA.
                </Text>
              </div>
            </div>
            <div className={styles.contactPanelActions}>
              <p className={styles.contactCoverageValue}>{contactDetails.area}</p>
            </div>
          </Card>
        </li>
      </ul>

      <section className={styles.ctaSection} aria-label="Service details">
        <div className={styles.ctaCard}>
          <div className={styles.ctaText}>
            <h2 className={styles.ctaTitle}>Not sure what you need yet?</h2>
            <p className={styles.ctaSub}>
              Read the service categories first, then call or email with
              questions.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <Button asChild className={styles.secondaryButton} radius="full" size="3">
              <Link href="/services">View services</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
