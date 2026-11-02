"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "@/data/faq";

export function FaqAccordion() {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<string[]>([]);

  function toggle(id: string) {
    setOpenIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  function onKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const buttons = event.currentTarget
      .closest("[data-accordion]")
      ?.querySelectorAll<HTMLButtonElement>("[data-accordion-trigger]");

    if (!buttons || buttons.length === 0) {
      return;
    }

    let next = index;
    if (event.key === "ArrowDown") {
      next = (index + 1) % buttons.length;
    } else if (event.key === "ArrowUp") {
      next = (index - 1 + buttons.length) % buttons.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = buttons.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    buttons[next]?.focus();
  }

  return (
    <div data-accordion className="border-t border-line">
      {faqItems.map((item, index) => {
        const open = openIds.includes(item.id);
        const panelId = `${baseId}-${item.id}`;
        const buttonId = `${panelId}-button`;

        return (
          <div key={item.id} className="border-b border-line">
            <h3>
              <button
                id={buttonId}
                type="button"
                data-accordion-trigger
                className="flex w-full items-start justify-between gap-4 py-5 text-left text-base font-semibold text-ink transition-colors hover:text-accent sm:py-6 sm:text-[17px]"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                <span>{item.question}</span>
                <ChevronDown
                  className="chevron mt-0.5 h-5 w-5 shrink-0 text-muted"
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="accordion-panel"
              data-open={open}
            >
              <div inert={!open} className="min-h-0 overflow-hidden">
                <p className="pr-8 pb-6 text-[15px] leading-7 text-muted">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
