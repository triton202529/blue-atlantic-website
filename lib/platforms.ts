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

export type PlatformStatus = "available" | "development" | "research";

export const platformStatusLabels: Record<PlatformStatus, string> = {
  available: "Available Now",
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
      "A Caribbean digital wallet and payment infrastructure platform, currently under development.",
    capabilities: [
      "Local and regional money transfers",
      "Wallet balance management",
      "Future financial service integrations",
    ],
    description:
      "Tropicash is a Caribbean digital wallet and payment infrastructure platform currently under development. It is planned to help individuals and businesses send and receive money locally and regionally, manage wallet balances and support future financial service integrations.",
    note: "No payment, wallet or remittance services are offered today.",
  },
  {
    id: "tropicart",
    name: "Tropicart",
    category: "Ecommerce marketplace",
    status: "development",
    summary:
      "A Caribbean ecommerce marketplace under development, intended to connect buyers and sellers.",
    capabilities: [
      "Marketplace for retailers, distributors and independent businesses",
      "Wider access to regional products",
      "Cross-island trade",
    ],
    description:
      "Tropicart is a Caribbean ecommerce marketplace currently under development. It is intended to connect shoppers with retailers, distributors and independent businesses, widen access to regional products and create new opportunities for cross-island trade.",
    note: "The website is pre-launch: shopping, payments, merchant payouts and regional shipping are not yet available.",
    link: { label: "Visit Tropicart website", href: "https://tropicart.pages.dev" },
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
    status: "development",
    summary:
      "Voice recording and intelligent note-taking, designed for transcription and organized audio notes.",
    description:
      "Talkledger is a voice recording and intelligent note-taking platform designed to support transcription and organized audio notes for conversations, interviews, meetings and personal use.",
    note: "Not yet publicly launched or available for download.",
    capabilities: [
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
