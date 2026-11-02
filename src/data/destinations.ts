export type Destination = {
  slug: string;
  name: string;
  region: "North Goa" | "South Goa" | "Central Goa";
  text: string;
  imageSrc: string;
  /** Keeps the subject in frame when a wide photo is cropped into a tall card. */
  focus?: string;
  driveTime: string;
};

export const destinations = [
  {
    slug: "baga-beach",
    name: "Baga Beach",
    region: "North Goa",
    text: "Shacks, water sports, and Goa's liveliest nights.",
    imageSrc: "/images/destinations/baga-beach.webp",
    driveTime: "15 min from Anjuna",
  },
  {
    slug: "fort-aguada",
    name: "Fort Aguada",
    region: "North Goa",
    text: "A 17th-century fort and lighthouse above the Arabian Sea.",
    imageSrc: "/images/destinations/fort-aguada.webp",
    focus: "object-[68%_center]",
    driveTime: "25 min from Anjuna",
  },
  {
    slug: "chapora-fort",
    name: "Chapora Fort",
    region: "North Goa",
    text: "Sweeping sunset views over Vagator and the river mouth.",
    imageSrc: "/images/destinations/chapora-fort.webp",
    driveTime: "10 min from Anjuna",
  },
  {
    slug: "fontainhas",
    name: "Fontainhas",
    region: "Central Goa",
    text: "Panaji's Latin quarter of colourful Portuguese homes.",
    imageSrc: "/images/destinations/fontainhas.webp",
    driveTime: "30 min from Anjuna",
  },
  {
    slug: "dudhsagar-falls",
    name: "Dudhsagar Falls",
    region: "South Goa",
    text: "A four-tiered waterfall deep in the Western Ghats.",
    imageSrc: "/images/destinations/dudhsagar-falls.webp",
    focus: "object-[58%_center]",
    driveTime: "2 hr from Panaji",
  },
  {
    slug: "palolem-beach",
    name: "Palolem Beach",
    region: "South Goa",
    text: "A calm crescent bay lined with palms and quiet cafés.",
    imageSrc: "/images/destinations/palolem-beach.webp",
    driveTime: "1 hr 15 min from Margao",
  },
] satisfies Destination[];
