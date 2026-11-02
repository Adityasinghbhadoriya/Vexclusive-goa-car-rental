import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

const tones = {
  ivory: "bg-ivory",
  paper: "bg-paper",
  surface: "bg-surface",
  mint: "bg-mint",
} as const;

export type SectionTone = keyof typeof tones;

export function Section({
  id,
  labelledBy,
  tone = "ivory",
  className,
  children,
}: {
  id?: string;
  labelledBy?: string;
  tone?: SectionTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      tabIndex={id ? -1 : undefined}
      className={cn(
        "scroll-target py-20 sm:py-24 lg:py-28",
        tones[tone],
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
