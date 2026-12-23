/**
 * Approved corporate structure:
 *
 * Blue Atlantic Inc.
 * - Blue Atlantic Technologies (technology division)
 *   - Triton Labs (research and development division)
 *     - TRITON (internal research and intelligence system)
 *
 * The divisions are not separately incorporated companies, and TRITON is a
 * system rather than a corporate entity.
 */

export const technologyFocusAreas = [
  {
    title: "Software engineering",
    description: "Designing, building and maintaining the software behind each platform.",
  },
  {
    title: "Platform development",
    description: "Turning defined problems into products people and businesses can use.",
  },
  {
    title: "Digital infrastructure",
    description: "The technical foundations that platforms and internal systems run on.",
  },
  {
    title: "Intelligent systems",
    description: "Software that supports decisions, review and everyday workflows.",
  },
  {
    title: "Artificial intelligence and machine learning",
    description: "Applied where it improves a product or a research question.",
  },
  {
    title: "Research and innovation",
    description: "Structured experimentation, led through Triton Labs.",
  },
] as const;

export const systemTypes = [
  {
    title: "Workflow automation systems",
    description:
      "Approvals, task routing, records, notifications and internal administration.",
  },
  {
    title: "Business operations systems",
    description:
      "Tools for teams, records, internal processes and day-to-day management.",
  },
  {
    title: "Product platforms",
    description:
      "Portals, marketplaces and user-facing systems built from concept through deployment.",
  },
  {
    title: "Admin and control dashboards",
    description: "Centralized views for reporting, user management and oversight.",
  },
  {
    title: "Financial operations tools",
    description: "Systems for tracking business finances, records and controls.",
  },
  {
    title: "Intelligence and reporting systems",
    description: "Structured reporting, decision support and data visibility.",
  },
] as const;

export const researchAreas = [
  "Quantitative financial research",
  "Machine learning",
  "Predictive modeling",
  "Market intelligence",
  "Intelligent automation",
  "Data engineering",
  "Decision-support systems",
  "Computational research",
] as const;

export const triton = {
  name: "TRITON",
  record: [
    { term: "Designation", detail: "Internal research and intelligence system" },
    { term: "Developed by", detail: "Triton Labs" },
    { term: "Division of", detail: "Blue Atlantic Technologies" },
    { term: "Status", detail: "Research & Development" },
    { term: "Availability", detail: "Not commercially available" },
  ],
} as const;
