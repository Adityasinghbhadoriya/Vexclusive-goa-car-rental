"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { contact } from "@/config/contact";
import { navigation } from "@/config/navigation";
import { getPhoneHref, getWhatsAppHref } from "@/lib/contact-links";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="inline-flex min-w-0 items-center gap-2.5 text-[13px] font-semibold tracking-[0.2em] text-ink"
    >
      <Image
        src="/icons/logo.webp"
        alt=""
        width={128}
        height={128}
        priority
        className="h-9 w-9 shrink-0 rounded-lg"
      />
      <span className="truncate">V EXCLUSIVE</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const whatsapp = getWhatsAppHref(contact.whatsapp);
  const phone = getPhoneHref(contact.phone);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const button = buttonRef.current;
    drawerRef.current?.querySelector<HTMLElement>("[data-drawer-close]")?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) {
        return;
      }
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    function onChange() {
      if (media.matches) {
        setOpen(false);
      }
    }
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  function followLink(event: MouseEvent<HTMLAnchorElement>, href: string) {
    setOpen(false);
    const url = new URL(href, window.location.origin);
    const id = url.hash.slice(1);
    if (!id || url.pathname !== window.location.pathname) {
      return;
    }
    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      target.focus({ preventScroll: true });
    }, 0);
    window.history.pushState(null, "", `${url.pathname}${url.hash}`);
  }

  function isActive(href: string) {
    return href === pathname;
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-md">
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <Brand />
  
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "relative py-2 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-sun after:transition-transform",
                  isActive(item.href)
                    ? "text-ink after:scale-x-100"
                    : "text-muted after:scale-x-0 hover:text-ink hover:after:scale-x-100",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
  
          <div className="flex items-center gap-2">
            {whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book on WhatsApp"
                className="btn-primary inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold sm:px-5"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Book now</span>
              </a>
            ) : null}
            <button
              ref={buttonRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-surface lg:hidden"
              aria-expanded={open}
              aria-controls={drawerId}
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div
              className="absolute inset-0 bg-night/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id={drawerId}
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="absolute inset-y-0 right-0 flex w-[min(86vw,360px)] flex-col bg-paper shadow-float"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease }}
            >
              <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
                <Brand onClick={() => setOpen(false)} />
                <button
                  type="button"
                  data-drawer-close
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-surface"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
                <ul>
                  {navigation.map((item, index) => (
                    <motion.li
                      key={item.href}
                      initial={{ x: 24, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.08 + index * 0.035, ease }}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        onClick={(event) => followLink(event, item.href)}
                        className={cn(
                          "flex items-center justify-between border-b border-line py-4 text-lg font-medium transition-colors",
                          isActive(item.href) ? "text-accent" : "text-ink hover:text-accent",
                        )}
                      >
                        {item.label}
                        <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="shrink-0 space-y-3 border-t border-line bg-ivory p-5">
                {whatsapp ? (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex h-12 items-center justify-center gap-2 rounded-full text-sm font-semibold"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Book on WhatsApp
                  </a>
                ) : null}
                {phone ? (
                  <a
                    href={phone}
                    className="flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-paper text-sm font-semibold text-deep-navy transition-colors hover:bg-ice"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call us
                  </a>
                ) : null}
                <p className="pt-1 text-center text-xs text-muted">Available 24/7 · {contact.location}</p>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
