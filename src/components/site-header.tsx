"use client";

import {
  Cross2Icon,
  HamburgerMenuIcon,
  MobileIcon,
} from "@radix-ui/react-icons";
import { Button, Container } from "@radix-ui/themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/brand-mark";
import { contactDetails, navigation } from "@/content/site";
import styles from "@/styles/site.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const primaryPhone = contactDetails.phones[0];

  return (
    <header className={styles.header}>
      <Container size="4">
        <div className={styles.headerShell}>
          <BrandMark tagline="Servicing mobility equipment" />

          <nav aria-label="Primary" className={styles.nav}>
            {navigation.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  className={`${styles.navLink} ${
                    isActive ? styles.navLinkActive : ""
                  }`}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Button
            asChild
            className={styles.headerButton}
            radius="full"
            size="2"
          >
            <a href={primaryPhone.href}>
              <MobileIcon />
              Call now
            </a>
          </Button>

          <details className={styles.mobileMenuDetails}>
            <summary
              aria-controls="mobile-menu"
              aria-label="Toggle navigation menu"
              className={styles.mobileMenuButton}
            >
              <HamburgerMenuIcon
                aria-hidden
                className={`${styles.mobileMenuButtonIcon} ${styles.mobileMenuButtonOpenIcon}`}
              />
              <Cross2Icon
                aria-hidden
                className={`${styles.mobileMenuButtonIcon} ${styles.mobileMenuButtonCloseIcon}`}
              />
            </summary>

            <div className={styles.mobileMenu} id="mobile-menu">
              <nav aria-label="Mobile primary" className={styles.mobileNav}>
                {navigation.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      className={`${styles.mobileNavLink} ${
                        isActive ? styles.mobileNavLinkActive : ""
                      }`}
                      href={item.href}
                      key={item.href}
                      onClick={(event) =>
                        event.currentTarget
                          .closest("details")
                          ?.removeAttribute("open")
                      }
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <a
                className={styles.mobileCallLink}
                href={primaryPhone.href}
                onClick={(event) =>
                  event.currentTarget
                    .closest("details")
                    ?.removeAttribute("open")
                }
              >
                <MobileIcon aria-hidden />
                Call now
              </a>
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
