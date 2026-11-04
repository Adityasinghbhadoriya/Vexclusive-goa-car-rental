import type { Metadata } from "next";
import { Figtree, Fraunces } from "next/font/google";
import { contact } from "@/config/contact";
import { MotionProvider } from "@/components/layout/motion-provider";
import { ScrollOnNavigate } from "@/components/layout/scroll-on-navigate";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-figtree",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: `${contact.businessName} | Premium car rental in Goa`,
  description: `Rent convertibles, luxury cars, and SUVs in Goa with ${contact.businessName}. Self-drive or chauffeur-driven, with doorstep delivery to airports, hotels, and villas.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${fraunces.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-screen bg-ivory font-sans text-ink antialiased">
        <MotionProvider>
          <ScrollOnNavigate />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
