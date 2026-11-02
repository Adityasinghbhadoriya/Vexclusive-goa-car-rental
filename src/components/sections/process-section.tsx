import { processSteps } from "@/data/process";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProcessSection() {
  return (
    <Section id="how-it-works" labelledBy="process-heading" tone="surface">
      <Reveal>
        <SectionHeading
          id="process-heading"
          eyebrow="How it works"
          title="On the road in three simple steps"
          description="No forms, no counters, no waiting. Booking a car with us takes a few minutes on WhatsApp."
          align="center"
        />
      </Reveal>
      <ol className="mt-20 grid list-none gap-14 p-0 md:grid-cols-3 md:gap-6 lg:gap-8">
        {processSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <Reveal
              as="li"
              key={step.title}
              delay={index * 0.06}
              className="relative flex flex-col items-center rounded-[28px] bg-paper px-7 pt-16 pb-10 text-center shadow-card"
            >
              <span
                aria-hidden="true"
                className="absolute -top-9 left-1/2 flex h-[72px] w-[72px] -translate-x-1/2 items-center justify-center rounded-full bg-night text-sun ring-8 ring-surface"
              >
                <Icon className="h-7 w-7" strokeWidth={1.6} />
              </span>
              <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                Step {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-ink">{step.title}</h3>
              <span aria-hidden="true" className="mt-4 h-[3px] w-10 rounded-full bg-sun" />
              <p className="mt-4 max-w-xs text-[15px] leading-7 text-muted">{step.text}</p>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
