/**
 * Site photography: genuine photographs of Dominica. Sources, licenses and
 * modifications are recorded in docs/BA_WEB_02B_PHOTOGRAPHY_REGISTER.md.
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
}

const ccBySa3 = {
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
};

const cc0 = {
  license: "CC0 1.0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
};

export const fortShirleyFromBay: SiteImage = {
  src: "/images/dominica/fort-shirley-from-bay.webp",
  alt: "Fort Shirley on its forested headland in the Cabrits, seen across the water of Prince Rupert Bay",
  place: "Fort Shirley and the Cabrits, Portsmouth, Dominica",
  author: "CareAhLine",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Fort_Shirley,_Dominica,_2026.jpg",
  ...cc0,
};

export const princeRupertBay: SiteImage = {
  src: "/images/dominica/prince-rupert-bay-portsmouth.webp",
  alt: "A coconut palm leaning over the beach at Prince Rupert Bay, with Portsmouth and Dominica's mountains across the water",
  place: "Prince Rupert Bay, Portsmouth",
  author: "Hans Hillewaert",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Portsmouth_(Dominica).jpg",
  ...ccBySa3,
};

export const indianRiver: SiteImage = {
  src: "/images/dominica/indian-river.webp",
  alt: "Still water on the Indian River beneath overhanging trees, roots and palms",
  place: "Indian River, Portsmouth",
  author: "Kay von der Küste",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Auf_dem_Indian_River.jpg",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
};

export const syndicateFalls: SiteImage = {
  src: "/images/dominica/syndicate-falls.webp",
  alt: "Syndicate Falls dropping through rainforest to a bed of boulders",
  place: "Syndicate Falls, Dominica",
  author: "CareAhLine",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Syndicate_Falls_Dominica_2026.jpg",
  ...cc0,
};

export const fortShirleyBattery: SiteImage = {
  src: "/images/dominica/fort-shirley-battery.webp",
  alt: "A row of old cannon at Fort Shirley facing Prince Rupert Bay and the mountains beyond",
  place: "Fort Shirley, Portsmouth",
  author: "Leahtaylor 9",
  sourceUrl:
    "https://commons.wikimedia.org/wiki/File:Fort_Shirley,_Portsmouth,_Domininca.JPG",
  ...ccBySa3,
};

export const cabritsHeadland: SiteImage = {
  src: "/images/dominica/cabrits-headland.webp",
  alt: "The wooded hills of the Cabrits peninsula in evening sun, rising from calm water",
  place: "Cabrits National Park, Portsmouth",
  author: "David Broad",
  sourceUrl:
    "https://commons.wikimedia.org/wiki/File:Cabritts_National_Park,_Dominica_-_panoramio_(1).jpg",
  license: "CC BY 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
};

export const portsmouthBoats: SiteImage = {
  src: "/images/dominica/portsmouth-boats.webp",
  alt: "Small fishing boats moored along the shore at Portsmouth under a bright cloudy sky",
  place: "Portsmouth harbor",
  author: "Ed Schipul",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Boats_in_Portsmouth,_Dominica.jpg",
  license: "CC BY-SA 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
};
