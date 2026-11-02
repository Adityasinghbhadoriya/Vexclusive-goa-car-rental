import { highlights } from "@/data/highlights";
import { cn } from "@/lib/cn";
import { IconTile } from "@/components/ui/icon-tile";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function HighlightsSection() {
  return (
    <Section id="why-us" labelledBy="highlights-heading" tone="paper">
      <Reveal>
        <SectionHeading
          id="highlights-heading"
          eyebrow="The V Exclusive standard"
          title="What makes V Exclusive unique"
          description="Small details make a big difference on holiday. These are the promises we keep on every rental."
          align="center"
        />
      </Reveal>
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {highlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal
              as="li"
              key={item.title}
              delay={index * 0.05}
              className={cn(
                "flex h-full flex-col items-center rounded-[24px] border border-line bg-ivory px-6 py-8 text-center transition-[border-color,box-shadow] duration-200 hover:border-navy/20 hover:shadow-card-hover",
                index === highlights.length - 1 && "sm:col-span-2 lg:col-span-1",
              )}
            >
              <IconTile size="lg">
                <Icon strokeWidth={1.6} />
              </IconTile>
              <h3 className="mt-6 text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-muted">{item.text}</p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
