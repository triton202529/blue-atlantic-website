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

/**
 * Homepage commercial list. Keep these eight items and their wording unchanged
 * so the Home page remains aligned with the BA-WEB-03D baseline.
 */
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

/**
 * Technology page capability list. Separate from the homepage eight-item list
 * so Home content stays unchanged.
 */
export const technologyCapabilities = [
  {
    title: "Custom software",
    description:
      "Purpose-built business applications and internal tools tailored to specific operational requirements.",
  },
  {
    title: "Web and mobile applications",
    description: "Customer-facing websites, mobile applications and digital portals.",
  },
  {
    title: "Business operations systems",
    description:
      "Inventory management, operational records, management software and organizational workflows.",
  },
  {
    title: "Workflow automation",
    description: "Automated processes, approvals, notifications, task routing and reporting.",
  },
  {
    title: "Digital product development",
    description:
      "Marketplaces, digital platforms, customer portals and complete software products.",
  },
  {
    title: "Enterprise dashboards",
    description:
      "Administrative controls, monitoring, reporting, analytics and operational visibility.",
  },
  {
    title: "Financial operations software",
    description: "Financial records, reporting, monitoring and business oversight tools.",
  },
  {
    title: "System integration",
    description: "APIs, application connectivity and integrated business workflows.",
  },
  {
    title: "Ecommerce solutions",
    description:
      "Online stores, product management, digital commerce systems and merchant tools.",
  },
  {
    title: "AI-powered applications",
    description:
      "Intelligent assistants, document processing and AI-enabled business automation.",
  },
  {
    title: "Data and analytics systems",
    description:
      "Data processing, business intelligence, analytical tools and reporting systems.",
  },
  {
    title: "Database and digital infrastructure",
    description:
      "Database architecture, backend systems, cloud-based applications and supporting digital infrastructure.",
  },
] as const;

/** Prospective client sectors for the Technology page. Not a client list. */
export const industrySectors = [
  {
    title: "Retail and ecommerce",
    description:
      "Digital storefronts, inventory systems, customer platforms and commerce management tools.",
  },
  {
    title: "Banking and financial services",
    description:
      "Financial operations software, reporting systems, digital interfaces and technology integrations.",
  },
  {
    title: "Hospitality and tourism",
    description:
      "Reservation systems, customer management, operational tools and digital guest experiences.",
  },
  {
    title: "Transportation and logistics",
    description:
      "Shipment management, operational tracking, scheduling and logistics coordination systems.",
  },
  {
    title: "Professional services",
    description:
      "Client portals, document management, workflow automation and business administration tools.",
  },
  {
    title: "Recruitment and workforce management",
    description:
      "Recruitment platforms, workforce systems, applicant management and employer tools.",
  },
  {
    title: "Education and institutions",
    description:
      "Administrative systems, digital portals, information management and organizational workflows.",
  },
  {
    title: "Small and medium-sized enterprises",
    description:
      "Practical digital solutions designed to improve everyday operations and support business growth.",
  },
] as const;

export const developmentProcess = [
  {
    title: "Discovery",
    description: "Understand your business, objectives and technical requirements.",
  },
  {
    title: "Architecture & Design",
    description: "Design a solution tailored to your operational needs.",
  },
  {
    title: "Development",
    description: "Build, integrate and refine the system.",
  },
  {
    title: "Testing & Validation",
    description:
      "Evaluate functionality, reliability and performance against agreed requirements.",
  },
  {
    title: "Deployment & Support",
    description: "Implement the solution and establish ongoing support requirements.",
  },
] as const;

/** Public research areas shown for the internal TRITON example. */
export const tritonResearchAreas = [
  "Machine learning",
  "Predictive modeling",
  "Computational analysis",
  "Intelligent decision support",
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
