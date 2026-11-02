import { CarFront, Gift, MessageCircle } from "lucide-react";
import { contact } from "@/config/contact";
import { locationGroups } from "@/data/locations";
import { getWhatsAppHref } from "@/lib/contact-links";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const deliveryMessage =
  "Hi V Exclusive Goa, I'd like a car delivered. Could you confirm delivery to my location?";

export function DeliverySection() {
  const whatsapp = getWhatsAppHref(contact.whatsapp, deliveryMessage);

  return (
    <Section id="delivery" labelledBy="delivery-heading" tone="paper">
      <Reveal>
        <SectionHeading
          id="delivery-heading"
          eyebrow="Delivery across Goa"
          title="We bring the car to you"
          description="From the arrival gate to your villa door. Tell us where you're staying and your car will be waiting."
        />
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {locationGroups.map((group, index) => (
          <Reveal
            key={group.id}
            delay={index * 0.06}
            className="rounded-[24px] border border-line bg-ivory p-6"
          >
            <h3 className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
              {group.title}
            </h3>
            <ul className="mt-4">
              {group.locations.map((location) => (
                <li
                  key={location.name}
                  className="flex items-center gap-3 border-b border-line/70 py-3 text-[15px] text-ink last:border-b-0"
                >
                  <CarFront className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.8} aria-hidden="true" />
                  <span className="min-w-0 flex-1">{location.name}</span>
                  {location.complimentary ? (
                    <span className="rounded-full bg-sun px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] text-night uppercase">
                      Free
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}

        <Reveal
          delay={0.18}
          className="flex flex-col rounded-[24px] bg-night p-7 text-paper"
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sun text-night">
            <Gift className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="mt-6 text-xl font-semibold">Complimentary delivery</h3>
          <p className="mt-3 text-sm leading-6 text-night-soft">
            Free pickup and drop-off anywhere in Anjuna, Assagao, and Vagator.
            Staying elsewhere? We deliver across Goa.
          </p>
          {whatsapp ? (
            <div className="mt-auto pt-8">
              <ButtonLink href={whatsapp} external variant="light" className="w-full">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Check my location
              </ButtonLink>
            </div>
          ) : null}
        </Reveal>
      </div>
    </Section>
  );
}
