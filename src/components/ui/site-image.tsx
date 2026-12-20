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
  /** Forwarded to the <img>. Leave unset to keep next/image's lazy default. */
  loading?: "eager" | "lazy";
  /** Forwarded to the <img>. Use "high" for the page's main above-the-fold image. */
  fetchPriority?: "high" | "low" | "auto";
  /**
   * Shows the photo at full opacity from the first server-rendered paint,
   * instead of waiting for hydration and the load event. Use only for the
   * main above-the-fold image. Error handling and the fallback still apply.
   */
  instant?: boolean;
  icon?: keyof typeof icons;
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
  loading,
  fetchPriority,
  instant = false,
  icon = "car",
  fit = "cover",
  surface = true,
  imageClassName,
  fallback,
}: SiteImageProps) {
  const [status, setStatus] = useState<"loading" | "ready" | "missing">(
    src ? "loading" : "missing",
  );
  const Icon = icons[icon];

  // The <img> always carries its real alt text, so it is present in the server
  // HTML. The backdrop below is purely visual. It is hidden from assistive
  // technology while the photo exists, and only described if the photo fails.
  const photoAvailable = Boolean(src) && status !== "missing";
  const backdropProps = photoAvailable
    ? ({ "aria-hidden": true } as const)
    : ({ role: "img", "aria-label": alt } as const);

  return (
    <div className={cn("relative overflow-hidden", surface && "bg-surface", className)}>
      {status === "ready" ? null : fallback ? (
        <div className="absolute inset-0" {...backdropProps}>
          {fallback}
        </div>
      ) : (
        <div
          className="absolute inset-0 flex items-center justify-center text-muted"
          {...backdropProps}
        >
          <Icon className="h-8 w-8" strokeWidth={1.25} aria-hidden="true" />
        </div>
      )}
      {photoAvailable && src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={loading}
          fetchPriority={fetchPriority}
          className={cn(
            fit === "cover" ? "object-cover" : "object-contain",
            imageClassName,
            instant || status === "ready"
              ? "media-zoom opacity-100"
              : "pointer-events-none opacity-0",
          )}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("missing")}
        />
      ) : null}
    </div>
  );
}
