import { Clock, MapPin, TreePalm } from "lucide-react";
import { destinations } from "@/data/destinations";
import { Carousel } from "@/components/ui/carousel";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteImage } from "@/components/ui/site-image";

const fallbackTones = [
  "from-[#0e7c7b] to-[#2bbbb0]",
  "from-[#0c2a28] to-[#0e7c7b]",
  "from-[#187544] to-[#5c7a5e]",
  "from-[#b4532a] to-[#f5a524]",
  "from-[#0b5e5d] to-[#187544]",
  "from-[#2bbbb0] to-[#0b5e5d]",
];

export function DestinationsSection() {
  return (
    <Section id="destinations" labelledBy="destinations-heading" tone="ivory">
      <Reveal>
        <SectionHeading
          id="destinations-heading"
          eyebrow="Explore Goa"
          title="Popular destinations"
          description="A few of our guests' favourite drives, from golden beaches to hidden forts and waterfalls."
        />
      </Reveal>
      <div className="mt-12">
        <Carousel label="Popular destinations in Goa">
          {destinations.map((destination, index) => (
            <article
              key={destination.slug}
              className="group relative isolate h-[420px] overflow-hidden rounded-[28px] sm:h-[460px]"
            >
              <div className="absolute inset-0 -z-10">
                <SiteImage
                  src={destination.imageSrc}
                  alt={destination.imageAlt}
                  className="h-full w-full"
                  surface={false}
                  sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 85vw"
                  imageClassName={destination.focus}
                  fallback={
                    <div
                      className={`flex h-full w-full items-start justify-end bg-gradient-to-br p-8 ${fallbackTones[index % fallbackTones.length]}`}
                    >
                      <TreePalm className="h-24 w-24 text-white/15" strokeWidth={1} aria-hidden="true" />
                    </div>
                  }
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-t from-night/90 via-night/30 to-transparent"
              />
              <div className="flex h-full flex-col justify-between p-6 text-paper sm:p-7">
                <p className="inline-flex items-center gap-1.5 self-start rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium backdrop-blur">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {destination.region}
                </p>
                <div>
                  <h3 className="font-heading text-[1.75rem] leading-tight font-medium">
                    {destination.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-paper/80">{destination.text}</p>
                  <p className="mt-5 inline-flex items-center gap-2 border-t border-white/20 pt-4 text-xs font-medium text-sun">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {destination.driveTime}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </Section>
  );
}
