"use client";

import { ChevronDownIcon, Cross2Icon, HamburgerMenuIcon, MobileIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { BrandMark } from "@/components/brand-mark";
import { navigation, resourceLinks, type NavLink } from "@/content/navigation";
import { contactDetails } from "@/content/site";

const phone = contactDetails.phones[0];

function activePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function closeDisclosures(element: HTMLElement) {
  element.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((details) => {
    details.open = false;
  });
}

function HeaderLink({ href, label, pathname }: NavLink & { pathname: string }) {
  return (
    <Link href={href} data-active={activePath(pathname, href) || undefined}
      aria-current={pathname === href ? "page" : undefined}>
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header?.contains(event.target) && header) {
        closeDisclosures(header);
      }
    }

    function dismissWithEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !header) return;
      const hovered = header.querySelector(".desktop-dropdown:hover");
      hovered?.setAttribute("data-dismissed", "");
      const open = [...header.querySelectorAll<HTMLDetailsElement>("details[open]")];
      const focused = open.findLast((details) => {
        const group = details.closest(".desktop-dropdown") ?? details;
        return group.contains(document.activeElement);
      });
      if (focused) {
        focused.open = false;
        focused.querySelector("summary")?.focus();
      } else if (open.length) {
        closeDisclosures(header);
      }
      if (hovered || open.length) event.preventDefault();
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissWithEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissWithEscape);
    };
  }, [pathname]);

  function navItems(desktop: boolean) {
    const links = desktop ? navigation : navigation.filter(({ href }) => href !== "/contact");

    return links.map(({ href, label, children }) => {
      if (!children) return <HeaderLink key={href} href={href} label={label} pathname={pathname} />;

      const active = activePath(pathname, href) || undefined;
      const items = (
        <ul>
          {children.map((link) => (
            <li key={link.href}><HeaderLink {...link} pathname={pathname} /></li>
          ))}
        </ul>
      );

      if (!desktop) {
        return (
          <details key={href} className="mobile-submenu" name="mobile-sections" data-active={active}>
            <summary>{label}<ChevronDownIcon aria-hidden /></summary>
            <div className="mobile-submenu-links">{items}</div>
          </details>
        );
      }

      const panelId = `desktop-nav-${href.slice(1)}`;
      return (
        <div key={href} className="desktop-dropdown" data-active={active}
          onPointerLeave={(event) => event.currentTarget.removeAttribute("data-dismissed")}>
          <details className="desktop-menu-trigger" name="desktop-sections">
            <summary aria-controls={panelId} onClick={({ currentTarget }) => {
              if (currentTarget.closest("details")?.open) {
                currentTarget.closest(".desktop-dropdown")?.setAttribute("data-dismissed", "");
              }
            }}>
              {label}<ChevronDownIcon aria-hidden />
            </summary>
          </details>
          <div id={panelId} className="dropdown-position">{items}</div>
        </div>
      );
    });
  }

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="site-header" ref={headerRef}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) {
            closeDisclosures(event.currentTarget);
          }
        }}>
        <div className="wrap header-inner">
          <BrandMark />
          <nav aria-label="Main navigation" className="desktop-nav">{navItems(true)}</nav>
          <div className="header-actions">
            <a className="number-link" href={phone.href}><MobileIcon aria-hidden /> {phone.display}</a>
            <Link className="button primary" href="/contact#request">Request service</Link>
          </div>
          <div className="mobile-header-actions">
            <HeaderLink href="/contact" label="Contact us" pathname={pathname} />
            <details className="mobile-menu">
              <summary aria-label="Main menu">
                <HamburgerMenuIcon className="menu-open" aria-hidden />
                <Cross2Icon className="menu-close" aria-hidden />
                <span>Menu</span>
              </summary>
              <nav aria-label="Main navigation">
                {navItems(false)}
                <HeaderLink href="/for" label="Who we serve" pathname={pathname} />
                {resourceLinks.map((link) => <HeaderLink key={link.href} {...link} pathname={pathname} />)}
              </nav>
            </details>
          </div>
        </div>
      </header>
      <div className="mobile-actions" aria-label="Quick contact">
        <a className="button outline" href={phone.href} aria-label={`Call ${phone.display}`}>
          <MobileIcon aria-hidden /> <span>{phone.display}</span>
        </a>
        <Link className="button primary" href="/contact#request">Request service</Link>
      </div>
    </>
  );
}
