/**
 * Approved corporate organizational structure (BA-WEB-02):
 *
 * Blue Atlantic Inc.
 * - Blue Atlantic Technologies
 *   - Triton Labs
 *     - TRITON intelligent trading system
 *
 * Blue Atlantic Technologies and Triton Labs are corporate divisions. They are
 * not separately incorporated companies and are not ordinary product listings.
 */

export interface CorporateDivision {
  id: "blue-atlantic-technologies" | "triton-labs";
  name: string;
  tagline: string;
  /** Short label describing what kind of entity this is. */
  designation: string;
  /** Position within the approved structure, e.g. "Division of Blue Atlantic Inc.". */
  parentLabel: string;
  summary: string;
  description: string[];
  areasLabel: string;
  areas: readonly string[];
  note?: string;
  statusLabel?: string;
}

export const blueAtlanticTechnologies: CorporateDivision = {
  id: "blue-atlantic-technologies",
  name: "Blue Atlantic Technologies",
  tagline: "Building Technology for a Connected Future",
  designation: "Technology division",
  parentLabel: "Division of Blue Atlantic Inc.",
  summary:
    "The technology development division of Blue Atlantic Inc., focused on intelligent systems, digital platforms, software infrastructure and innovative technology solutions.",
  description: [
    "Blue Atlantic Technologies is the technology development division of Blue Atlantic Inc., focused on developing intelligent systems, digital platforms, software infrastructure and innovative technology solutions.",
    "Through research, engineering and product development, the division supports Blue Atlantic's long-term vision of building scalable technology across multiple industries.",
  ],
  areasLabel: "Areas of focus",
  areas: [
    "Software engineering",
    "Artificial intelligence and machine learning",
    "Intelligent systems",
    "Digital infrastructure",
    "Platform development",
    "Research and innovation",
  ],
  note: "These are areas of focus, not a list of commercially available services.",
};

export const tritonLabs: CorporateDivision = {
  id: "triton-labs",
  name: "Triton Labs",
  tagline: "Research. Intelligence. Innovation.",
  designation: "Research and development division",
  parentLabel: "Division of Blue Atlantic Technologies",
  summary:
    "The dedicated research and development division of Blue Atlantic Technologies, focused on quantitative research, artificial intelligence, machine learning, financial intelligence and intelligent decision-making systems.",
  description: [
    "Triton Labs is the dedicated research and development division of Blue Atlantic Technologies, focused on quantitative research, artificial intelligence, machine learning, financial intelligence and intelligent decision-making systems.",
    "Its work explores the application of advanced computational methods, data analysis and automation to complex real-world challenges.",
    "TRITON is a core research and development initiative within Triton Labs.",
  ],
  areasLabel: "Research areas",
  areas: [
    "Quantitative financial research",
    "Machine learning",
    "Predictive modeling",
    "Market intelligence",
    "Intelligent automation",
    "Data engineering",
    "Decision-support systems",
    "Computational research",
  ],
  statusLabel: "Research & Development",
  note: "Triton Labs is a research and development division. It does not provide investment management, brokerage or financial advisory services.",
};

export const corporateDivisions: readonly CorporateDivision[] = [
  blueAtlanticTechnologies,
  tritonLabs,
];

/** Ordered levels used by the restrained organizational diagram. */
export const organizationLevels = [
  {
    id: "blue-atlantic-inc",
    name: "Blue Atlantic Inc.",
    role: "Parent company",
  },
  {
    id: "blue-atlantic-technologies",
    name: "Blue Atlantic Technologies",
    role: "Technology division",
  },
  {
    id: "triton-labs",
    name: "Triton Labs",
    role: "Research and development division",
  },
  {
    id: "triton",
    name: "TRITON",
    role: "Intelligent trading and market research system",
  },
] as const;
