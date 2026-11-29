import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteEnhancements } from "@/components/site-enhancements";
import { JsonLd } from "@/components/site-parts";
import { cities } from "@/content/guides";
import { contactDetails, positioning, siteUrl } from "@/content/site";
import "@fontsource-variable/manrope/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Mobility Equipment Service in Toronto & the GTA | Mobility HQ", template: "%s | Mobility HQ" },
  description: positioning,
  applicationName: "Mobility HQ",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>
        <SiteHeader />
        <main id="main-content" className="wrap main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <SiteEnhancements />
        <JsonLd data={{
          "@type": "LocalBusiness",
          "@id": `${siteUrl}/#business`,
          name: "Mobility HQ",
          url: siteUrl,
          logo: `${siteUrl}/brand/mark-navy.svg`,
          telephone: "+1-647-546-1110",
          email: contactDetails.email,
          description: positioning,
          areaServed: cities.map(({ title }) => ({ "@type": "City", name: `${title}, Ontario` })),
        }} />
      </body>
    </html>
  );
}
