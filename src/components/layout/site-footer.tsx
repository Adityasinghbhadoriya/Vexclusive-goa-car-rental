import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/config/contact";
import { getPhoneHref, getWhatsAppHref } from "@/lib/contact-links";
import { EnquirySection } from "@/components/sections/enquiry-section";
import { Container } from "@/components/ui/container";

const copyrightYear = 2026;

const columns: Array<{ title: string; links: Array<{ label: string; href: string }> }> = [
  {
    title: "Explore",
    links: [
      { label: "Our fleet", href: "/fleet" },
      { label: "Popular destinations", href: "/#destinations" },
      { label: "Reviews", href: "/#reviews" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Self-drive rentals", href: "/#services" },
      { label: "Chauffeur-driven", href: "/#services" },
      { label: "Airport delivery", href: "/#delivery" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "FAQ", href: "/#faq" },
      { label: "Why choose us", href: "/#about" },
    ],
  },
];

export function SiteFooter() {
  const whatsapp = getWhatsAppHref(contact.whatsapp);
  const phone = getPhoneHref(contact.phone);

  return (
    <footer
      id="enquire"
      tabIndex={-1}
      aria-labelledby="enquire-heading"
      className="site-footer scroll-target relative overflow-hidden text-paper"
    >
      <p className="footer-wordmark" aria-hidden="true">
        V EXCLUSIVE
      </p>
      <Container className="relative z-10 pt-20 pb-10 sm:pt-24 lg:pt-28">
        <EnquirySection />

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 sm:mt-20 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))] lg:gap-10">
          <div className="col-span-2 max-w-xs sm:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/icons/logo.webp"
                alt=""
                width={128}
                height={128}
                className="h-10 w-10 rounded-lg"
              />
              <span className="text-sm font-semibold tracking-[0.2em]">V EXCLUSIVE</span>
            </Link>
            <p className="mt-5 text-sm leading-6 text-night-soft">
              Premium self-drive and chauffeur car rentals, delivered anywhere in Goa.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-center gap-3 text-night-soft">
                <MapPin className="h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                {contact.location}
              </li>
              {phone ? (
                <li>
                  <a href={phone} className="footer-link flex items-center gap-3 hover:text-sky">
                    <Phone className="h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                    {contact.phone.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2")}
                  </a>
                </li>
              ) : null}
              {whatsapp ? (
                <li>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link flex items-center gap-3 hover:text-sky"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <nav aria-label="Footer" className="contents">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-xs font-semibold tracking-[0.16em] text-night-soft uppercase">
                  {column.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="footer-link text-sm hover:text-sky">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-night-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {copyrightYear} {contact.businessName}. All rights reserved.
          </p>
          <p>Crafted for your Goa journey</p>
        </div>
      </Container>
    </footer>
  );
}
