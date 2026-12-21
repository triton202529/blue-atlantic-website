import type { CompanyAccent } from "@/lib/card-themes";
import type { PlatformAvailabilityKind } from "@/lib/platform-availability";

/** Official production domain. */
export const intendedProductionUrl = "https://blueatlantic.co";

const defaultDeploymentUrl = "https://blueatlantic.co";

export const contactEmails = {
  general: "contact@blueatlantic.co",
  direct: "akim@blueatlantic.co",
} as const;

/** Resolves the public site URL from NEXT_PUBLIC_SITE_URL or deployment fallback. */
export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl) {
    return envUrl.replace(/\/$/, "");
  }
  return defaultDeploymentUrl;
}

export const siteConfig = {
  name: "Blue Atlantic",
  title: "Blue Atlantic | Caribbean Enterprise Infrastructure",
  tagline: "Building modern enterprise infrastructure for the Caribbean and beyond.",
  description:
    "Blue Atlantic is a Caribbean-born enterprise group developing technology, financial infrastructure, digital commerce, workforce platforms, intelligent systems, and productivity applications, supported by technology research and development.",
  footerDescription:
    "A Caribbean-born enterprise group building technology, financial infrastructure, digital commerce, workforce platforms, and intelligent systems with disciplined execution and long-term institutional purpose.",
  keywords: [
    "Blue Atlantic",
    "Blue Atlantic Technologies",
    "Triton Labs",
    "Caribbean enterprise",
    "enterprise infrastructure",
    "financial technology",
    "digital commerce",
    "workforce platforms",
    "intelligent systems",
    "Caribbean technology",
  ],
  get url() {
    return getSiteUrl();
  },
};

export const mainNavLinks = [
  { href: "/about", label: "About" },
  { href: "/companies", label: "Platforms" },
  { href: "/technology", label: "Technology" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNavLinks = [
  { href: "/", label: "Blue Atlantic" },
  { href: "/companies", label: "Platforms" },
  { href: "/technology", label: "Technology" },
  { href: "/contact", label: "Contact" },
  { href: "/legal", label: "Legal" },
] as const;

export const footerCompanyLinks = [
  { href: "/about", label: "About" },
  { href: "/legal", label: "Legal" },
] as const;

export const enterpriseAreas = [
  "Financial technology",
  "Digital commerce",
  "Recruitment technology",
  "Artificial intelligence",
  "Productivity applications",
  "Research and development",
] as const;

export const heroCopy = {
  headline: "Building modern enterprise infrastructure for the Caribbean and beyond.",
  supportingCopy:
    "Blue Atlantic develops technology, financial infrastructure, workforce platforms, and intelligence systems for a new generation of Caribbean enterprise. Our work combines disciplined execution, regional understanding, and global-standard product development.",
  panelTitle: "Blue Atlantic Enterprise Group",
  panelCopy:
    "A Caribbean-born company building platforms, intelligent systems, and technology for regional enterprise growth and modern operating infrastructure.",
} as const;

export const pillars = [
  {
    label: "01",
    accent: "pillar-1" as const,
    title: "Financial technology",
    description:
      "Payment and wallet infrastructure designed around regional realities, business needs, and future financial service integrations.",
  },
  {
    label: "02",
    accent: "pillar-2" as const,
    title: "Workforce technology",
    description:
      "Platforms that help connect employers, job seekers, and labor opportunities through structured, modern hiring systems.",
  },
  {
    label: "03",
    accent: "pillar-3" as const,
    title: "Intelligence systems",
    description:
      "Research, oversight, and decision-support systems built for disciplined evaluation, accountability, and operational clarity.",
  },
  {
    label: "04",
    accent: "pillar-4" as const,
    title: "Enterprise infrastructure",
    description:
      "Shared technology foundations, governance-aware systems, and product architecture designed for long-term institutional growth.",
  },
] as const;

/** Where a platform sits on the Platforms page. */
export type CompanyGroup = "available" | "upcoming" | "research";

export interface CompanyEntry {
  name: string;
  category: string;
  statusLabel: string;
  availability: PlatformAvailabilityKind;
  accent: CompanyAccent;
  description: string;
  detailDescription: string;
  href: string;
  id: string;
  group: CompanyGroup;
  /** Optional line establishing a corporate relationship (e.g. TRITON). */
  relationship?: string;
  /** Optional clarification about current availability. */
  availabilityNote?: string;
  /** Optional capability list shown on the Platforms page. */
  highlightsLabel?: string;
  highlights?: readonly string[];
  externalLink?: {
    label: string;
    href: string;
  };
}

export const companyGroups: Record<
  CompanyGroup,
  { title: string; description: string }
> = {
  available: {
    title: "Publicly available",
    description:
      "Platforms that are publicly available today through their own websites.",
  },
  upcoming: {
    title: "In development and Coming Soon",
    description:
      "Platforms that are in development or preparing for launch. They are not yet commercially operational.",
  },
  research: {
    title: "Research and development systems",
    description:
      "Systems developed within Blue Atlantic's research and development work. They are not offered as commercial products.",
  },
};

export const companyGroupOrder: readonly CompanyGroup[] = [
  "available",
  "upcoming",
  "research",
];

/** Public Tropicart promotional website (published separately). */
export const tropicartWebsiteUrl = "https://tropicart.pages.dev";

export const companies: CompanyEntry[] = [
  {
    name: "Tropicash",
    category: "Financial technology",
    statusLabel: "Coming Soon",
    availability: "coming-soon",
    accent: "fintech" as const,
    description:
      "Tropicash is currently in active development and is planned as a Caribbean digital wallet and payment infrastructure platform for individuals and businesses.",
    detailDescription:
      "Tropicash is currently in active development and is planned as a Caribbean digital wallet and payment infrastructure platform for individuals and businesses. The platform is designed to help Caribbean users and businesses send and receive money locally and regionally, manage wallet balances, and support future financial service integrations.",
    href: "/companies#tropicash",
    id: "tropicash",
    group: "upcoming",
  },
  {
    name: "Tropicart",
    category: "E-commerce and Digital Commerce",
    statusLabel: "Coming Soon",
    availability: "coming-soon",
    accent: "commerce" as const,
    description:
      "Tropicart is a Caribbean-focused e-commerce marketplace designed to connect shoppers, retailers, distributors and independent businesses through a unified digital platform.",
    detailDescription:
      "Tropicart is a Caribbean-focused e-commerce marketplace designed to connect shoppers, retailers, distributors and independent businesses through a unified digital platform. Built to expand access to regional commerce, Tropicart aims to empower businesses, improve product accessibility and create new opportunities for cross-island trade.",
    href: "/companies#tropicart",
    id: "tropicart",
    group: "upcoming",
    availabilityNote:
      "Tropicart is not yet commercially operational. The public website provides pre-launch information; shopping, payments, merchant payouts, and regional shipping are not currently available.",
    externalLink: {
      label: "Visit Website",
      href: tropicartWebsiteUrl,
    },
  },
  {
    name: "EliteHire Solutions",
    category: "Workforce technology",
    statusLabel: "Available Now",
    availability: "available-now",
    accent: "workforce" as const,
    description:
      "EliteHire Solutions develops workforce technology for employers, job seekers, and regional labor visibility. Its platform, EliteHire Pro, supports job discovery, structured hiring, employer tools, and modern employment infrastructure across the Caribbean.",
    detailDescription:
      "EliteHire Solutions develops workforce technology for employers, job seekers, and regional labor visibility. Its platform, EliteHire Pro, supports job discovery, structured hiring, employer tools, and modern employment infrastructure across the Caribbean.",
    href: "/companies#elitehire-solutions",
    id: "elitehire-solutions",
    group: "available",
    externalLink: {
      label: "Visit EliteHire Pro",
      href: "https://elitehirepro.co/",
    },
  },
  {
    name: "TRITON",
    category: "Intelligence & research",
    statusLabel: "Intelligence System",
    availability: "intelligence-system",
    accent: "intelligence" as const,
    description:
      "TRITON is an intelligent trading and market research system developed within Triton Labs, the research and development division of Blue Atlantic Technologies. It is a research and development initiative and is not offered as a commercial product.",
    detailDescription:
      "TRITON is an intelligent trading and market research system developed within Triton Labs, the research and development division of Blue Atlantic Technologies. It supports market research, decision support, and disciplined analysis. TRITON remains a distinct research and development initiative; it is not commercially available and is not offered as an investment, brokerage, or advisory service.",
    href: "/companies#triton",
    id: "triton",
    group: "research",
    relationship: "Developed within Triton Labs, a division of Blue Atlantic Technologies",
  },
  {
    name: "Sentinel",
    category: "Financial oversight",
    statusLabel: "Available Now",
    availability: "available-now",
    accent: "oversight" as const,
    description:
      "Sentinel is a financial oversight and record keeping platform designed to help businesses track finances, activity, controls, and operating records from one centralized place. Sentinel supports stronger transparency, structured financial review, and enterprise accountability.",
    detailDescription:
      "Sentinel is a financial oversight and record keeping platform designed to help businesses track finances, activity, controls, and operating records from one centralized place. Sentinel supports stronger transparency, structured financial review, and enterprise accountability.",
    href: "/companies#sentinel",
    id: "sentinel",
    group: "available",
    externalLink: {
      label: "Visit Sentinel",
      href: "https://sentinel-xi-seven.vercel.app/",
    },
  },
  {
    name: "Talkledger",
    category: "Productivity and Intelligent Applications",
    statusLabel: "Coming Soon",
    availability: "coming-soon",
    accent: "productivity" as const,
    description:
      "Talkledger is an intelligent voice recording and transcription application designed to help individuals capture conversations, interviews, meetings and personal notes.",
    detailDescription:
      "Talkledger is an intelligent voice recording and transcription application designed to help individuals capture conversations, interviews, meetings and personal notes. The application transforms recorded audio into searchable transcripts, helping users organize information, revisit important discussions and retain valuable insights.",
    href: "/companies#talkledger",
    id: "talkledger",
    group: "upcoming",
    availabilityNote:
      "Talkledger is not yet available for public download.",
    highlightsLabel: "Core capabilities",
    highlights: [
      "Voice recording",
      "Offline audio recording and playback",
      "Audio transcription",
      "Speaker identification through transcript speaker labels",
      "Transcript search",
      "Transcript translation",
      "Audio playback controls",
      "Recording organization and sharing",
    ],
  },
];

export const whyBlueAtlantic = [
  {
    title: "Caribbean-first execution",
    description:
      "Built with regional understanding and long-term commitment to Caribbean enterprise development. Systems are shaped by local context, not imported without purpose.",
  },
  {
    title: "Enterprise discipline",
    description:
      "Structured development across every platform initiative, with attention to governance, operational clarity, and sustainable execution.",
  },
  {
    title: "Long-term institution building",
    description:
      "Focused on durable platforms and enterprise infrastructure, not short-term ventures, speculative positioning, or hype-driven development.",
  },
  {
    title: "Product and governance alignment",
    description:
      "Technology, financial systems, and operational intelligence developed together with shared standards across the Blue Atlantic ecosystem.",
  },
  {
    title: "Systems designed for accountability",
    description:
      "Governance-aware development with audit visibility and structured controls that support enterprise accountability from the ground up.",
  },
  {
    title: "Regional ambition with global standards",
    description:
      "Caribbean-born enterprise group building systems designed for regional impact and the discipline expected from serious institutions.",
  },
] as const;
