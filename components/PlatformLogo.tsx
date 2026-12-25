import Image from "next/image";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { PlatformId } from "@/lib/platforms";

/** Tropicart's approved wordmark face, matching its published website. */
const tropicartFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["800"],
  display: "swap",
});

const logoBase = "/brand/ecosystem";

/** Supplied logo files with their intrinsic dimensions. */
const imageLogos: Partial<
  Record<PlatformId, { src: string; alt: string; width: number; height: number }>
> = {
  tropicash: { src: `${logoBase}/tropicash-logo.png`, alt: "Tropicash logo", width: 1536, height: 664 },
  "elitehire-solutions": {
    src: `${logoBase}/elitehire-logo.png`,
    alt: "EliteHire Pro logo",
    width: 1536,
    height: 1536,
  },
  sentinel: { src: `${logoBase}/sentinel-logo.png`, alt: "Sentinel logo", width: 512, height: 512 },
  talkledger: {
    src: `${logoBase}/talkledger-icon.png`,
    alt: "Talkledger icon",
    width: 1024,
    height: 1024,
  },
  triton: { src: `${logoBase}/triton-logo.png`, alt: "TRITON logo", width: 580, height: 265 },
};

/**
 * A platform identity on a plate matching that logo's own background, so the
 * supplied artwork is never recolored or stretched.
 */
export default function PlatformLogo({ id }: { id: PlatformId }) {
  const logo = imageLogos[id];

  return (
    <div className={`logo-plate logo-plate--${id}`}>
      {logo ? (
        <Image {...logo} alt={logo.alt} sizes="(max-width: 56rem) 90vw, 30rem" />
      ) : id === "tropicart" ? (
        <>
          <Image
            src={`${logoBase}/tropicart-emblem.webp`}
            alt=""
            width={512}
            height={512}
            sizes="8rem"
          />
          <span
            role="img"
            aria-label="Tropicart logo"
            className={`tropicart-word ${tropicartFont.className}`}
          >
            <span aria-hidden="true" className="tropicart-word__tropi">
              Tropi
            </span>
            <span aria-hidden="true" className="tropicart-word__cart">
              cart
            </span>
          </span>
        </>
      ) : null}
    </div>
  );
}
