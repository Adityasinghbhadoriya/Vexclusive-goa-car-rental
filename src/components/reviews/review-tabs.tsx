"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { Quote } from "lucide-react";
import type { Review } from "@/data/reviews";
import { Carousel } from "@/components/ui/carousel";
import { RatingStars } from "@/components/ui/rating-stars";
import { cn } from "@/lib/cn";

type Tab = { id: string; label: string; reviews: Review[] };

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex h-full flex-col rounded-[24px] border border-line bg-paper p-7 shadow-card">
      <div className="flex items-center justify-between">
        <RatingStars rating={review.rating} />
        <Quote className="h-8 w-8 fill-sun-soft text-sun-soft" aria-hidden="true" />
      </div>
      <blockquote className="mt-5 flex-1 text-[15px] leading-7 text-ink">
        <p>&ldquo;{review.text}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
        <span
          aria-hidden="true"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-night text-sm font-semibold text-sun"
        >
          {initials(review.name)}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-ink">{review.name}</span>
          <span className="block truncate text-xs text-muted">{review.detail}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function ReviewTabs({ tabs }: { tabs: Tab[] }) {
  const baseId = useId();
  const [active, setActive] = useState(tabs[0].id);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setActive(tabs[next].id);
    document.getElementById(`${baseId}-tab-${tabs[next].id}`)?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Review type"
        className="inline-flex rounded-full border border-line bg-paper p-1"
      >
        {tabs.map((tab, index) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "h-10 rounded-full px-5 text-sm font-semibold transition-colors",
                selected ? "bg-night text-paper" : "text-muted hover:text-ink",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          id={`${baseId}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={tab.id !== active}
          className="mt-10"
        >
          {tab.id === active ? (
            <Carousel label={tab.label}>
              {tab.reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </Carousel>
          ) : null}
        </div>
      ))}
    </div>
  );
}
