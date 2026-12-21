import PlatformLogoGraphic from "@/components/PlatformLogoGraphic";
import {
  ecosystemLogoTreatmentClasses,
  getEcosystemLogo,
} from "@/lib/ecosystem-brand";

type EcosystemLogoVariant = "strip" | "card";

interface EcosystemLogoProps {
  companyId?: string;
  variant?: EcosystemLogoVariant;
  className?: string;
  priority?: boolean;
}

export default function EcosystemLogo({
  companyId,
  variant = "strip",
  className = "",
  priority = false,
}: EcosystemLogoProps) {
  const config = getEcosystemLogo(companyId);

  if (!config || !companyId) {
    return null;
  }

  const logoToneClass = `ecosystem-logo-image--${companyId}`;
  const cellToneClass = `ecosystem-logo-cell--${companyId}`;
  const isImage = config.kind === "image";

  const image = (
    <PlatformLogoGraphic
      companyId={companyId}
      context={variant === "card" ? "card" : "tile"}
      priority={priority}
      imageClassName={`ecosystem-logo-image object-contain object-center ${logoToneClass}`.trim()}
      imageStyle={{
        maxWidth: config.size.maxWidth,
        maxHeight: config.size.maxHeight,
      }}
    />
  );

  if (variant === "card") {
    return (
      <div
        className={`ecosystem-logo-cell-card ${
          isImage ? "" : "ecosystem-logo-cell-card--custom"
        } flex items-center justify-center ${cellToneClass} ${className}`.trim()}
      >
        {image}
      </div>
    );
  }

  return (
    <div
      className={`ecosystem-logo-cell-strip flex shrink-0 items-center justify-center rounded-lg ${ecosystemLogoTreatmentClasses[config.treatment]} ${className}`}
    >
      {image}
    </div>
  );
}
