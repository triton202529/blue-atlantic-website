/**
 * Single source of truth for the platform portfolio. Every page reads names,
 * descriptions, statuses and links from here so they cannot drift apart.
 */

export type PlatformId =
  | "tropicash"
  | "tropicart"
  | "elitehire-solutions"
  | "talkledger"
  | "sentinel"
  | "triton";

export type PlatformStatus = "available" | "ready" | "development" | "research";

export const platformStatusLabels: Record<PlatformStatus, string> = {
  available: "Available Now",
  ready: "Ready for Launch",
  development: "In Development",
  research: "Research & Development",
};

export interface Platform {
  /** Also the anchor on /companies, so existing links keep working. */
  id: PlatformId;
  name: string;
  category: string;
  status: PlatformStatus;
  summary: string;
  /** Platforms-page category when it differs from the homepage label. */
  portfolioCategory?: string;
  description: string;
  /** Clarifies what is not yet available. */
  note?: string;
  capabilities: readonly string[];
  link?: { label: string; href: string };
}

/** Portfolio order as approved for BA-WEB-02A. */
export const platforms: readonly Platform[] = [
  {
    id: "tropicash",
    name: "Tropicash",
    category: "Digital wallet and payments",
    status: "development",
    summary:
      "A Caribbean financial technology platform designed to simplify digital payments, money transfers and access to financial services.",
    capabilities: [
      "Digital wallet management",
      "Local and regional money transfers",
      "Digital payment infrastructure",
      "Merchant payment solutions",
      "Financial service integrations",
      "Payment and settlement infrastructure",
    ],
    description:
      "A Caribbean financial technology platform designed to simplify digital payments, money transfers and access to financial services.",
    note: "Tropicash is currently in development. Payment, wallet and remittance services are not yet commercially available.",
  },
  {
    id: "tropicart",
    name: "Tropicart",
    category: "Ecommerce marketplace",
    status: "development",
    summary:
      "A Caribbean ecommerce marketplace designed to connect consumers, retailers, wholesalers and independent businesses through a unified digital shopping experience.",
    capabilities: [
      "Multi-vendor marketplace",
      "Merchant storefronts",
      "Product and inventory management",
      "Digital checkout and order management",
      "Merchant management dashboards",
      "Regional commerce and distribution",
    ],
    description:
      "A Caribbean ecommerce marketplace designed to connect consumers, retailers, wholesalers and independent businesses through a unified digital shopping experience.",
    note: "Tropicart is preparing for launch. Marketplace transactions, live payments, merchant payouts and regional shipping services are not yet commercially available.",
    link: { label: "Visit Tropicart Website", href: "https://tropicart.pages.dev" },
  },
  {
    id: "elitehire-solutions",
    name: "EliteHire Pro",
    category: "Recruitment and workforce technology",
    status: "available",
    summary:
      "Job discovery, structured hiring and employer tools for the Caribbean workforce.",
    capabilities: [
      "Job discovery",
      "Structured hiring",
      "Employer tools",
      "Regional labor visibility",
    ],
    description:
      "EliteHire Pro is the platform of EliteHire Solutions, which develops workforce technology for employers, job seekers and regional labor visibility. It supports job discovery, structured hiring, employer tools and modern employment infrastructure across the Caribbean.",
    link: { label: "Visit EliteHire Pro", href: "https://elitehirepro.co/" },
  },
  {
    id: "talkledger",
    name: "Talkledger",
    category: "Voice recording and note-taking",
    portfolioCategory: "Voice recording and intelligent note-taking",
    status: "ready",
    summary:
      "An intelligent voice recording and note-taking application designed to turn conversations, meetings, interviews and personal recordings into organized, searchable audio notes and transcripts.",
    description:
      "An intelligent voice recording and note-taking application designed to turn conversations, meetings, interviews and personal recordings into organized, searchable audio notes and transcripts.",
    note: "Ready for launch. Not yet publicly available for download.",
    capabilities: [
      "Voice recording",
      "Offline audio recording and playback",
      "Audio transcription",
      "Speaker-labeled transcripts",
      "Transcript search",
      "Transcript translation",
      "Audio playback controls",
      "Recording organization and sharing",
    ],
  },
  {
    id: "sentinel",
    name: "Sentinel",
    category: "Financial oversight and records",
    status: "available",
    summary:
      "Financial oversight and record keeping for businesses, in one place.",
    capabilities: [
      "Finance and activity tracking",
      "Controls and operating records",
      "Structured financial review",
      "Transparency and accountability",
    ],
    description:
      "Sentinel is a financial oversight and record keeping platform designed to help businesses track finances, activity, controls and operating records from one centralized place. It supports transparency, structured financial review and accountability.",
    link: { label: "Visit Sentinel", href: "https://sentinel-xi-seven.vercel.app/" },
  },
  {
    id: "triton",
    name: "TRITON",
    category: "Internal research system",
    status: "research",
    summary:
      "An internal research and intelligence system developed through Triton Labs.",
    capabilities: [
      "Market research",
      "Decision support",
      "Disciplined analysis",
    ],
    description:
      "TRITON is an internal research and intelligence system developed through Triton Labs, the research and development division of Blue Atlantic Technologies. It supports market research, decision support and disciplined analysis.",
    note: "TRITON is not commercially available. It offers no public trading access and is not an investment, brokerage or advisory service.",
  },
];

export function getPlatform(id: PlatformId): Platform {
  const platform = platforms.find((item) => item.id === id);
  if (!platform) {
    throw new Error(`Unknown platform: ${id}`);
  }
  return platform;
}
