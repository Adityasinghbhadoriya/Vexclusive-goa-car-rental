import {
  BadgeCheck,
  Headset,
  MapPin,
  MapPinned,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Highlight = {
  title: string;
  text: string;
  icon: LucideIcon;
};

/** "What makes V Exclusive unique" tiles. */
export const highlights = [
  {
    title: "Sanitised cars",
    text: "Every car is deep-cleaned and sanitised before it reaches you.",
    icon: Sparkles,
  },
  {
    title: "Transparent billing",
    text: "One clear daily rate. No hidden charges, no surprises at return.",
    icon: ReceiptText,
  },
  {
    title: "Doorstep delivery",
    text: "Your car arrives at the airport, your hotel, or your villa.",
    icon: MapPinned,
  },
  {
    title: "Verified chauffeurs",
    text: "Experienced, background-checked drivers who know every road in Goa.",
    icon: BadgeCheck,
  },
  {
    title: "Fully insured fleet",
    text: "Comprehensive insurance and regular servicing on every vehicle.",
    icon: ShieldCheck,
  },
] satisfies Highlight[];

export type Stat = {
  value: string;
  label: string;
  text: string;
  icon: LucideIcon;
};

/** "Why choose V Exclusive" stats. Placeholder figures; confirm before launch. */
export const stats = [
  {
    value: "1,500+",
    label: "Happy guests",
    text: "Travellers who explored Goa in one of our cars.",
    icon: Users,
  },
  {
    value: "4.9/5",
    label: "Average rating",
    text: "Consistently rated for service, cars, and punctuality.",
    icon: Star,
  },
  {
    value: "30+",
    label: "Delivery points",
    text: "Airports, hotels, and villas across North and South Goa.",
    icon: MapPin,
  },
  {
    value: "24/7",
    label: "Guest support",
    text: "A real person on WhatsApp or call whenever you need us.",
    icon: Headset,
  },
] satisfies Stat[];
