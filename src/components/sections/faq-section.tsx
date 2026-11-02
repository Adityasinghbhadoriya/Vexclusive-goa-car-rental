import { MessageCircle } from "lucide-react";
import { contact } from "@/config/contact";
import { getWhatsAppHref } from "@/lib/contact-links";
import { ButtonLink } from "@/components/ui/button-link";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function FaqSection() {
  const whatsapp = getWhatsAppHref(
    contact.whatsapp,
    "Hi V Exclusive Goa, I have a question about renting a car.",
  );

  return (
    <Section id="faq" labelledBy="faq-heading" tone="paper">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <Reveal>
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Everything you need to know before you book. Can't find your answer? Our team replies within minutes."
          />
          {whatsapp ? (
            <ButtonLink href={whatsapp} external variant="secondary" className="mt-8">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask us on WhatsApp
            </ButtonLink>
          ) : null}
        </Reveal>
        <Reveal delay={0.06}>
          <FaqAccordion />
        </Reveal>
      </div>
    </Section>
  );
}
