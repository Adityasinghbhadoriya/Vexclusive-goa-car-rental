"use client";

import { Fuel, MessageCircle, Phone, Settings2, Users } from "lucide-react";
import { motion } from "motion/react";
import { contact } from "@/config/contact";
import { formatRupees, vehicleBookingMessage } from "@/data/vehicles";
import { getPhoneHref, getWhatsAppHref } from "@/lib/contact-links";
import type { Vehicle } from "@/types/vehicle";
import { SiteImage } from "@/components/ui/site-image";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

function Specs({ vehicle, dark }: { vehicle: Vehicle; dark: boolean }) {
  const items = [
    { label: `${vehicle.seats} seats`, icon: Users },
    { label: vehicle.transmission, icon: Settings2 },
    { label: vehicle.fuel, icon: Fuel },
  ];

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(({ label, icon: Icon }) => (
        <li
          key={label}
          className={cn(
            "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium",
            dark ? "bg-white/10 text-paper" : "bg-surface text-ink",
          )}
        >
          <Icon className={cn("h-3.5 w-3.5", dark ? "text-sun" : "text-accent")} aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}

function Price({ amount, dark, size }: { amount: number; dark: boolean; size: "md" | "lg" }) {
  return (
    <p className="flex items-baseline gap-1.5 whitespace-nowrap">
      <span
        className={cn(
          "font-semibold tracking-tight",
          size === "lg" ? "text-[1.75rem]" : "text-2xl",
          dark ? "text-paper" : "text-ink",
        )}
      >
        {formatRupees(amount)}
      </span>
      <span className={cn("text-sm", dark ? "text-paper/70" : "text-muted")}>/ day</span>
    </p>
  );
}

function Actions({
  vehicle,
  dark,
  stretch = false,
}: {
  vehicle: Vehicle;
  dark: boolean;
  stretch?: boolean;
}) {
  const whatsapp = getWhatsAppHref(contact.whatsapp, vehicleBookingMessage(vehicle));
  const phone = getPhoneHref(contact.phone);

  return (
    <div className="flex items-center gap-2">
      {whatsapp ? (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Book the ${vehicle.name} on WhatsApp`}
          className={cn(
            "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap",
            stretch && "flex-1",
            dark
              ? "footer-cta bg-sun text-night hover:bg-[#ffd43b]"
              : "btn-primary",
          )}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {stretch ? "Book on WhatsApp" : "Book now"}
        </a>
      ) : null}
      {phone ? (
        <a
          href={phone}
          aria-label={`Call ${contact.businessName} about the ${vehicle.name}`}
          className={cn(
            "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors",
            dark
              ? "border-white/30 text-paper hover:bg-white/10"
              : "border-line bg-paper text-deep-navy hover:border-navy/30 hover:bg-ice",
          )}
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}

function CategoryTag({ children, dark }: { children: string; dark: boolean }) {
  return (
    <p
      className={cn(
        "self-start text-xs font-semibold tracking-[0.16em] uppercase",
        dark ? "text-sun" : "text-accent",
      )}
    >
      {children}
    </p>
  );
}

export function VehicleCard({
  vehicle,
  index,
  imageFirst = true,
  highlight = false,
  layout = "row",
}: {
  vehicle: Vehicle;
  index: number;
  imageFirst?: boolean;
  highlight?: boolean;
  layout?: "row" | "stack";
}) {
  if (layout === "stack") {
    return (
      <motion.article
        className="group flex h-full flex-col rounded-[24px] border border-line bg-paper p-3 shadow-card transition-[box-shadow,border-color] duration-200 hover:border-navy/20 hover:shadow-card-hover"
        initial={{ y: 12 }}
        whileInView={{ y: 0 }}
        whileHover={{ y: -3 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.06, ease }}
      >
        <SiteImage
          src={vehicle.imageSrc}
          alt={vehicle.name}
          fit="contain"
          imageClassName="p-4"
          className="aspect-[4/3] rounded-[18px] bg-gradient-to-b from-surface to-ivory"
          surface={false}
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 100vw"
        />
        <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
          <CategoryTag dark={false}>{vehicle.category}</CategoryTag>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">{vehicle.name}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{vehicle.tagline}</p>
          <div className="mt-5">
            <Specs vehicle={vehicle} dark={false} />
          </div>
          <div className="mt-auto pt-6">
            <div className="border-t border-line pt-5">
              <Price amount={vehicle.ratePerDay} dark={false} size="md" />
              <div className="mt-4">
                <Actions vehicle={vehicle} dark={false} stretch />
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      className={cn(
        "group grid overflow-hidden rounded-[28px] md:grid-cols-2",
        highlight ? "bg-night text-paper" : "border border-line bg-paper text-ink shadow-card",
      )}
      initial={{ y: 12 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.45, delay: Math.min(index, 4) * 0.06, ease }}
    >
      <div className={cn("min-w-0", imageFirst ? "md:order-1" : "md:order-2")}>
        <SiteImage
          src={vehicle.imageSrc}
          alt={vehicle.name}
          fit="contain"
          surface={false}
          imageClassName="p-4 sm:p-6 md:p-8"
          className="aspect-[4/3] h-full min-h-[220px] md:aspect-auto md:min-h-[340px]"
          sizes="(min-width: 768px) 560px, 100vw"
        />
      </div>
      <div
        className={cn(
          "flex min-w-0 flex-col justify-center px-6 pt-2 pb-8 sm:px-10 md:py-10 lg:px-12",
          imageFirst ? "md:order-2" : "md:order-1",
        )}
      >
        <CategoryTag dark={highlight}>{vehicle.category}</CategoryTag>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
          {vehicle.name}
        </h3>
        <p className={cn("mt-3 max-w-sm text-[15px] leading-7", highlight ? "text-paper/80" : "text-muted")}>
          {vehicle.tagline}
        </p>
        <div className="mt-6">
          <Specs vehicle={vehicle} dark={highlight} />
        </div>
        <div
          className={cn(
            "mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6",
            highlight ? "border-white/15" : "border-line",
          )}
        >
          <Price amount={vehicle.ratePerDay} dark={highlight} size="lg" />
          <Actions vehicle={vehicle} dark={highlight} />
        </div>
      </div>
    </motion.article>
  );
}
