import { Container, Theme } from "@radix-ui/themes";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import styles from "@/styles/site.module.css";
import "@fontsource-variable/manrope";
import "@radix-ui/themes/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Mobility HQ",
    template: "%s | Mobility HQ",
  },
  description:
    "Diagnostics, repairs, installation, and delivery for mobility equipment across the Greater Toronto Area and surrounding areas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Theme
          accentColor="gold"
          appearance="light"
          grayColor="sand"
          hasBackground={false}
          panelBackground="solid"
          radius="medium"
        >
          <div className={styles.siteShell}>
            <SiteHeader />
            <div className={styles.pageWrap}>
              <Container size="4">{children}</Container>
            </div>
            <SiteFooter />
          </div>
        </Theme>
      </body>
    </html>
  );
}
