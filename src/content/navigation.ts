import { equipment } from "@/content/guides";
import { serviceCards } from "@/content/site";

export type NavLink = { href: string; label: string };

export const serviceLinks = serviceCards.map(({ id, title }) => ({
  href: `/services/${id}`,
  label: title,
}));

export const navigation: readonly (NavLink & { children?: readonly NavLink[] })[] = [
  {
    href: "/services",
    label: "Services",
    children: [{ href: "/services", label: "All services" }, ...serviceLinks],
  },
  {
    href: "/equipment",
    label: "Equipment",
    children: [
      { href: "/equipment", label: "All equipment" },
      ...equipment.map(({ id, title }) => ({ href: `/equipment/${id}`, label: title })),
    ],
  },
  { href: "/service-areas", label: "Service areas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact us" },
];

export const resourceLinks = [
  { href: "/faq", label: "FAQ" },
  { href: "/work", label: "Service examples" },
] as const;
