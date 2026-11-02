import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function IconTile({
  children,
  size = "md",
  className,
}: {
  children: ReactNode;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-2xl bg-sun-soft text-deep-navy",
        size === "md" ? "h-12 w-12 [&_svg]:h-5 [&_svg]:w-5" : "h-16 w-16 [&_svg]:h-7 [&_svg]:w-7",
        className,
      )}
    >
      {children}
    </span>
  );
}
