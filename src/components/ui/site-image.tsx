"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { Car, TreePalm } from "lucide-react";
import { cn } from "@/lib/cn";

const icons = {
  car: Car,
  palm: TreePalm,
} as const;

type SiteImageProps = {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  icon?: keyof typeof icons;
  label?: string;
  fit?: "cover" | "contain";
  surface?: boolean;
  imageClassName?: string;
  /** Replaces the default icon placeholder while the image is loading or missing. */
  fallback?: ReactNode;
};

export function SiteImage({
  src,
  alt,
  className,
  sizes = "100vw",
  priority = false,
  icon = "car",
  label = "Photograph to follow",
  fit = "cover",
  surface = true,
  imageClassName,
  fallback,
}: SiteImageProps) {
  const [status, setStatus] = useState<"loading" | "ready" | "missing">(
    src ? "loading" : "missing",
  );
  const Icon = icons[icon];

  return (
    <div className={cn("relative overflow-hidden", surface && "bg-surface", className)}>
      {status === "ready" ? null : fallback ? (
        <div className="absolute inset-0" role="img" aria-label={alt}>
          {fallback}
        </div>
      ) : (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center text-muted"
          role="img"
          aria-label={alt}
        >
          <Icon className="h-8 w-8" strokeWidth={1.25} aria-hidden="true" />
          <span className="text-xs tracking-[0.14em] uppercase">{label}</span>
        </div>
      )}
      {src && status !== "missing" ? (
        <Image
          src={src}
          alt={status === "ready" ? alt : ""}
          fill
          sizes={sizes}
          priority={priority}
          aria-hidden={status !== "ready"}
          className={cn(
            fit === "cover" ? "object-cover" : "object-contain",
            imageClassName,
            status === "ready" ? "media-zoom opacity-100" : "pointer-events-none opacity-0",
          )}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("missing")}
        />
      ) : null}
    </div>
  );
}
