/**
 * Placeholder answers written for the template. Only the delivery answer
 * reflects confirmed business details; confirm the rest before launch.
 */
export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems = [
  {
    id: "documents",
    question: "Which documents do I need to rent a car?",
    answer:
      "A valid driving licence and a government photo ID such as an Aadhaar card or passport. International guests need a passport and an International Driving Permit alongside their home licence.",
  },
  {
    id: "age",
    question: "What is the minimum age to rent?",
    answer:
      "Drivers must be at least 21 years old and have held a full licence for one year. For luxury and convertible cars, the minimum age is 25.",
  },
  {
    id: "deposit",
    question: "Is there a security deposit?",
    answer:
      "Yes. A refundable deposit is collected at handover and returned within 24 hours of the car coming back in the same condition. The amount depends on the car you choose.",
  },
  {
    id: "fuel",
    question: "What is the fuel policy?",
    answer:
      "We follow a same-to-same policy. The car is handed over with a set fuel level and should be returned with the same level.",
  },
  {
    id: "delivery",
    question: "Where can you deliver the car?",
    answer:
      "We deliver to Mopa and Dabolim airports, hotels, resorts, villas, and most locations across Goa. Pickup and delivery are complimentary in Anjuna, Assagao, and Vagator.",
  },
  {
    id: "chauffeur",
    question: "Can I book a car with a driver?",
    answer:
      "Yes. Any car can be booked with an experienced local chauffeur for a few hours, a full day, or your entire stay.",
  },
  {
    id: "kilometres",
    question: "Is there a kilometre limit?",
    answer:
      "Daily rentals include a generous kilometre allowance that covers most trips around Goa. Your quote shows the exact allowance for your car.",
  },
  {
    id: "cancellation",
    question: "Can I change or cancel my booking?",
    answer:
      "Dates can be changed free of charge, subject to availability. Cancellations made 48 hours or more before pickup receive a full refund of any advance paid.",
  },
] satisfies FaqItem[];
