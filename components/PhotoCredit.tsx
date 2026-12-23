import type { SiteImage } from "@/lib/images";

/** Attribution line: place, photographer (linked to source) and license. */
export default function PhotoCredit({ image }: { image: SiteImage }) {
  return (
    <>
      {image.place}. Photo:{" "}
      <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">
        {image.author}
      </a>
      ,{" "}
      <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer">
        {image.license}
      </a>
      , resized; may be cropped.
    </>
  );
}
