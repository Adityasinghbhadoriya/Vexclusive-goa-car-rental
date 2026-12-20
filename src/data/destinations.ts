export type Destination = {
  slug: string;
  name: string;
  region: "North Goa" | "South Goa" | "Central Goa";
  text: string;
  imageSrc: string;
  /** Describes what the photo shows. Written from the image itself. */
  imageAlt: string;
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
    imageAlt: "Baga Beach at sunset, with a striped umbrella on the sand and people at the water's edge",
    driveTime: "15 min from Anjuna",
  },
  {
    slug: "fort-aguada",
    name: "Fort Aguada",
    region: "North Goa",
    text: "A 17th-century fort and lighthouse above the Arabian Sea.",
    imageSrc: "/images/destinations/fort-aguada.webp",
    imageAlt: "Fort Aguada's stone ramparts and white lighthouse under a blue sky",
    focus: "object-[68%_center]",
    driveTime: "25 min from Anjuna",
  },
  {
    slug: "chapora-fort",
    name: "Chapora Fort",
    region: "North Goa",
    text: "Sweeping sunset views over Vagator and the river mouth.",
    imageSrc: "/images/destinations/chapora-fort.webp",
    imageAlt: "Weathered stone watchtower at Chapora Fort overlooking a palm-fringed beach and the sea",
    driveTime: "10 min from Anjuna",
  },
  {
    slug: "fontainhas",
    name: "Fontainhas",
    region: "Central Goa",
    text: "Panaji's Latin quarter of colourful Portuguese homes.",
    imageSrc: "/images/destinations/fontainhas.webp",
    imageAlt: "Narrow street in Fontainhas lined with colourful yellow, pink and red houses",
    driveTime: "30 min from Anjuna",
  },
  {
    slug: "dudhsagar-falls",
    name: "Dudhsagar Falls",
    region: "South Goa",
    text: "A four-tiered waterfall deep in the Western Ghats.",
    imageSrc: "/images/destinations/dudhsagar-falls.webp",
    imageAlt: "Dudhsagar Falls cascading down a mist-covered, forested hillside",
    focus: "object-[58%_center]",
    driveTime: "2 hr from Panaji",
  },
  {
    slug: "palolem-beach",
    name: "Palolem Beach",
    region: "South Goa",
    text: "A calm crescent bay lined with palms and quiet cafés.",
    imageSrc: "/images/destinations/palolem-beach.webp",
    imageAlt: "Blue bay seen from red rocks near Palolem, with palm trees and a headland in the distance",
    driveTime: "1 hr 15 min from Margao",
  },
] satisfies Destination[];
