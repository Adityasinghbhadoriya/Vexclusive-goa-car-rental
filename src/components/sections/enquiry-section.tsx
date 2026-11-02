import { MessageCircle, Phone } from "lucide-react";
import { contact } from "@/config/contact";
import { getPhoneHref, getWhatsAppHref } from "@/lib/contact-links";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/section-heading";

export function EnquirySection() {
  const whatsapp = getWhatsAppHref(contact.whatsapp);
  const phone = getPhoneHref(contact.phone);

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] px-6 py-12 sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-sky/20 blur-3xl"
      />
      <div className="relative max-w-xl">
        <Eyebrow tone="dark">Book your car</Eyebrow>
        <h2
          id="enquire-heading"
          className="mt-4 text-[2rem] leading-[1.1] font-medium tracking-[-0.015em] text-paper sm:text-[2.5rem]"
        >
          Ready to explore Goa in style?
        </h2>
        <p className="mt-4 text-[15px] leading-7 text-night-soft sm:text-base">
          Share your dates on WhatsApp and get a confirmed quote within minutes.
        </p>
      </div>
      <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
        {whatsapp ? (
          <ButtonLink href={whatsapp} external variant="light">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Book on WhatsApp
          </ButtonLink>
        ) : null}
        {phone ? (
          <ButtonLink href={phone} variant="outline" ariaLabel={`Call ${contact.businessName}`}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call us
          </ButtonLink>
        ) : null}
      </div>
    </div>
  );
}
