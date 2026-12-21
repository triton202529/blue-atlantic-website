import { brandAssets } from "@/lib/brand";
import type { PlatformAvailabilityKind } from "@/lib/platform-availability";

export interface CompanyStructureRow {
  id: string;
  name: string;
  area: string;
  role: string;
  position: string;
  status: PlatformAvailabilityKind;
  /** Omitted when no approved logo asset exists (text-only presentation). */
  logoSrc?: string;
  logoAlt?: string;
  isSeal?: boolean;
}

const ecosystemBase = "/brand/ecosystem";

export const companyStructureIntro =
  "Blue Atlantic operates as the enterprise group behind a portfolio of platforms, systems, and future initiatives developed with shared standards, disciplined execution, and long-term institutional purpose. Availability varies by platform.";

export const companyStructureRows: CompanyStructureRow[] = [
  {
    id: "blue-atlantic",
    name: "Blue Atlantic",
    area: "Enterprise group",
    role: "Company structure, shared standards, governance, product direction, and long-term institutional development.",
    position: "Core company",
    status: "core-company",
    logoSrc: brandAssets.companyLogoDisplay,
    logoAlt: "Blue Atlantic company logo",
    isSeal: true,
  },
  {
    id: "tropicash",
    name: "Tropicash",
    area: "Financial technology",
    role: "Digital wallet and payment infrastructure platform designed to help Caribbean users and businesses send and receive money locally and regionally, manage wallet balances, and support future financial service integrations.",
    position: "Platform",
    status: "coming-soon",
    logoSrc: `${ecosystemBase}/tropicash-logo.png`,
    logoAlt: "Tropicash logo",
  },
  {
    id: "tropicart",
    name: "Tropicart",
    area: "E-commerce and digital commerce",
    role: "Caribbean-focused e-commerce marketplace designed to connect shoppers, retailers, distributors, and independent businesses through a unified digital platform.",
    position: "Platform",
    status: "coming-soon",
    logoSrc: `${ecosystemBase}/tropicart-emblem.webp`,
    logoAlt: "Tropicart emblem",
  },
  {
    id: "elitehire-solutions",
    name: "EliteHire Solutions / EliteHire Pro",
    area: "Workforce technology",
    role: "Workforce technology platform supporting employers, job seekers, job discovery, structured hiring, employer tools, and regional labor visibility through EliteHire Pro.",
    position: "Platform",
    status: "available-now",
    logoSrc: `${ecosystemBase}/elitehire-logo.png`,
    logoAlt: "EliteHire Solutions logo",
  },
  {
    id: "triton",
    name: "TRITON",
    area: "Intelligence and research",
    role: "Intelligent trading and market research system developed within Triton Labs, the research and development division of Blue Atlantic Technologies. A research and development initiative, not a commercial product.",
    position: "Intelligence system",
    status: "intelligence-system",
    logoSrc: `${ecosystemBase}/triton-logo.png`,
    logoAlt: "TRITON logo",
  },
  {
    id: "sentinel",
    name: "Sentinel",
    area: "Financial oversight",
    role: "Centralized financial oversight and record keeping platform designed to help businesses track finances, activity, controls, and operating records from one place.",
    position: "Oversight platform",
    status: "available-now",
    logoSrc: `${ecosystemBase}/sentinel-logo.png`,
    logoAlt: "Sentinel logo",
  },
  {
    id: "talkledger",
    name: "Talkledger",
    area: "Productivity and intelligent applications",
    role: "Intelligent voice recording and transcription application designed to help individuals capture conversations, interviews, meetings, and personal notes.",
    position: "Application",
    status: "coming-soon",
  },
];

export const companyStructurePreviewColumns = [
  {
    title: "Blue Atlantic",
    description: "Core company and enterprise technology group.",
    items: ["Blue Atlantic Inc.", "Blue Atlantic Technologies", "Triton Labs"],
  },
  {
    title: "Platforms and systems",
    description: "Platforms and systems within the Blue Atlantic ecosystem.",
    items: [
      "Tropicash",
      "Tropicart",
      "EliteHire Solutions / EliteHire Pro",
      "TRITON",
      "Sentinel",
      "Talkledger",
    ],
  },
  {
    title: "Technology capability",
    description: "Shared technology capability across Blue Atlantic.",
    items: [
      "Automation systems",
      "Dashboards",
      "Financial infrastructure tools",
      "Workforce systems",
      "Proprietary intelligence tools",
    ],
  },
] as const;
