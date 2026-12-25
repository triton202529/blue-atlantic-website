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

/** Supplied logo files with their intrinsic dimensions and measured display sizes. */
const imageLogos: Partial<
  Record<
    PlatformId,
    { src: string; alt: string; width: number; height: number; sizes: string }
  >
> = {
  tropicash: {
    src: `${logoBase}/tropicash-logo.png`,
    alt: "Tropicash logo",
    width: 1536,
    height: 664,
    sizes: "(max-width: 62rem) 90vw, 40rem",
  },
  "elitehire-solutions": {
    src: `${logoBase}/elitehire-logo.png`,
    alt: "EliteHire Pro logo",
    width: 1536,
    height: 1536,
    sizes: "(max-width: 40rem) 13rem, (max-width: 62rem) 14rem, 22rem",
  },
  sentinel: {
    src: `${logoBase}/sentinel-logo.png`,
    alt: "Sentinel logo",
    width: 512,
    height: 512,
    sizes: "(max-width: 62rem) 20rem, 35rem",
  },
  talkledger: {
    src: `${logoBase}/talkledger-icon.png`,
    alt: "Talkledger icon",
    width: 1024,
    height: 1024,
    sizes: "(max-width: 40rem) 14rem, (max-width: 62rem) 28rem, 20rem",
  },
  triton: {
    src: `${logoBase}/triton-logo.png`,
    alt: "TRITON logo",
    width: 580,
    height: 265,
    sizes: "(max-width: 40rem) 17rem, (max-width: 62rem) 23rem, 24rem",
  },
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
        <Image {...logo} alt={logo.alt} sizes={logo.sizes} />
      ) : id === "tropicart" ? (
        <>
          <Image
            src={`${logoBase}/tropicart-emblem.webp`}
            alt=""
            width={512}
            height={512}
            sizes="9.5rem"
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
