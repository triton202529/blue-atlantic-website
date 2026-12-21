export type EcosystemLogoTreatment = "light" | "dark" | "neutral";

/**
 * How a platform identity is rendered:
 * - image: a supplied logo image file.
 * - tropicart-lockup: the approved Tropicart emblem plus the live navy/emerald
 *   "Tropi" + "cart" wordmark (reproduced from the approved brand guidelines).
 * - text: professional text-only presentation, used when no approved logo asset
 *   exists. No logo is invented.
 */
export type EcosystemLogoKind = "image" | "tropicart-lockup" | "text";

export interface EcosystemLogoSize {
  maxWidth: number;
  maxHeight: number;
}

export interface EcosystemLogoConfig {
  kind: EcosystemLogoKind;
  src: string;
  alt: string;
  treatment: EcosystemLogoTreatment;
  size: EcosystemLogoSize;
  /** Visible label for text-only presentations. */
  label?: string;
}

const ecosystemLogoBase = "/brand/ecosystem";

export const ecosystemLogoCells = {
  strip: {
    mobile: { width: 96, height: 52 },
    desktop: { width: 112, height: 56 },
  },
  cardHeader: {
    mobile: { height: 76 },
    desktop: { height: 84 },
  },
} as const;

export const ecosystemLogos: Record<string, EcosystemLogoConfig> = {
  tropicash: {
    kind: "image",
    src: `${ecosystemLogoBase}/tropicash-logo.png`,
    alt: "Tropicash logo",
    treatment: "light",
    size: { maxWidth: 86, maxHeight: 34 },
  },
  tropicart: {
    kind: "tropicart-lockup",
    src: `${ecosystemLogoBase}/tropicart-emblem.webp`,
    alt: "Tropicart logo",
    treatment: "light",
    size: { maxWidth: 112, maxHeight: 44 },
  },
  "elitehire-solutions": {
    kind: "image",
    src: `${ecosystemLogoBase}/elitehire-logo.png`,
    alt: "EliteHire Solutions logo",
    treatment: "dark",
    size: { maxWidth: 42, maxHeight: 42 },
  },
  triton: {
    kind: "image",
    src: `${ecosystemLogoBase}/triton-logo.png`,
    alt: "TRITON logo",
    treatment: "dark",
    size: { maxWidth: 92, maxHeight: 36 },
  },
  sentinel: {
    kind: "image",
    src: `${ecosystemLogoBase}/sentinel-logo.png`,
    alt: "Sentinel logo",
    treatment: "dark",
    // Intrinsic request size; card CSS cover-crops the square letterboxed asset.
    size: { maxWidth: 118, maxHeight: 38 },
  },
  talkledger: {
    // No approved Talkledger brand asset exists yet (the app currently ships
    // the default Expo template icon), so a text-only presentation is used.
    kind: "text",
    src: "",
    alt: "Talkledger",
    treatment: "neutral",
    size: { maxWidth: 112, maxHeight: 36 },
    label: "Talkledger",
  },
};

export function getEcosystemLogo(
  companyId?: string
): EcosystemLogoConfig | null {
  if (!companyId) {
    return null;
  }

  return ecosystemLogos[companyId] ?? null;
}

export const ecosystemCompanyIds = Object.keys(ecosystemLogos);

export const ecosystemLogoTreatmentClasses: Record<
  EcosystemLogoTreatment,
  string
> = {
  light: "bg-[#f7f5ef]",
  dark: "bg-brand-navy",
  neutral: "bg-brand-surface-blue/90",
};
