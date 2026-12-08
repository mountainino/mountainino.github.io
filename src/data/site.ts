// Single source of truth for brand, contact, legal-entity and service copy.
// Service and brand wording comes from the Mountain Innovation business cards.

export interface Phone {
  display: string;
  href: string;
}

export interface Service {
  title: string;
}

export interface CredentialGroup {
  area: string;
  items: string;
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
  note: 'Mountain Innovation started inside Carefree Investments LLC and is on its way to becoming its own company.',
} as const;

export const services: { hardware: Service[]; software: Service[] } = {
  hardware: [
    { title: 'Hardware design & engineering' },
    { title: 'Auto, Boat, Drone & Robot engineering' },
    { title: 'High & low voltage systems engineering & provisioning' },
    { title: 'Device automation & controls' },
    { title: 'Mobile fabrication: metalwork & carpentry' },
  ],
  software: [
    { title: 'Automation: Business, Devices, Media & more!' },
    { title: 'Home & Office automation' },
    { title: 'AI Efficiency & Cost Reduction' },
    { title: 'Local LLMs & agentic AI systems' },
    { title: 'Pro AV: Q-SYS & IT systems config' },
    { title: 'DevOps, infrastructure, and web apps' },
  ],
};

export const founder = {
  name: 'Daniel Love',
  titleLine: 'Creator. Developer. Engineer.',
  role: `Owner of ${legal.parentName}`,
  experienced: {
    hardware: [
      { area: 'AV', items: 'Camera Operator, Editor, FOH Engineer' },
      { area: 'Robotics', items: 'control systems, machine vision, LLM firewalls, drone payloads' },
      { area: 'Power', items: 'high & low voltage systems engineering & provisioning' },
      { area: 'Trades', items: 'welding, HVAC, landscaping, construction' },
      { area: 'Fabrication', items: 'metalwork, carpentry, solar mobile lab' },
    ],
    software: [
      { area: 'AI', items: 'Harness Dev, Deterministic Optimization, Ontology Definition' },
      { area: 'Agents', items: 'local LLMs & orchestration' },
      { area: 'DevOps', items: 'Linux, Ansible, Azure AI Search' },
      { area: 'Media', items: 'video editing' },
    ],
  } satisfies Record<string, CredentialGroup[]>,
  certified: [
    { area: 'AV/IT', items: 'Q-SYS Level 1' },
    { area: 'Drone', items: 'FAA Part 107' },
    { area: 'AI', items: 'AMD ROCm' },
    { area: 'Software', items: 'PHP, Drupal (Acquia), Python, WordPress' },
  ] satisfies CredentialGroup[],
};

export const nav = [
  { href: '/hardware/', label: 'Hardware' },
  { href: '/software/', label: 'Software' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
] as const;
