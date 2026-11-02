import { CarFront, KeyRound, MessageCircle, type LucideIcon } from "lucide-react";

export type ProcessStep = {
  title: string;
  text: string;
  icon: LucideIcon;
};

/** "How it works" steps. */
export const processSteps = [
  {
    title: "Choose your car",
    text: "Browse the fleet and pick the car that suits your trip, your group, and your style.",
    icon: CarFront,
  },
  {
    title: "Book on WhatsApp",
    text: "Share your dates and delivery point. We confirm availability and the final quote within minutes.",
    icon: MessageCircle,
  },
  {
    title: "Pick up the keys",
    text: "Your car arrives clean and fuelled at your door. Sign, take the keys, and enjoy Goa.",
    icon: KeyRound,
  },
] satisfies ProcessStep[];
