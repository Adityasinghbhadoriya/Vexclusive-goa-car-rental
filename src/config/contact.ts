/**
 * Contact details.
 * Phone and WhatsApp currently use a temporary testing number.
 * Replace both with the business owner's confirmed number before launch.
 */
export const contact = {
  businessName: "V Exclusive Goa",
  location: "Goa, India",
  phone: "+919691035055",
  email: null,
  whatsapp: "+919691035055",
} as const;

export type ContactDetails = typeof contact;
