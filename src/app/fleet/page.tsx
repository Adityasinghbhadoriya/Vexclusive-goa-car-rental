import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { contact } from "@/config/contact";
import { FleetCatalog } from "@/components/fleet/fleet-catalog";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section-heading";
import { ProcessSection } from "@/components/sections/process-section";

export const metadata: Metadata = {
  title: `Our fleet | ${contact.businessName}`,
  description: `Browse convertibles, luxury cars, SUVs, and family cars from ${contact.businessName}. Clear daily rates and doorstep delivery across Goa.`,
};

export default function FleetPage() {
  return (
    <>
      <a
        href="#top"
        className="fixed top-4 left-4 z-[70] -translate-y-24 rounded-full bg-white px-4 py-2 text-sm text-ink shadow-card focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="top" tabIndex={-1} className="scroll-target">
        <section
          aria-labelledby="fleet-page-heading"
          className="relative overflow-hidden border-b border-line bg-mint pt-12 pb-16 sm:pt-16 sm:pb-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full bg-sky/15 blur-3xl"
          />
          <Container className="relative">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 text-sm text-muted">
                <li>
                  <Link href="/" className="transition-colors hover:text-ink">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li aria-current="page" className="font-medium text-ink">
                  Fleet
                </li>
              </ol>
            </nav>
            <div className="mt-8 max-w-2xl">
              <Eyebrow>Our fleet</Eyebrow>
              <h1
                id="fleet-page-heading"
                className="mt-4 text-[2.5rem] leading-[1.06] font-medium tracking-[-0.02em] text-ink sm:text-[3.25rem]"
              >
                Find the perfect car for Goa
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-[17px] sm:leading-8">
                From open-top convertibles to seven-seat family cars. Every
                rental includes insurance, a sanitised car, and delivery to your
                door.
              </p>
            </div>
          </Container>
        </section>

        <section aria-label="Cars" className="py-14 sm:py-16 lg:py-20">
          <Container>
            <FleetCatalog />
          </Container>
        </section>

        <ProcessSection />
      </main>
      <SiteFooter />
    </>
  );
}
