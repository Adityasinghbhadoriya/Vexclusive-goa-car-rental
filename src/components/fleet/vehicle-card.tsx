"use client";

import { useState } from "react";
import { Fuel, MessageCircle, Phone, Settings2, Sun, Users } from "lucide-react";
import { motion } from "motion/react";
import { contact } from "@/config/contact";
import {
  formatRupees,
  vehicleBookingMessage,
  type VehicleBookingSelection,
} from "@/data/vehicles";
import { getPhoneHref, getWhatsAppHref } from "@/lib/contact-links";
import type {
  Vehicle,
  VehicleRoofType,
  VehicleTransmission,
} from "@/types/vehicle";
import { SiteImage } from "@/components/ui/site-image";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

function Specs({
  seats,
  transmission,
  fuel,
  highlights,
  dark,
}: {
  seats?: number;
  transmission?: VehicleTransmission;
  fuel?: Vehicle["fuel"];
  highlights?: string[];
  dark: boolean;
}) {
  const items: Array<{ label: string; icon: typeof Users }> = [];

  if (seats != null) {
    items.push({ label: `${seats} seats`, icon: Users });
  }
  if (transmission) {
    items.push({ label: transmission, icon: Settings2 });
  }
  if (fuel) {
    items.push({ label: fuel, icon: Fuel });
  }
  if (highlights) {
    for (const highlight of highlights) {
      items.push({ label: highlight, icon: Sun });
    }
  }

  if (items.length === 0) {
    return null;
  }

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
  selection,
}: {
  vehicle: Vehicle;
  dark: boolean;
  stretch?: boolean;
  selection?: VehicleBookingSelection;
}) {
  const whatsapp = getWhatsAppHref(
    contact.whatsapp,
    vehicleBookingMessage(vehicle, selection),
  );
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

function StackVehicleCard({
  vehicle,
  index,
}: {
  vehicle: Vehicle;
  index: number;
}) {
  const variants = vehicle.variants ?? [];
  const transmissions = Array.from(
    new Set(variants.map((variant) => variant.transmission)),
  );
  const roofTypes = Array.from(
    new Set(
      variants
        .map((variant) => variant.roofType)
        .filter((roof): roof is VehicleRoofType => Boolean(roof)),
    ),
  );

  const [selectedTransmission, setSelectedTransmission] = useState<
    VehicleTransmission | undefined
  >(variants[0]?.transmission);
  const [selectedRoof, setSelectedRoof] = useState<VehicleRoofType | undefined>(
    variants[0]?.roofType,
  );

  const activeVariant =
    variants.length > 0
      ? (variants.find(
          (variant) =>
            variant.transmission === selectedTransmission &&
            (roofTypes.length === 0 || variant.roofType === selectedRoof),
        ) ?? variants[0])
      : undefined;

  const activeImageSrc = activeVariant?.imageSrc ?? vehicle.imageSrc;
  const activeImageAlt = activeVariant?.imageAlt ?? vehicle.imageAlt;
  const activeTransmission = activeVariant?.transmission ?? vehicle.transmission;
  const activeRate = activeVariant?.ratePerDay ?? vehicle.ratePerDay;
  const activeDeposit = activeVariant?.securityDeposit ?? vehicle.securityDeposit;

  const bookingSelection: VehicleBookingSelection = {
    transmission: activeTransmission,
    roofType: activeVariant?.roofType,
    ratePerDay: activeRate,
  };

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
        key={activeImageSrc}
        src={activeImageSrc}
        alt={activeImageAlt}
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
          <Specs
            seats={vehicle.seats}
            transmission={activeTransmission}
            fuel={vehicle.fuel}
            highlights={vehicle.highlights}
            dark={false}
          />
        </div>

        {transmissions.length > 1 || roofTypes.length > 1 ? (
          <div className="mt-5 space-y-3">
            {transmissions.length > 1 ? (
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
                  Transmission
                </p>
                <div
                  role="group"
                  aria-label={`${vehicle.name} transmission`}
                  className="mt-1.5 flex flex-wrap gap-2"
                >
                  {transmissions.map((transmission) => {
                    const selected = activeVariant?.transmission === transmission;
                    return (
                      <button
                        key={transmission}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedTransmission(transmission)}
                        className={cn(
                          "inline-flex h-8 items-center justify-center rounded-full px-3.5 text-xs font-semibold transition-colors",
                          selected
                            ? "bg-night text-paper"
                            : "border border-line bg-paper text-ink hover:border-navy/30 hover:bg-ice",
                        )}
                      >
                        {transmission}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {roofTypes.length > 1 ? (
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
                  Roof
                </p>
                <div
                  role="group"
                  aria-label={`${vehicle.name} roof type`}
                  className="mt-1.5 flex flex-wrap gap-2"
                >
                  {roofTypes.map((roofType) => {
                    const selected = activeVariant?.roofType === roofType;
                    return (
                      <button
                        key={roofType}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedRoof(roofType)}
                        className={cn(
                          "inline-flex h-8 items-center justify-center rounded-full px-3.5 text-xs font-semibold transition-colors",
                          selected
                            ? "bg-night text-paper"
                            : "border border-line bg-paper text-ink hover:border-navy/30 hover:bg-ice",
                        )}
                      >
                        {roofType}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="mt-auto pt-6">
          <div className="border-t border-line pt-5">
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-muted">Rental price</span>
                <Price amount={activeRate} dark={false} size="md" />
              </div>
              {activeDeposit != null ? (
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-medium text-muted">Security deposit</span>
                  <span className="text-sm font-semibold text-ink">
                    {formatRupees(activeDeposit)}
                  </span>
                </div>
              ) : null}
            </div>
            <div className="mt-4">
              <Actions
                vehicle={vehicle}
                dark={false}
                stretch
                selection={bookingSelection}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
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
    return <StackVehicleCard vehicle={vehicle} index={index} />;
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
          alt={vehicle.imageAlt}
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
          <Specs
            seats={vehicle.seats}
            transmission={vehicle.transmission}
            fuel={vehicle.fuel}
            highlights={vehicle.highlights}
            dark={highlight}
          />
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
