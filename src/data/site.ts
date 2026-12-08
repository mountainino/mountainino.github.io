// Single source of truth for brand, contact, legal-entity and service copy.
// All wording comes from the Mountain Innovation business cards.

export interface Phone {
  display: string;
  href: string;
}

export interface Service {
  title: string;
  description: string;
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
    {
      title: 'Hardware design & engineering',
      description: 'Design and engineering of physical devices and systems.',
    },
    {
      title: 'Auto, Boat, Drone & Robot engineering',
      description: 'Engineering for vehicles, vessels, drones, and robots.',
    },
    {
      title: 'High & low voltage systems engineering & provisioning',
      description: 'Engineering and provisioning of high- and low-voltage power systems.',
    },
    {
      title: 'Device automation & controls',
      description: 'Automation and control systems for devices.',
    },
    {
      title: 'Mobile fabrication: metalwork & carpentry',
      description: 'Metalwork and carpentry, brought to the job.',
    },
  ],
  software: [
    {
      title: 'Automation: Business, Devices, Media & more!',
      description: 'Automating business processes, devices, media, and more.',
    },
    {
      title: 'Home & Office automation',
      description: 'Automation for homes and offices.',
    },
    {
      title: 'AI Efficiency & Cost Reduction',
      description: 'Making AI use more efficient and less costly.',
    },
    {
      title: 'Local LLMs & agentic AI systems',
      description: 'Locally run language models and agentic AI systems.',
    },
    {
      title: 'Pro AV: Q-SYS & IT systems config',
      description: 'Q-SYS professional AV and IT systems configuration.',
    },
    {
      title: 'DevOps, infrastructure, and web apps',
      description: 'DevOps, infrastructure, and web applications.',
    },
  ],
};

export const founder = {
  name: 'Daniel Love',
  titleLine: 'Creator. Developer. Engineer.',
  role: `Owner of ${legal.parentName}`,
  phone: { display: 'REDACTED', href: 'tel:REDACTED' } satisfies Phone,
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
