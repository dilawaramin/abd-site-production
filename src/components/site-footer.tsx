import { Container, Text } from "@radix-ui/themes";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { contactDetails, navigation } from "@/content/site";
import styles from "@/styles/site.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Container size="4">
        <div className={styles.footerShell}>
          <div className={styles.footerLead}>
            <BrandMark tagline="Diagnostics, repairs, installation, delivery" />
            <Text as="p" className={styles.footerText} size="2">
              On-site mobility equipment service across the Greater Toronto Area.
              Call or email for diagnostics, repairs, installation, and delivery.
            </Text>
          </div>

          <div className={styles.footerGroup}>
            <nav aria-label="Footer" className={styles.footerNav}>
              {navigation.map((item) => (
                <Link className={styles.footerLink} href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className={styles.footerContact}>
              <a className={styles.footerInfoLink} href={`mailto:${contactDetails.email}`}>
                {contactDetails.email}
              </a>
              {contactDetails.phones.map((phone) => (
                <a className={styles.footerInfoLink} href={phone.href} key={phone.href}>
                  {phone.display}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
