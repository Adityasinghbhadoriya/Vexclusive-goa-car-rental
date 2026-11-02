import { CalendarRange, Car, Plane, UserCheck, type LucideIcon } from "lucide-react";

export type Service = {
  id: string;
  title: string;
  text: string;
  icon: LucideIcon;
};

export const services = [
  {
    id: "self-drive",
    title: "Self-drive rentals",
    text: "Take the wheel and explore Goa at your own pace, with a car that's ready when you are.",
    icon: Car,
  },
  {
    id: "chauffeur",
    title: "Chauffeur-driven",
    text: "Sit back while a professional local driver handles the roads, parking, and directions.",
    icon: UserCheck,
  },
  {
    id: "airport",
    title: "Airport transfers",
    text: "Meet-and-greet delivery at Mopa and Dabolim airports, timed to your flight.",
    icon: Plane,
  },
  {
    id: "long-term",
    title: "Weekly and monthly",
    text: "Preferred rates for longer stays, workations, and extended holidays.",
    icon: CalendarRange,
  },
] satisfies Service[];
