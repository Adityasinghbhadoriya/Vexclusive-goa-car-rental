export function generalFleetEnquiryMessage() {
  return "Hi, I'm interested in renting a car in Goa. Could you please share your available cars and their rental prices?";
}

export function categoryFleetEnquiryMessage(category: string) {
  return `Hi, I'm interested in renting a car in Goa. Could you please share your available ${category.trim()} cars and their rental prices?`;
}

export function getWhatsAppHref(
  value: string | null,
  message: string = generalFleetEnquiryMessage(),
): string | null {
  if (!value) {
    return null;
  }

  const digits = value.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return null;
  }

  const href = `https://wa.me/${digits}`;
  const text = message.trim();
  if (!text) {
    return href;
  }

  return `${href}?text=${encodeURIComponent(text)}`;
}

export function getPhoneHref(value: string | null): string | null {
  if (!value) {
    return null;
  }

  const trimmed = value.trim();
  if (!/^\+?[0-9][0-9\s()-]{7,18}$/.test(trimmed)) {
    return null;
  }

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return null;
  }

  return `tel:${trimmed.replace(/[^\d+]/g, "")}`;
}

export function getEmailHref(value: string | null): string | null {
  if (!value) {
    return null;
  }

  const trimmed = value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return null;
  }

  return `mailto:${trimmed}`;
}
