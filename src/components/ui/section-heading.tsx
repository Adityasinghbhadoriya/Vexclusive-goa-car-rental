import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase",
        tone === "light" ? "text-accent" : "text-sky",
        className,
      )}
    >
      <span className="h-[3px] w-7 rounded-full bg-sun" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  action,
  as: Heading = "h2",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: ReactNode;
  as?: "h1" | "h2";
}) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        centered ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto flex flex-col items-center")}>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <Heading
          id={id}
          className={cn(
            "mt-4 text-[2rem] leading-[1.1] font-medium tracking-[-0.015em] sm:text-[2.5rem] lg:text-[2.75rem]",
            tone === "light" ? "text-ink" : "text-paper",
          )}
        >
          {title}
        </Heading>
        {description ? (
          <p
            className={cn(
              "mt-4 max-w-xl text-[15px] leading-7 sm:text-base sm:leading-7",
              tone === "light" ? "text-muted" : "text-night-soft",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0 empty:hidden">{action}</div> : null}
    </div>
  );
}
