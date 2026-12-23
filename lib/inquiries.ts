import { contactEmail } from "@/lib/site";

/**
 * Inquiry paths. Each one is an email to the official address with a prefilled
 * subject; there is no form or backend.
 */
export function inquiryHref(subject: string): string {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;
}

export const technologyProjectHref = inquiryHref("Technology project inquiry");
export const researchProjectHref = inquiryHref("Research project inquiry");
export const corporateInquiryHref = inquiryHref("Corporate inquiry");

export const inquiryPaths = [
  {
    id: "technology",
    title: "Technology projects",
    description: "Software, systems and digital products built for your organization.",
    cta: "Discuss a Technology Project",
    href: technologyProjectHref,
    categories: [
      "Custom software development",
      "Business systems and automation",
      "Digital product development",
    ],
  },
  {
    id: "research",
    title: "Research projects",
    description: "Experimental ideas and hard technical problems for Triton Labs.",
    cta: "Discuss a Research Project",
    href: researchProjectHref,
    categories: ["Experimental projects and applied research"],
  },
  {
    id: "corporate",
    title: "Corporate and partnerships",
    description: "Matters concerning Blue Atlantic, its platforms and relationships.",
    cta: "Contact Blue Atlantic",
    href: corporateInquiryHref,
    categories: [
      "Corporate matters",
      "Business partnerships",
      "Institutional engagement",
      "Platform inquiries",
    ],
  },
] as const;
