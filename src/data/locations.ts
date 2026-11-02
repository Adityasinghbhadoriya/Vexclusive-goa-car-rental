export type DeliveryLocation = {
  name: string;
  /** Pickup and delivery at no extra charge. Confirmed by the client. */
  complimentary?: boolean;
};

export type LocationGroup = {
  id: string;
  title: string;
  locations: DeliveryLocation[];
};

/**
 * Delivery points ("Popular route cabs" adapted for a rental business).
 * Anjuna, Assagao, and Vagator are confirmed. The remaining names are
 * placeholders until the client confirms the full delivery area.
 */
export const locationGroups = [
  {
    id: "north",
    title: "North Goa",
    locations: [
      { name: "Anjuna", complimentary: true },
      { name: "Assagao", complimentary: true },
      { name: "Vagator", complimentary: true },
      { name: "Calangute" },
      { name: "Baga" },
      { name: "Candolim" },
      { name: "Morjim" },
      { name: "Panaji" },
    ],
  },
  {
    id: "south",
    title: "South Goa",
    locations: [
      { name: "Colva" },
      { name: "Benaulim" },
      { name: "Palolem" },
      { name: "Agonda" },
      { name: "Majorda" },
      { name: "Margao" },
    ],
  },
  {
    id: "airports",
    title: "Airports and stays",
    locations: [
      { name: "Mopa Airport (GOX)" },
      { name: "Dabolim Airport (GOI)" },
      { name: "Your hotel or resort" },
      { name: "Your villa or homestay" },
    ],
  },
] satisfies LocationGroup[];
