import type { Metadata } from "next";
import { brandAssets } from "@/lib/brand";
import { siteConfig } from "@/lib/site";

interface PageMetadataInput {
  /** Page title without the site name (the layout template appends it). */
  title: string;
  description: string;
  /** Site-relative path, e.g. "/companies". */
  path: string;
}

/**
 * Builds per-page metadata that keeps the shared Open Graph image, site name,
 * and locale (Next.js replaces, rather than merges, the parent openGraph object).
 */
export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: path,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: brandAssets.og.png,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} | Caribbean Enterprise Infrastructure`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [brandAssets.og.png],
    },
  };
}
