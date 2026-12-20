import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "@/config/contact";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: `Page not found | ${contact.businessName}`,
  description: `The page you were looking for could not be found. Head back to the ${contact.businessName} homepage or browse our fleet.`,
};

export default function NotFound() {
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
          aria-labelledby="not-found-heading"
          className="relative overflow-hidden border-b border-line bg-mint pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pb-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full bg-sky/15 blur-3xl"
          />
          <Container className="relative">
            <div className="max-w-2xl py-8 sm:py-12">
              <Eyebrow>ERROR 404</Eyebrow>
              <h1
                id="not-found-heading"
                className="mt-4 text-[2.5rem] leading-[1.06] font-medium tracking-[-0.02em] text-ink sm:text-[3.25rem]"
              >
                Looks like you&apos;ve taken a wrong turn.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-[17px] sm:leading-8">
                The page you&apos;re looking for doesn&apos;t exist or may have
                moved. Let&apos;s get you back on track.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href="/" variant="primary">
                  Back to Home
                </ButtonLink>
                <ButtonLink href="/fleet" variant="secondary">
                  Explore Our Fleet
                </ButtonLink>
              </div>
              <p className="mt-6 text-sm text-muted">
                <Link
                  href="/#enquire"
                  className="rounded-sm underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                >
                  Need help? Contact us
                </Link>
              </p>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
