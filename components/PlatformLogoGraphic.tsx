import Image from "next/image";
import { Plus_Jakarta_Sans } from "next/font/google";
import { getEcosystemLogo } from "@/lib/ecosystem-brand";

/**
 * Tropicart's approved wordmark is set in Plus Jakarta Sans ExtraBold
 * (navy "Tropi" + emerald "cart"), matching the published Tropicart website.
 */
const tropicartWordmarkFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["800"],
  display: "swap",
});

export type PlatformLogoContext = "tile" | "feature" | "card";

const lockupEmblemSize: Record<PlatformLogoContext, number> = {
  tile: 24,
  feature: 46,
  card: 44,
};

interface PlatformLogoGraphicProps {
  companyId: string;
  context: PlatformLogoContext;
  /** Props used only for supplied image logos. */
  imageClassName?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageStyle?: React.CSSProperties;
  priority?: boolean;
}

/**
 * Renders a platform identity: a supplied logo image, the Tropicart emblem
 * lockup, or a professional text-only presentation when no approved logo
 * asset exists.
 */
export default function PlatformLogoGraphic({
  companyId,
  context,
  imageClassName = "",
  imageWidth,
  imageHeight,
  imageStyle,
  priority = false,
}: PlatformLogoGraphicProps) {
  const logo = getEcosystemLogo(companyId);

  if (!logo) {
    return null;
  }

  if (logo.kind === "tropicart-lockup") {
    const emblem = lockupEmblemSize[context];

    return (
      <span
        role="img"
        aria-label={logo.alt}
        className={`ba-tropicart-lockup ba-tropicart-lockup--${context}`}
        style={{ ["--ba-lockup-emblem" as string]: `${emblem}px` }}
      >
        <Image
          src={logo.src}
          alt=""
          aria-hidden="true"
          width={emblem}
          height={emblem}
          priority={priority}
          className="ba-tropicart-lockup__emblem"
        />
        <span
          aria-hidden="true"
          className={`ba-tropicart-lockup__wordmark ${tropicartWordmarkFont.className}`}
        >
          <span className="ba-tropicart-lockup__tropi">Tropi</span>
          <span className="ba-tropicart-lockup__cart">cart</span>
        </span>
      </span>
    );
  }

  if (logo.kind === "text") {
    return (
      <span
        aria-hidden="true"
        className={`ba-text-wordmark ba-text-wordmark--${context}`}
        data-company={companyId}
      >
        {logo.label ?? logo.alt}
      </span>
    );
  }

  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={imageWidth ?? logo.size.maxWidth}
      height={imageHeight ?? logo.size.maxHeight}
      priority={priority}
      className={imageClassName}
      style={imageStyle}
    />
  );
}
