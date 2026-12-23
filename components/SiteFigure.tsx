import Image from "next/image";
import PhotoCredit from "@/components/PhotoCredit";
import type { SiteImage } from "@/lib/images";

interface SiteFigureProps {
  image: SiteImage;
  sizes: string;
  className?: string;
  preload?: boolean;
}

/** Photograph with its attribution. */
export default function SiteFigure({
  image,
  sizes,
  className = "",
  preload = false,
}: SiteFigureProps) {
  return (
    <figure className={`figure ${className}`}>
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
      <figcaption>
        <PhotoCredit image={image} />
      </figcaption>
    </figure>
  );
}
