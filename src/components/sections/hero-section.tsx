import { ArrowRight, MapPin, MessageCircle, Star } from "lucide-react";
import { contact } from "@/config/contact";
import { formatRupees, vehicles } from "@/data/vehicles";
import { getWhatsAppHref } from "@/lib/contact-links";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SiteImage } from "@/components/ui/site-image";

const lowestRate = Math.min(...vehicles.map((vehicle) => vehicle.ratePerDay));

export function HeroSection() {
  const whatsapp = getWhatsAppHref(contact.whatsapp);

  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-sky/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-48 h-[420px] w-[420px] rounded-full bg-sun/15 blur-3xl"
      />
      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <Reveal>
            <Eyebrow>Premium car rental in Goa</Eyebrow>
            <h1 className="mt-6 text-[2.6rem] leading-[1.04] font-medium tracking-[-0.02em] text-ink sm:text-[3.5rem] xl:text-[4rem]">
              Your Goa journey,
              <span className="block">
                <span className="text-gradient-blue italic">your way.</span>
              </span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-muted sm:text-[17px] sm:leading-8">
              Hand-picked convertibles, luxury saloons, and SUVs, delivered
              spotless to your villa, hotel, or arrival gate.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/fleet" className="w-full sm:w-auto">
                Explore the fleet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              {whatsapp ? (
                <ButtonLink href={whatsapp} variant="secondary" external className="w-full sm:w-auto">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book on WhatsApp
                </ButtonLink>
              ) : null}
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-8">
              <div>
                <dt className="text-xs text-muted">Guest rating</dt>
                <dd className="mt-1.5 flex items-center gap-1.5 text-xl font-semibold text-ink">
                  4.9
                  <Star className="h-4 w-4 fill-sun text-sun" aria-hidden="true" />
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Happy guests</dt>
                <dd className="mt-1.5 text-xl font-semibold text-ink">1,500+</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Support</dt>
                <dd className="mt-1.5 text-xl font-semibold text-ink">24/7</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.08} className="relative">
            <SiteImage
              src="/images/hero/goa-hero.webp"
              alt="A car on a coastal road above a palm-lined beach at sunset"
              className="aspect-[4/3] rounded-[32px] shadow-float lg:aspect-[5/4]"
              sizes="(min-width: 1024px) 640px, 100vw"
              priority
              label="Hero photograph to follow"
            />
            <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-paper px-4 py-3.5 shadow-float sm:left-8 sm:px-5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sun-soft text-deep-navy">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">Free doorstep delivery</p>
                <p className="text-xs text-muted">Anjuna · Assagao · Vagator</p>
              </div>
            </div>
            <div className="absolute top-5 right-5 rounded-2xl bg-night/85 px-4 py-3 text-paper backdrop-blur sm:top-6 sm:right-6">
              <p className="text-[11px] tracking-[0.14em] text-night-soft uppercase">From</p>
              <p className="mt-0.5 text-lg font-semibold">
                {formatRupees(lowestRate)}
                <span className="text-sm font-normal text-night-soft"> / day</span>
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
