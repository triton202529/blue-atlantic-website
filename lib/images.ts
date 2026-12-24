/**
 * Site photography: genuine photographs of Dominica. Sources, licenses and
 * modifications are recorded in docs/BA_WEB_03_PHOTOGRAPHY_REGISTER.md.
 * Required public attribution is published on the Legal information page.
 * A place shown in a photograph is not owned or occupied by Blue Atlantic.
 */

export interface SiteImage {
  src: string;
  alt: string;
  place: string;
  author: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
  /** CSS object-position. Keeps the subject in frame when the layout crops. */
  position?: string;
}

const ccBySa3 = {
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
};

const cc0 = {
  license: "CC0 1.0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
};

export const pointeBaptiste: SiteImage = {
  src: "/images/dominica/pointe-baptiste.webp",
  alt: "Sunset at Pointe Baptiste on Dominica's north coast: a palm above a cliff, surf breaking on the rocks, and the coastline beyond",
  place: "Pointe Baptiste, north coast of Dominica",
  author: "Postdlf",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Pointe_Baptiste,_Dominica_001.jpg",
  ...ccBySa3,
  position: "50% 48%",
};

export const calibishieCoast: SiteImage = {
  src: "/images/dominica/calibishie-coast.webp",
  alt: "Turquoise water, a rocky sea stack and the curving coast at Calibishie, seen from beneath palm fronds",
  place: "Calibishie, north coast of Dominica",
  author: "Hans Hillewaert",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Calibishie_(Dominica).jpg",
  ...ccBySa3,
  position: "48% 46%",
};

export const fortShirleyFromBay: SiteImage = {
  src: "/images/dominica/fort-shirley-from-bay.webp",
  alt: "Fort Shirley on its forested headland in the Cabrits, seen across the water of Prince Rupert Bay",
  place: "Fort Shirley and the Cabrits, Portsmouth, Dominica",
  author: "CareAhLine",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Fort_Shirley,_Dominica,_2026.jpg",
  ...cc0,
  position: "50% 78%",
};

export const princeRupertBay: SiteImage = {
  src: "/images/dominica/prince-rupert-bay-portsmouth.webp",
  alt: "A coconut palm leaning over the beach at Prince Rupert Bay, with Portsmouth and Dominica's mountains across the water",
  place: "Prince Rupert Bay, Portsmouth",
  author: "Hans Hillewaert",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Portsmouth_(Dominica).jpg",
  ...ccBySa3,
};

export const indianRiverPanorama: SiteImage = {
  src: "/images/dominica/indian-river-panorama.webp",
  alt: "The Indian River near Portsmouth, with palms reflected in calm water and forested hills beyond",
  place: "Indian River, Portsmouth",
  author: "Hans Hillewaert",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Indian_River.jpg",
  ...ccBySa3,
  position: "50% 55%",
};

export const indianRiver: SiteImage = {
  src: "/images/dominica/indian-river.webp",
  alt: "Still water on the Indian River beneath overhanging trees, roots and palms",
  place: "Indian River, Portsmouth",
  author: "Kay von der Küste",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Auf_dem_Indian_River.jpg",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  position: "50% 46%",
};

export const syndicateFalls: SiteImage = {
  src: "/images/dominica/syndicate-falls.webp",
  alt: "Syndicate Falls dropping through rainforest to a bed of boulders",
  place: "Syndicate Falls, northern Dominica",
  author: "CareAhLine",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Syndicate_Falls_Dominica_2026.jpg",
  ...cc0,
};

export const fortShirleyBuildings: SiteImage = {
  src: "/images/dominica/fort-shirley-buildings.webp",
  alt: "Restored stone buildings with orange roofs at Fort Shirley, above dense green hillside",
  place: "Fort Shirley, Portsmouth",
  author: "CareAhLine",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Fort_Shirley,_Dominica,_2026_(telephoto).jpg",
  ...cc0,
  position: "50% 40%",
};

export const hampsteadBeach: SiteImage = {
  src: "/images/dominica/hampstead-beach.webp",
  alt: "Pale sand, palms and a forested headland at Hampstead Beach on Dominica's north coast",
  place: "Hampstead Beach, north coast of Dominica",
  author: "Hans Hillewaert",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Hampstead_Beach_(Dominica).jpg",
  ...ccBySa3,
  position: "62% 48%",
};
