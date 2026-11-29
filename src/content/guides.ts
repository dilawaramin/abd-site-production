export type Guide = {
  id: string;
  title: string;
  description: string;
  heading: string;
  details: readonly string[];
};

export const audiences: readonly Guide[] = [
  {
    id: "families",
    title: "For families",
    description: "Get equipment repaired, set up, or moved without arranging a trip to a shop.",
    heading: "Get help with the equipment you use at home",
    details: [
      "Tell us the make and model, what changed, and when you need help. If you’re calling for a family member, share who can meet us and explain the issue.",
      "We’ll talk through what can be assessed on-site and what may need parts or a follow-up. Ask about visit and parts costs before booking.",
      "For a setup or delivery, let us know about stairs, door widths, and where the equipment will be used.",
    ],
  },
  {
    id: "care-facilities",
    title: "For care facilities",
    description: "Coordinate on-site service and damage reports for equipment in use at your facility.",
    heading: "Mobility equipment support for care facilities",
    details: [
      "We work with staff in hospitals, long-term care homes, and other care settings. For multiple devices, send an equipment list and group requests by unit or floor.",
      "Tell us what your team needs for intake, site access, purchase orders, and documentation. Contact us to confirm vendor onboarding and turnaround for your request.",
      "For a damage report, share the equipment make, model, and a description of what happened. Keep resident names and medical information out of your request.",
    ],
  },
  {
    id: "partners",
    title: "For partners",
    description: "Coordinate equipment handoffs, moves, or damage assessments with a local service team.",
    heading: "Local support for dealers, movers, and travel partners",
    details: [
      "We can discuss assembly or delivery for the equipment you supply, disassembly and reassembly for moves, and assessments of damage in transit.",
      "Send the make and model, the pickup or destination area, the contact at each handoff, and any access windows. For an airport visit, tell us the terminal and where we can meet.",
      "We’ll confirm whether we can cover the location and timing, and discuss any reporting or handoff requirements before work starts.",
    ],
  },
];

export const equipment: readonly Guide[] = [
  {
    id: "wheelchairs",
    title: "Manual & power wheelchairs",
    description: "On-site support for wheelchairs, transport chairs, and tilt chairs.",
    heading: "Wheelchair service",
    details: [
      "We can assess brake issues, fit replacement brakes where supported, and help assemble wheelchairs and tilt chairs.",
      "For a chair that was damaged in transit, tell us where it was struck or how it now moves. Include the make, model, and photos of the affected parts if you can.",
    ],
  },
  {
    id: "scooters",
    title: "Mobility scooters",
    description: "Diagnostics and service for batteries, tires, motors, seats, and body panels.",
    heading: "Mobility scooter repair and setup",
    details: [
      "Tell us whether the scooter will charge, turns on, or only stops under load. Include any error code and how long the issue has been happening.",
      "We can assess battery, tire, motor, seat, and body-panel issues and discuss parts and setup for your model.",
    ],
  },
  {
    id: "hospital-beds",
    title: "Hospital & home care beds",
    description: "Assembly, delivery, and service for bed motors, shafts, and rails.",
    heading: "Hospital bed repair, assembly, and delivery",
    details: [
      "We assemble hospital beds and can assess issues with motors, side rails, and shafts. Tell us which movement or adjustment has stopped working.",
      "For a delivery or move, share the route from the entrance to the room, including stairs, elevator access, and any narrow doorways.",
    ],
  },
  {
    id: "lifts",
    title: "Patient lifts & lift chairs",
    description: "Hoyer lift setup and maintenance, plus lift chair assembly and motor service.",
    heading: "Patient lift and lift chair service",
    details: [
      "We set up and maintain Hoyer lifts and can help with assembly and motor replacement for supported lift chairs.",
      "Tell us the model and describe the part or movement that is causing trouble. For a lift used in a facility, identify a staff contact for the visit.",
    ],
  },
  {
    id: "walkers",
    title: "Walkers & rollators",
    description: "Assembly, height adjustments, rollator wheels, and brake service.",
    heading: "Walker and rollator adjustments and repairs",
    details: [
      "We help with height and sizing, rollator brake service, and replacing wheels. Tell us what feels loose or what no longer rolls or locks as expected.",
      "If you need a walker or rollator assembled, send the model and let us know whether the equipment is still boxed.",
    ],
  },
  {
    id: "bath-and-transfer",
    title: "Bath & transfer aids",
    description: "Setup for commodes, raised toilet seats, bath rails, and bath seats.",
    heading: "Bath and transfer equipment setup",
    details: [
      "We can assemble and set up common bath and transfer aids, including commodes, raised toilet seats, bath rails, and bath seats.",
      "Send the equipment model and what you want set up. Describe the available space and access so we can discuss what the visit will involve.",
    ],
  },
];

export const cities = [
  {
    id: "toronto", title: "Toronto", x: 73, y: 48,
    description: "Arrange a visit for a home, condo, or care facility. Tell us the neighbourhood and whether we’ll need a loading zone or a booked elevator.",
    tips: "For equipment going into a high-rise, confirm the loading entrance and any move-in window before booking. For repairs, share which entrance the technician should use.",
  },
  {
    id: "mississauga", title: "Mississauga", x: 53, y: 61,
    description: "Request equipment repair or a planned handoff in Mississauga, including airport-area requests.",
    tips: "For an airport or transit handoff, tell us the terminal or meeting point and the deadline. For a residential visit, share the postal code and the best place to unload.",
  },
  {
    id: "brampton", title: "Brampton", x: 41, y: 34,
    description: "Get on-site help with home equipment, from scooter diagnostics to bed assembly.",
    tips: "If a bed or lift is headed to a basement or upper floor, mention the stairs and any tight turns. A photo of the entryway can help us plan the visit.",
  },
  {
    id: "vaughan", title: "Vaughan", x: 63, y: 23,
    description: "Coordinate mobility equipment service at home or at a care facility in Vaughan.",
    tips: "For a facility visit, give us the equipment models, the number of devices, and a contact for site access. For a move, share both pickup and destination.",
  },
  {
    id: "markham", title: "Markham", x: 86, y: 18,
    description: "Ask about repairs, equipment setup, or delivery for your location in Markham.",
    tips: "If equipment was delivered in boxes, share the model and let us know where the boxes are stored. For repair requests, mention any previous assessment or parts replacement.",
  },
  {
    id: "oakville", title: "Oakville", x: 33, y: 76,
    description: "Plan an Oakville visit for equipment repairs, setup, or move-day support.",
    tips: "If you need equipment disassembled and reassembled on the same day as a move, tell us both addresses at the coordination stage and the time each site is available.",
  },
  {
    id: "hamilton", title: "Hamilton", x: 13, y: 88,
    description: "Ask about availability for a visit to Hamilton and nearby communities.",
    tips: "Hamilton is outside the core GTA. Share your postal code, equipment model, and any deadline so we can confirm travel and availability before you book.",
  },
] as const;

export const faqs = [
  {
    question: "How much does a mobility scooter repair cost?",
    answer: "It depends on the model, what has failed, the parts needed, and where you’re located. Share the model and symptoms when you contact us, and ask about assessment and travel costs before booking.",
  },
  {
    question: "Is my wheelchair worth repairing?",
    answer: "A diagnosis can help you compare the scope and likely cost of repair with replacement. Tell us the age and model of the chair and what you’ve noticed. Parts availability matters, especially on older equipment.",
  },
  {
    question: "How should I prepare for a hospital bed delivery?",
    answer: "Clear a path from the entrance to the room and make space where the bed will go. Let us know about stairs, narrow doorways, elevators, or building access requirements before the visit.",
  },
  {
    question: "Can I get service in the evening or on a weekend?",
    answer: "We offer appointments during evenings, weekends, and holidays. Availability depends on location, the equipment, and what the visit needs. Call us if your request is time-sensitive.",
  },
  {
    question: "Can you provide a damage report?",
    answer: "Yes. Tell us who needs the report and what they need documented when you request an assessment. Include the make and model and describe what happened.",
  },
  {
    question: "What if I need help today?",
    answer: "Call our main line to discuss same-day availability. Have the equipment model and your city or postal code ready so we can assess what’s possible.",
  },
] as const;

export const workExamples = [
  {
    title: "Scooter that loses power",
    description: "A technician can assess the battery, connections, and motor before discussing parts or next steps.",
    image: "/about/what-we-focus-on.jpg",
    alt: "Blue mobility scooter parked outside a building",
  },
  {
    title: "Bed setup at the destination",
    description: "Share building access and room details so the bed can be assembled where it will be used.",
    image: "/about/where-we-show-up.jpg",
    alt: "Adjustable bed in a care room",
  },
  {
    title: "Damage assessment after a move",
    description: "An on-site assessment can document visible damage and identify what needs repair.",
    image: "/home/hero-coverage.jpg",
    alt: "Wheelchair parked in a well-lit care facility hallway",
  },
] as const;
