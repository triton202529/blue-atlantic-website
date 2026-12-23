import Image from "next/image";
import type { SiteImage } from "@/lib/images";

interface SiteFigureProps {
  image: SiteImage;
  sizes: string;
  band?: boolean;
}

/** Photograph or artwork with its attribution or "illustrative" note. */
export default function SiteFigure({ image, sizes, band = false }: SiteFigureProps) {
  const { credit, note } = image;

  return (
    <figure className={band ? "figure figure--band" : "figure"}>
      <div className="figure__frame">
        <Image src={image.src} alt={image.alt} fill sizes={sizes} />
      </div>
      <figcaption>
        {credit ? (
          <>
            {credit.place}. Photo:{" "}
            <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">
              {credit.author}
            </a>
            ,{" "}
            <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">
              {credit.license}
            </a>
            , resized and cropped.
          </>
        ) : (
          note
        )}
      </figcaption>
    </figure>
  );
}
