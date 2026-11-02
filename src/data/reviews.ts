/**
 * Placeholder reviews for the template. Replace with genuine, attributable
 * reviews before launch; see docs/DESIGN_CHANGELOG.md.
 */
export type Review = {
  id: string;
  name: string;
  detail: string;
  rating: number;
  text: string;
};

export const customerReviews = [
  {
    id: "c1",
    name: "Ananya Mehta",
    detail: "Mumbai · Mercedes Coupe Convertible",
    rating: 5,
    text: "The car was waiting at Mopa when we landed, spotless and fuelled. Driving the coast road with the roof down was the highlight of our trip.",
  },
  {
    id: "c2",
    name: "Rohan Kapoor",
    detail: "Delhi · Range Rover Defender",
    rating: 5,
    text: "Booked on WhatsApp in ten minutes. The quote was exactly what we paid, with no extra charges at return. Genuinely hassle-free.",
  },
  {
    id: "c3",
    name: "Sarah Williams",
    detail: "London · MINI Cooper Convertible",
    rating: 5,
    text: "Perfect for the narrow lanes around Assagao. The team checked in on us twice during the week without being intrusive.",
  },
  {
    id: "c4",
    name: "Karthik Rao",
    detail: "Bengaluru · Audi A3 Convertible",
    rating: 4,
    text: "Lovely car and smooth delivery to our villa in Vagator. Pickup at the end was quick and the deposit came back the same day.",
  },
  {
    id: "c5",
    name: "Priya Nair",
    detail: "Pune · Kia Carens",
    rating: 5,
    text: "We were a group of six and the Carens was ideal. Clean, comfortable, and the team was always one message away.",
  },
] satisfies Review[];

export const driverReviews = [
  {
    id: "d1",
    name: "Vikram Desai",
    detail: "Chauffeur · Rajesh",
    rating: 5,
    text: "Rajesh knew every shortcut and every good fish thali in South Goa. Courteous, punctual, and a careful driver.",
  },
  {
    id: "d2",
    name: "Emily Carter",
    detail: "Chauffeur · Anthony",
    rating: 5,
    text: "Anthony picked us up at 4 am for an early flight without a single complaint. He made us feel completely safe.",
  },
  {
    id: "d3",
    name: "Neha Sharma",
    detail: "Chauffeur · Sameer",
    rating: 5,
    text: "Our wedding guests were shuttled between venues all weekend. Sameer was patient, well dressed, and always on time.",
  },
  {
    id: "d4",
    name: "Arjun Malhotra",
    detail: "Chauffeur · Francis",
    rating: 4,
    text: "Francis took us to Dudhsagar and back. He suggested the best time to leave and the drive was relaxed and scenic.",
  },
] satisfies Review[];
