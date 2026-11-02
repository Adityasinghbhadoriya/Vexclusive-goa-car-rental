import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

const variants = {
  primary: "btn-primary",
  secondary:
    "border border-line bg-white text-deep-navy transition-colors hover:border-navy/30 hover:bg-ice",
  light: "footer-cta bg-paper text-night hover:bg-white",
  outline: "footer-cta border border-white/25 text-paper hover:bg-white/10",
} as const;

const sizes = {
  md: "h-12 px-6 text-sm",
  sm: "h-10 px-4 text-sm",
} as const;

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external = false,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold",
    variants[variant],
    sizes[size],
    className,
  );

  if (href.startsWith("/") && !external) {
    return (
      <Link href={href} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
