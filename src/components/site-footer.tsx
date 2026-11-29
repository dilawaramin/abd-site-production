import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { navigation, resourceLinks, serviceLinks } from "@/content/navigation";
import { contactDetails, positioning } from "@/content/site";
import { audiences } from "@/content/guides";

export function SiteFooter() {
  const exploreLinks = navigation.filter(({ href }) => href !== "/services" && href !== "/contact");

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <BrandMark reversed />
            <p>{positioning}.</p>
            <p>{contactDetails.area}.</p>
          </div>
          <nav aria-label="Services" className="footer-links">
            <Link className="footer-heading" href="/services">Services</Link>
            {serviceLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <nav aria-label="Explore" className="footer-links">
            <strong>Explore</strong>
            {[...exploreLinks, ...resourceLinks].map(({ href, label }) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </nav>
          <nav aria-label="Who we serve" className="footer-links">
            <Link className="footer-heading" href="/for">Who we serve</Link>
            {audiences.map(({ id, title }) => <Link key={id} href={`/for/${id}`}>{title}</Link>)}
          </nav>
          <div className="footer-links">
            <Link className="footer-heading" href="/contact">Contact us</Link>
            {contactDetails.phones.map((phone) => (
              <a href={phone.href} key={phone.href}>{phone.display}</a>
            ))}
            <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
            <Link href="/contact#request">Request service</Link>
          </div>
        </div>
        <div className="footer-base">
          <span>Mobility HQ · Ontario, Canada</span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
