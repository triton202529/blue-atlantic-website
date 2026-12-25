/** Official production domain. */
export const intendedProductionUrl = "https://blueatlantic.co";

export const contactEmail = "contact@blueatlantic.co";

/**
 * Explicit Legal page revision date. This value is not generated at build time.
 * Finalize it during production deployment if the publication date differs.
 */
export const legalLastUpdated = "2026-12-25";
export const legalLastUpdatedDisplay = "25 December 2026";

/** Approved client-facing slogan. Preserve wording and punctuation. */
export const clientSlogan = "Your future looks bright with Blue Atlantic.";

/** Approved corporate brand signature. Preserve wording and punctuation. */
export const brandSignature = "Caribbean roots. Global ambitions. A brighter future.";

export const contactHref = `mailto:${contactEmail}`;

/** Owner-approved WhatsApp contact. International form has no punctuation. */
export const whatsappDisplay = "+1 (869) 767-2334";
export const whatsappInternational = "18697672334";
export const whatsappMessage =
  "Hello Blue Atlantic, I would like to learn more about your services or discuss a potential business opportunity.";
export const whatsappHref = `https://wa.me/${whatsappInternational}?text=${encodeURIComponent(whatsappMessage)}`;

/** Resolves the public site URL from NEXT_PUBLIC_SITE_URL or the production domain. */
export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return envUrl ? envUrl.replace(/\/$/, "") : intendedProductionUrl;
}

/** Vercel preview builds must not compete with production in search results. */
export const isPreviewDeployment = process.env.VERCEL_ENV === "preview";

export const siteConfig = {
  name: "Blue Atlantic",
  title: "Blue Atlantic | A Caribbean-born Enterprise Group",
  description:
    "Blue Atlantic Inc. is a Caribbean-born enterprise group with its own digital platforms, custom software development for clients, and research through Triton Labs.",
  footerDescription:
    "A Caribbean-born enterprise group building businesses, technology and enterprise infrastructure for the long term.",
  keywords: [
    "Blue Atlantic",
    "Blue Atlantic Technologies",
    "Triton Labs",
    "Caribbean enterprise group",
    "Caribbean technology",
    "digital platforms",
    "research and development",
  ],
  get url() {
    return getSiteUrl();
  },
};

export const mainNavLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/companies", label: "Platforms" },
  { href: "/technology", label: "Technology" },
  { href: "/contact", label: "Contact" },
] as const;
