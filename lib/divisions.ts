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
 *
 * Owner-confirmed for BA-WEB-02B: Blue Atlantic Technologies builds systems for
 * external clients, and Triton Labs accepts inquiries about experimental and
 * research projects.
 */

/** Commercial software and systems development offered to clients. */
export const commercialCapabilities = [
  {
    title: "Custom software",
    description: "Purpose-built business applications and internal tools.",
  },
  {
    title: "Web and mobile applications",
    description: "Customer-facing websites, applications and portals.",
  },
  {
    title: "Business operations systems",
    description:
      "Management software, operational records, inventory workflows and organizational processes.",
  },
  {
    title: "Workflow automation",
    description:
      "Approvals, notifications, repetitive processes, task routing and reporting.",
  },
  {
    title: "Digital product development",
    description:
      "Marketplaces, digital platforms, customer portals and complete software products.",
  },
  {
    title: "Enterprise dashboards",
    description:
      "Administrative controls, monitoring, reporting and operational visibility.",
  },
  {
    title: "Financial operations software",
    description: "Financial records, reporting, monitoring and business oversight tools.",
  },
  {
    title: "System integration",
    description: "APIs, application connectivity and integrated workflows.",
  },
] as const;

export const developmentProcess = [
  { title: "Understand", description: "Understand the client\u2019s requirements." },
  { title: "Design", description: "Design the appropriate solution." },
  { title: "Develop", description: "Develop and validate the system." },
  {
    title: "Deploy",
    description: "Deploy and agree on ongoing support requirements.",
  },
] as const;

/** Research and experimental development undertaken by Triton Labs. */
export const researchCapabilities = [
  "Experimental software and system development",
  "Artificial intelligence",
  "Machine learning",
  "Predictive analytics and modeling",
  "Computational research",
  "Intelligent automation",
  "Data engineering",
  "Advanced algorithm development",
  "Decision-support systems",
  "Proof-of-concept development",
  "Emerging technology exploration",
  "Applied research and research partnerships",
] as const;

export const tritonDisclosures = [
  "Internal research and intelligence system",
  "Developed through Triton Labs",
  "Not commercially available",
  "No public trading access",
  "Not an investment, brokerage or advisory service",
] as const;
