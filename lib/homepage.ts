import type { CompanyAccent } from "@/lib/card-themes";
import { tropicartWebsiteUrl } from "@/lib/site";

export const homeHeroCopy = {
  eyebrow: "Blue Atlantic",
  headline:
    "Building modern enterprise infrastructure for the Caribbean and beyond.",
  supportingCopy:
    "Blue Atlantic is a Caribbean-born enterprise group building technology, financial infrastructure, digital commerce, workforce platforms, and intelligent systems. We develop practical products with disciplined execution and regional understanding.",
  primaryCta: { label: "Explore our platforms", href: "/companies" },
  secondaryCta: { label: "Start a conversation", href: "/contact" },
} as const;

export const homeBuildAreas = [
  {
    id: "financial-technology",
    title: "Financial technology",
    description:
      "Wallet and payment infrastructure shaped around Caribbean business realities and future service integrations.",
    href: "/companies#tropicash",
    featured: true,
    icon: "wallet" as const,
  },
  {
    id: "digital-commerce",
    title: "Digital commerce",
    description:
      "A Caribbean-focused marketplace designed to connect shoppers, retailers, and independent businesses.",
    href: "/companies#tropicart",
    featured: false,
    icon: "commerce" as const,
  },
  {
    id: "recruitment-technology",
    title: "Recruitment technology",
    description:
      "Hiring and labor systems that connect employers, job seekers, and regional opportunity.",
    href: "/companies#elitehire-solutions",
    featured: false,
    icon: "workforce" as const,
  },
  {
    id: "intelligent-systems",
    title: "Artificial intelligence and intelligent systems",
    description:
      "Research and decision-support systems developed within Blue Atlantic Technologies and Triton Labs.",
    href: "/technology",
    featured: false,
    icon: "intelligence" as const,
  },
  {
    id: "productivity-applications",
    title: "Productivity applications",
    description:
      "Applications in development that help people capture conversations and turn them into searchable knowledge.",
    href: "/companies#talkledger",
    featured: false,
    icon: "productivity" as const,
  },
] as const;

export type HomePlatformStatus =
  | "Available"
  | "In development"
  | "Coming soon"
  | "Internal system";

export interface HomePlatform {
  id: string;
  name: string;
  category: string;
  description: string;
  status: HomePlatformStatus;
  accent: CompanyAccent;
  href: string;
  externalLink?: { label: string; href: string };
}

export function homePlatformStatusClasses(status: HomePlatformStatus): string {
  switch (status) {
    case "Available":
      return "border-brand-atlantic/30 bg-brand-surface-blue text-brand-navy";
    case "In development":
    case "Coming soon":
      return "border-brand-border bg-brand-soft text-brand-muted";
    case "Internal system":
      return "border-brand-navy/15 bg-brand-navy/5 text-brand-navy/80";
    default:
      return "border-brand-border bg-white text-brand-muted";
  }
}

export const homePlatforms: HomePlatform[] = [
  {
    id: "tropicash",
    name: "Tropicash",
    category: "Financial technology",
    description:
      "Digital wallet and payment infrastructure for Caribbean users and businesses.",
    status: "In development",
    accent: "fintech",
    href: "/companies#tropicash",
  },
  {
    id: "tropicart",
    name: "Tropicart",
    category: "E-commerce and Digital Commerce",
    description:
      "A Caribbean-focused e-commerce marketplace designed to connect shoppers, retailers, distributors, and independent businesses.",
    status: "Coming soon",
    accent: "commerce",
    href: "/companies#tropicart",
    externalLink: {
      label: "Visit Website",
      href: tropicartWebsiteUrl,
    },
  },
  {
    id: "elitehire-solutions",
    name: "EliteHire Solutions / EliteHire Pro",
    category: "Workforce technology",
    description:
      "Job discovery, structured hiring, and employer tools for regional workforce needs.",
    status: "Available",
    accent: "workforce",
    href: "/companies#elitehire-solutions",
    externalLink: {
      label: "Visit EliteHire Pro",
      href: "https://elitehirepro.co/",
    },
  },
  {
    id: "triton",
    name: "TRITON",
    category: "Intelligence & research",
    description:
      "An intelligent trading and market research system developed within Triton Labs. A research and development initiative, not a commercial product.",
    status: "Internal system",
    accent: "intelligence",
    href: "/companies#triton",
  },
  {
    id: "sentinel",
    name: "Sentinel",
    category: "Financial oversight",
    description:
      "Centralized financial records, controls, and operating visibility for businesses.",
    status: "Available",
    accent: "oversight",
    href: "/companies#sentinel",
    externalLink: {
      label: "Visit Sentinel",
      href: "https://sentinel-xi-seven.vercel.app/",
    },
  },
  {
    id: "talkledger",
    name: "Talkledger",
    category: "Productivity and Intelligent Applications",
    description:
      "An intelligent voice recording and transcription application for conversations, interviews, meetings, and personal notes.",
    status: "Coming soon",
    accent: "productivity",
    href: "/companies#talkledger",
  },
];

export const homeAudiencePaths = [
  {
    title: "Build a technology system",
    description:
      "Automation, dashboards, internal tools, and product infrastructure for real operations.",
    href: "/technology",
    cta: "View technology",
    icon: "systems" as const,
  },
  {
    title: "Explore our platforms",
    description:
      "See Tropicash, Tropicart, EliteHire Pro, TRITON, Sentinel, Talkledger, and how the ecosystem is structured.",
    href: "/companies",
    cta: "View platforms",
    icon: "platforms" as const,
  },
  {
    title: "Discuss a partnership",
    description:
      "Start a conversation about collaboration, regional initiatives, or platform engagement.",
    href: "/contact",
    cta: "Contact Blue Atlantic",
    icon: "partnership" as const,
  },
  {
    title: "Learn about Blue Atlantic",
    description:
      "Understand the company direction, Caribbean focus, and long-term operating approach.",
    href: "/about",
    cta: "About Blue Atlantic",
    icon: "about" as const,
  },
] as const;

export const homeWhyPoints = [
  {
    title: "Caribbean-first execution",
    description:
      "Built for regional context, local realities, and serious Caribbean enterprise needs.",
    icon: "region" as const,
  },
  {
    title: "Enterprise discipline",
    description:
      "Shared standards, clear operating structure, and governance-aware product development.",
    icon: "discipline" as const,
  },
  {
    title: "Long-term institution building",
    description:
      "Focused platforms and capabilities designed for durable regional infrastructure.",
    icon: "institution" as const,
  },
] as const;
