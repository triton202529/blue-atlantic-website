/**
 * Site photography and artwork. Sources and licenses are documented in
 * docs/BA_WEB_02A_IMAGE_SOURCES.md.
 */

export interface SiteImage {
  src: string;
  alt: string;
  /** Present for licensed photographs that require attribution. */
  credit?: {
    place: string;
    author: string;
    sourceUrl: string;
    license: string;
    licenseUrl: string;
  };
  /** Present for conceptual artwork that does not show a real location. */
  note?: string;
}

const ccBy2 = {
  author: "Jim Vajda",
  license: "CC BY 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
};

export const coastlineArtwork: SiteImage = {
  src: "/images/homepage/homepage-caribbean-hero.webp",
  alt: "Illustration of a Caribbean coastline, with mountains, a waterfront city and vessels offshore",
  note: "Illustrative image, not a specific location.",
};

export const coastlineArtworkEvening: SiteImage = {
  ...coastlineArtwork,
  src: "/images/about/about-caribbean-hero.webp",
};

export const pitonsPhoto: SiteImage = {
  src: "/images/caribbean/pitons-saint-lucia.webp",
  alt: "The Pitons of Saint Lucia in evening light, above layers of forested ridges",
  credit: {
    ...ccBy2,
    place: "The Pitons, Saint Lucia",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Piton_Layers_-_Soufri%C3%A8re,_St_Lucia.jpg",
  },
};

export const soufriereEveningPhoto: SiteImage = {
  src: "/images/caribbean/soufriere-evening.webp",
  alt: "The town of Soufrière beside the sea at sunset, with the Pitons rising behind it",
  credit: {
    ...ccBy2,
    place: "Soufrière, Saint Lucia",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Soufriere,_St._Lucia_at_sunset1.jpg",
  },
};

export const soufriereSeaPhoto: SiteImage = {
  src: "/images/caribbean/soufriere-from-sea.webp",
  alt: "Soufrière seen from the water, with cloud over the surrounding mountains",
  credit: {
    ...ccBy2,
    place: "Soufrière, Saint Lucia",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Misty_Soufriere.jpg",
  },
};
