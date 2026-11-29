export const siteUrl = "https://mhqcare.com";
export const positioning = "On-site mobility equipment service, including evenings and weekends";

export const contactDetails = {
  email: process.env.NEXT_PUBLIC_MHQ_EMAIL || "mhq.care@gmail.com",
  phones: [
    { label: "Main line", display: "(647) 546-1110", href: "tel:+16475461110" },
    { label: "Secondary line", display: "(647) 937-0002", href: "tel:+16479370002" },
  ],
  area: "Greater Toronto Area and nearby communities",
  availability: "Evenings, weekends, and holidays",
} as const;

export const serviceCards = [
  {
    id: "repairs",
    title: "Repairs & diagnostics",
    description: "Find out what’s wrong and get help with brakes, batteries, wheels, motors, and other equipment parts.",
    image: "/home/services/wheelchair-repair.jpg",
    alt: "Technician working on a manual wheelchair wheel beside a toolkit",
  },
  {
    id: "installation",
    title: "Installation & setup",
    description: "Get hospital beds, scooters, lift chairs, and bath and transfer aids assembled where you use them.",
    image: "/home/services/hospital-bed.jpg",
    alt: "Adjustable hospital bed with raised side rails in a patient room",
  },
  {
    id: "delivery",
    title: "Delivery & moves",
    description: "Arrange delivery or get help disassembling, moving, and reassembling equipment you depend on.",
    image: "/home/services/cargo-van.jpg",
    alt: "White cargo van parked beside a brick building",
  },
] as const;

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

