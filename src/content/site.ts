export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

export const contactDetails = {
  email: "mhq.care@gmail.com",
  phones: [
    {
      label: "Main line",
      display: "(647) 546-1110",
      href: "tel:+16475461110",
    },
    {
      label: "Secondary line",
      display: "(647) 937-0002",
      href: "tel:+16479370002",
    },
  ],
  area: "Greater Toronto Area and surrounding areas",
  availability: "Available evenings, weekends, and holidays",
} as const;

export const trustItems = [
  {
    label: "Experience",
    value: "3+ years",
    description:
      "Hands-on experience specializing in mobility products across Southern Ontario.",
  },
  {
    label: "Coverage",
    value: "On-site support",
    description:
      "We diagnose, repair, assemble, and deliver across the GTA and nearby areas.",
  },
  {
    label: "Availability",
    value: "After hours",
    description:
      "Evenings, weekends, and holidays are part of the service promise.",
  },
] as const;

export const homeServiceCards = [
  {
    kicker: "Repairs",
    title: "Diagnosis, reporting, and repair work",
    description:
      "From scooters to hospital beds, we diagnose issues, document damage, and complete repairs with clear communication.",
    items: [
      "Damage reports and assessments",
      "Brake adjustments and replacements",
      "Battery, tire, and motor work",
    ],
    href: "/services#repairs",
  },
  {
    kicker: "Installation",
    title: "Assembly and setup for essential equipment",
    description:
      "Hospital beds, scooters, walkers, chairs, and bathroom safety equipment—installed so it is safe to use every day.",
    items: [
      "Hospital beds and large equipment",
      "Scooters, walkers, and chairs",
      "Lift, bath, and transfer aids",
    ],
    href: "/services#installation",
  },
  {
    kicker: "Delivery",
    title: "Delivery and move-day support",
    description:
      "Delivery across the GTA and careful disassembly and reassembly when you are moving equipment you rely on.",
    items: [
      "Delivery for supported products",
      "Disassembly and reassembly for moves",
      "Careful handling of fragile equipment",
    ],
    href: "/services#delivery",
  },
] as const;

export const aboutParagraphs = [
  "We are two passionate mobility device service experts focused on putting independence back in the hands of Canadians.",
  "We are committed to showing up when no one else can, whether that means a long-term care facility, a hospital, a home, or an airport.",
  "With more than three years of experience assembling, servicing, and delivering mobility equipment across Southern Ontario, we bring a practical, client-focused approach to every call.",
  "Our mission is simple: put independence back in the hands of Canadians, one repair at a time.",
] as const;

export const aboutHighlights = [
  {
    title: "Where we show up",
    description:
      "Long-term care facilities, hospitals, homes, and airports are all part of the environments we work in.",
  },
  {
    title: "What we focus on",
    description:
      "Mobility equipment assembly, servicing, diagnostics, installation, delivery, and repair.",
  },
  {
    title: "Why people call us",
    description:
      "Because the business is built around responsiveness, clarity, and helping when timing matters.",
  },
] as const;

export const serviceSettings = [
  "Long-term care facilities",
  "Hospitals",
  "Homes",
  "Airports",
] as const;

/** Grouped, consolidated view of on-site work (replaces long flat lists). */
export const serviceCatalog = [
  {
    id: "repairs" as const,
    title: "Repairs",
    summary:
      "Diagnosis, preventive care, and parts replacement for the equipment you use every day—in homes, facilities, and transit settings.",
    groups: [
      {
        name: "Reporting & maintenance",
        items: [
          "In-depth diagnosis and damage reports",
          "Scheduled maintenance, cleaning, and lubrication",
        ],
      },
      {
        name: "Scooters & small power",
        items: [
          "Batteries, tires, and motors",
          "Body panels and seat replacements",
        ],
      },
      {
        name: "Walkers, rollators, and seating",
        items: [
          "Height and sizing for rollators and walkers",
          "Brakes for wheelchairs, tilt chairs, transport chairs, and rollators",
          "Rollator wheel replacement",
        ],
      },
      {
        name: "Beds & heavy lift",
        items: [
          "Hospital bed motor, side rail, and shaft work",
          "Lift chair motor replacement",
          "Hoyer lift maintenance",
        ],
      },
    ],
  },
  {
    id: "installation" as const,
    title: "Installation and assembly",
    summary:
      "Set up, assembly, and orientation so equipment is stable, safe, and ready to use the way it was designed.",
    groups: [
      {
        name: "Mobility & seating",
        items: [
          "Hospital beds, scooters, and power chairs",
          "Walkers, rollators, wheelchairs, and tilt chairs",
          "Lift chairs",
        ],
      },
      {
        name: "Bath & transfer",
        items: [
          "Commodes, raised toilet seats, bath rails, and bath seats",
          "Hoyer lifts",
        ],
      },
    ],
  },
  {
    id: "delivery" as const,
    title: "Delivery and moves",
    summary:
      "When you need equipment brought to you, or taken apart and put back together during a move, we work carefully around tight spaces and sensitive hardware.",
    groups: [
      {
        name: "How we help",
        items: [
          "Delivery for the products we service",
          "Disassembly, moving-day support, and reassembly",
          "Slower, careful handling when a single bump can matter",
        ],
      },
    ],
  },
] as const;

