import Image from "next/image";
import type { SiteImage } from "@/lib/images";

interface SiteFigureProps {
  image: SiteImage;
  sizes: string;
  className?: string;
  preload?: boolean;
  /** CSS-only editorial treatment. Original image files are unchanged. */
  treatment?: "left" | "right";
}

/** Photograph. Attribution required by the license is published on the legal page. */
export default function SiteFigure({
  image,
  sizes,
  className = "",
  preload = false,
  treatment,
}: SiteFigureProps) {
  const treatmentClass =
    treatment === "right"
      ? "photo-editorial photo-editorial--right"
      : treatment === "left"
        ? "photo-editorial"
        : "";

  return (
    <figure className={`figure ${treatmentClass} ${className}`.trim()}>
      <div className="figure__frame">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          preload={preload}
          style={image.position ? { objectPosition: image.position } : undefined}
        />
      </div>
    </figure>
  );
}
