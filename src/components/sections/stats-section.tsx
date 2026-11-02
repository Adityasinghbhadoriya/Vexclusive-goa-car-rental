import { stats } from "@/data/highlights";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function StatsSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="scroll-target relative overflow-hidden bg-night py-20 text-paper sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-sky/20 blur-3xl"
      />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            id="about-heading"
            eyebrow="Why choose us"
            title="Why choose V Exclusive"
            description="A Goa-based team that treats every booking personally, from the first message to the moment you hand back the keys."
            tone="dark"
          />
        </Reveal>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Reveal as="li" key={stat.label} delay={index * 0.05} className="bg-night px-7 py-9 sm:px-8 sm:py-10">
                <Icon className="h-6 w-6 text-sun" strokeWidth={1.6} aria-hidden="true" />
                <p className="mt-6 font-heading text-[2.75rem] leading-none font-medium tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm font-semibold tracking-wide text-paper">{stat.label}</p>
                <p className="mt-2 text-sm leading-6 text-night-soft">{stat.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
