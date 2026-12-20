import { services } from "@/data/services";
import { IconTile } from "@/components/ui/icon-tile";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteImage } from "@/components/ui/site-image";

export function ServicesSection() {
  return (
    <Section id="services" labelledBy="services-heading" tone="ivory">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
        <Reveal>
          <SectionHeading
            id="services-heading"
            eyebrow="Our services"
            title="Rentals shaped around your trip"
            description="Drive yourself, travel with a chauffeur, or keep a car for the whole season. Every option comes with the same care."
          />
          <SiteImage
            src="/images/destinations/goa-coast.webp"
            alt="Quiet road lined with palm trees, with a scooter rider in the distance"
            icon="palm"
            className="mt-10 hidden aspect-[3/2] rounded-[28px] lg:block"
            sizes="(min-width: 1024px) 480px, 100vw"
          />
        </Reveal>
        <ul className="grid gap-5 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal
                as="li"
                key={service.id}
                delay={index * 0.05}
                className="flex flex-col rounded-[24px] border border-line bg-paper p-7 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-navy/20 hover:shadow-card-hover"
              >
                <IconTile>
                  <Icon strokeWidth={1.7} />
                </IconTile>
                <h3 className="mt-6 text-lg font-semibold text-ink">{service.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-muted">{service.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
