"use client";

import { useState, type KeyboardEvent } from "react";
import {
  vehicleCategories,
  vehicleMatchesCategory,
  vehicles,
} from "@/data/vehicles";
import { VehicleCard } from "@/components/fleet/vehicle-card";
import { cn } from "@/lib/cn";

const categories = ["All", ...vehicleCategories] as const;

type FleetCategory = (typeof categories)[number];

function filterId(category: FleetCategory) {
  return `fleet-filter-${category.toLowerCase()}`;
}

export function FleetCatalog() {
  const [category, setCategory] = useState<FleetCategory>("All");
  const visible =
    category === "All"
      ? vehicles
      : vehicles.filter((vehicle) => vehicleMatchesCategory(vehicle, category));
  const status =
    category === "All"
      ? `Showing all ${visible.length} cars`
      : `Showing ${visible.length} ${category} ${visible.length === 1 ? "car" : "cars"}`;

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const key = event.key;
    if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "Home" && key !== "End") {
      return;
    }

    event.preventDefault();
    const next =
      key === "ArrowRight"
        ? (index + 1) % categories.length
        : key === "ArrowLeft"
          ? (index - 1 + categories.length) % categories.length
          : key === "Home"
            ? 0
            : categories.length - 1;
    const nextCategory = categories[next];
    setCategory(nextCategory);
    const button = document.getElementById(filterId(nextCategory));
    button?.focus();
    button?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar -mx-4 max-w-[100vw] overflow-x-auto overscroll-x-contain px-4 py-1 sm:mx-0 sm:px-1">
          <div
            role="radiogroup"
            aria-label="Vehicle categories"
            aria-controls="fleet-results"
            className="flex w-max gap-2"
          >
            {categories.map((item, index) => {
              const selected = item === category;
              return (
                <button
                  key={item}
                  id={filterId(item)}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setCategory(item)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={cn(
                    "inline-flex h-10 shrink-0 items-center justify-center rounded-full px-4 text-sm font-medium transition-colors",
                    selected
                      ? "bg-night text-paper"
                      : "border border-line bg-paper text-ink hover:border-navy/30 hover:bg-ice",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
        <p aria-live="polite" className="shrink-0 text-sm text-muted">
          {status}
        </p>
      </div>
      <div id="fleet-results" className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {visible.map((vehicle, index) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} layout="stack" />
        ))}
      </div>
    </div>
  );
}
