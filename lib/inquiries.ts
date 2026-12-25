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

/**
 * Homepage inquiry cards. Keep titles, descriptions and calls to action
 * unchanged so Home remains aligned with the BA-WEB-03E baseline.
 */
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

/** Contact page inquiry cards. Separate from the homepage card copy. */
export const contactInquiryPaths = [
  {
    id: "technology",
    title: "Technology Projects",
    description:
      "Discuss custom software, digital products and technology solutions tailored to your organization's needs.",
    cta: "Discuss a Technology Project",
    href: technologyProjectHref,
    categories: [
      "Custom software and applications",
      "Business systems and automation",
      "Digital product development",
      "AI and intelligent systems",
      "Technology infrastructure and integration",
    ],
  },
  {
    id: "research",
    title: "Research & Innovation",
    description:
      "Connect with Triton Labs to explore experimental concepts, complex technical challenges and research-driven opportunities.",
    cta: "Discuss a Research Project",
    href: researchProjectHref,
    categories: [
      "Experimental technology projects",
      "Artificial intelligence and machine learning",
      "Prototype and proof-of-concept development",
      "Applied research collaborations",
      "Advanced technical challenges",
    ],
  },
  {
    id: "corporate",
    title: "Corporate & Strategic Partnerships",
    description:
      "Connect with Blue Atlantic regarding business opportunities, corporate matters and strategic collaborations.",
    cta: "Contact Blue Atlantic",
    href: corporateInquiryHref,
    categories: [
      "General corporate inquiries",
      "Business and strategic partnerships",
      "Financial institutions and industry relationships",
      "Institutional collaborations",
      "Platform and product inquiries",
    ],
  },
] as const;
