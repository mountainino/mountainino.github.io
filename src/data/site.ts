// Single source of truth for brand, contact, legal-entity and service copy.
// Wording comes from the Mountain Innovation business cards.

export interface Phone {
  display: string;
  href: string;
}

export interface Service {
  title: string;
}

export const site = {
  name: 'Mountain Innovation',
  tagline: 'build on solid ground',
  domain: 'mountainin.com',
  url: 'https://mountainin.com',
  phone: { display: '818.849.1441', href: 'tel:+18188491441' } satisfies Phone,
  booking: { label: 'Book a 10-minute call', href: 'https://calendly.com/carefreeinv/10m' },
  description:
    'Mountain Innovation: hardware and software engineering, automation, and AI systems. Build on solid ground.',
  summary:
    'Hardware and software services: design and fabrication, power and controls, robotics and drones, AV production, automation, AI systems, DevOps and web development.',
} as const;

/**
 * Mountain Innovation is not (yet) its own company. When it becomes its own
 * LLC, update this group only: every page and the JSON-LD read from here.
 */
export const legal = {
  status: 'division',
  parentName: 'Carefree Investments LLC',
  parentUrl: 'https://carefreeinv.com',
  statement: 'Mountain Innovation is a division of Carefree Investments LLC.',
} as const;

export const services: { hardware: Service[]; software: Service[] } = {
  hardware: [
    { title: 'Hardware design & engineering' },
    { title: 'Auto, Boat, Drone & Robot engineering' },
    { title: 'High & low voltage systems engineering & provisioning' },
    { title: 'Device automation & controls' },
    { title: 'Mobile fabrication: metalwork & carpentry' },
    { title: 'Robotics: control systems, machine vision, LLM firewalls & drone payloads' },
    { title: 'Drone operations (FAA Part 107)' },
    { title: 'AV production: camera operation, video editing & FOH audio' },
    { title: 'Solar mobile lab' },
  ],
  software: [
    { title: 'Automation: Business, Devices, Media & more!' },
    { title: 'Home & Office automation' },
    { title: 'AI Efficiency & Cost Reduction' },
    { title: 'Local LLMs & agentic AI systems' },
    { title: 'Pro AV: Q-SYS & IT systems config' },
    { title: 'DevOps, infrastructure, and web apps' },
    { title: 'AI harness development, deterministic optimization & ontology definition' },
    { title: 'AI on AMD ROCm' },
    { title: 'Linux, Ansible & Azure AI Search' },
    { title: 'PHP, Python, Drupal & WordPress development' },
  ],
};

export const nav = [
  { href: '/hardware/', label: 'Hardware' },
  { href: '/software/', label: 'Software' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
] as const;
