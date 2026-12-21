/**
 * Centralised photograph configuration.
 * All eight photographs are Ashiq's own, hosted on ImageBB.
 * Change a URL here and it updates across the whole site.
 */

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  /** Where the photograph is used across the site. */
  credit: string;
};

export const PHOTOGRAPHS = {
  /** 1 — snowboarder carving into the sun above a pine line. */
  ridingIntoSun: {
    src: "https://i.ibb.co/0pM1ZMbH/Whats-App-Image-2026-12-03-at-1-08-04-PM-1.jpg",
    alt: "Ashiq snowboarding down a snow-covered slope as the sun bursts above a line of pine trees in Gulmarg",
    caption: "Riding into the morning sun",
    credit: "Photograph by Ashiq",
  },
  /** 2 — Ashiq with his snowboard beside a red car in a snowy village. */
  villageWithBoard: {
    src: "https://i.ibb.co/s9Dnq7Y5/Whats-App-Image-2026-12-03-at-1-08-04-PM-2.jpg",
    alt: "Ashiq standing with his snowboard beside a red car on a snow-covered village road in Gulmarg",
    caption: "Board packed, village road",
    credit: "Photograph by Ashiq",
  },
  /** 3 — snowboarder throwing up a spray of powder on the run. */
  powderSpray: {
    src: "https://i.ibb.co/HDCdYcqh/Whats-App-Image-2026-12-03-at-1-08-04-PM.jpg",
    alt: "A snowboarder carving through fresh snow and throwing up a spray of powder on a Gulmarg slope",
    caption: "Fresh powder on the run",
    credit: "Photograph by Ashiq",
  },
  /** 4 — Ashiq posing with his snowboard by the red car. */
  boardAtRedCar: {
    src: "https://i.ibb.co/F4bbrPGv/Whats-App-Image-2026-12-03-at-1-08-05-PM-1.jpg",
    alt: "Ashiq in winter gear posing with his snowboard next to a red car in a snowbound Kashmiri village",
    caption: "Snowboard and the red car",
    credit: "Photograph by Ashiq",
  },
  /** 5 — snowboard, red car and village houses at dusk. */
  villageDusk: {
    src: "https://i.ibb.co/MkWccxTj/Whats-App-Image-2026-12-03-at-1-08-05-PM-2.jpg",
    alt: "A snowboard leaning against a red car in a Kashmiri village under a dusk sky with snow-covered houses behind",
    caption: "Dusk settles over the village",
    credit: "Photograph by Ashiq",
  },
  /** 6 — walking up the ridge carrying the snowboard. */
  walkingWithBoard: {
    src: "https://i.ibb.co/sddNBLTy/Whats-App-Image-2026-12-03-at-1-08-05-PM.jpg",
    alt: "A snowboarder walking up a steep snow ridge carrying a snowboard, with skiers on the skyline above",
    caption: "Walking up for another run",
    credit: "Photograph by Ashiq",
  },
  /** 7 — mountain photography: lone pine, snowfield, figure in red. */
  lonePine: {
    src: "https://i.ibb.co/xSkHHzYF/Whats-App-Image-2026-12-03-at-1-08-06-PM-1.jpg",
    alt: "Mountain photograph of a person in a red jacket standing on a wide snowfield below a lone pine tree, with snowy peaks behind",
    caption: "Lone pine above the snowfield",
    credit: "Photograph by Ashiq",
  },
  /** 8 — figure in red before a snow-laden pine forest. */
  snowForest: {
    src: "https://i.ibb.co/hRZf8Zrc/Whats-App-Image-2026-12-03-at-1-08-06-PM.jpg",
    alt: "A person in a red jacket with a bright backpack standing before a dense forest of snow-laden pine trees in Gulmarg",
    caption: "Snow-laden pines above the meadow",
    credit: "Photograph by Ashiq",
  },
} as const satisfies Record<string, Photo>;

export type PhotoId = keyof typeof PHOTOGRAPHS;

export const photo = (id: PhotoId): Photo => PHOTOGRAPHS[id];

/**
 * Supporting winter plates for destinations where Ashiq has no photograph
 * of his own on file. Clearly flagged in the destinations note.
 */
export const PLATES = {
  gondolaRidge: {
    src: "/images/gondola-ridge.jpg",
    alt: "Snow-laden pine forest climbing a steep ridge in Gulmarg under a pale winter sky",
    caption: "Forested ridge above Gulmarg",
    credit: "Illustrative winter scene",
  },
  drungWaterfall: {
    src: "/images/drung-waterfall.jpg",
    alt: "A frozen waterfall cascading over dark rock between snow-covered pine trees in winter",
    caption: "Frozen cascade in the pines",
    credit: "Illustrative winter scene",
  },
  tangmargRoad: {
    src: "/images/tangmarg-road.jpg",
    alt: "A snow-covered road running between snow-laden houses and trees at winter dusk in Tangmarg",
    caption: "The snowbound road at dusk",
    credit: "Illustrative winter scene",
  },
} as const satisfies Record<string, Photo>;

export type PlateId = keyof typeof PLATES;
