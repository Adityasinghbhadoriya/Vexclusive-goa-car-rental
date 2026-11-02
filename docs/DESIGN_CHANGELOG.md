# Design changelog

Each entry records what changed and what it was before, so any single change
can be rolled back.

**Full rollback:** `design-history/2026-11-01_before-premium-redesign.zip`
holds `src`, `public`, `next.config.ts`, and `package.json` exactly as they
were before the 2026-11-01 redesign. Unzip it over the project to restore
everything.

The project is not yet a git repository. Running `git init` and committing
after each approved change would make rollbacks much easier.

---

## 2026-11-01: Premium redesign

### Colours (`src/app/globals.css`)

| Change | Before | After |
| --- | --- | --- |
| `--color-muted` | `#716c5e` | `#6b675b` (slightly darker, for contrast) |
| New `--color-sun` | none | `#f5c518` |
| New `--color-sun-soft` | none | `#fdf3c4` |
| New `--color-night` | none | `#0c2a28` |
| New `--color-night-soft` | none | `#9fb8b4` |
| New `--shadow-float` | none | `0 24px 60px rgb(12 42 40 / 0.18)` |
| `.site-footer` background | Navy (`#163b78`, `#0b1c36`, `#071426`) | Dark teal (`#0f3431`, `#0c2a28`, `#081f1d`) |
| Footer text and link colours | `#F8FAFC`, `#9AAAC4`, hover `#4385F5` | `text-paper`, `text-night-soft`, hover `text-sky` |
| `.footer-wordmark` colour | `rgb(248 250 252 / 0.055)` | `rgb(248 250 252 / 0.05)` |
| Added `.no-scrollbar` utility | none | Hides the carousel and filter scrollbars |

To bring back the navy footer, restore the three old hex values in `.site-footer`.

### Header and mobile menu (`src/components/layout/site-header.tsx`)

- **Before:** a white bar 64 px high. On mobile, the menu pushed the page
  down as a panel. The button said "WhatsApp".
- **After:** a translucent bar 72 px high with blur. On mobile, a drawer
  slides in from the right over a dimmed backdrop. The drawer traps focus,
  locks page scrolling, closes on Escape, on a backdrop tap, or on a link
  tap, and has WhatsApp and Call buttons. The desktop links show a yellow
  underline for the current page. The button says "Book now".
- Menu items (`src/config/navigation.ts`):
  - Before: Home, Our Fleet, Services, About, Contact.
  - After: Home, Fleet, Services, Destinations, Reviews, FAQ, Contact.

### Homepage order (`src/app/page.tsx`)

| Before | After |
| --- | --- |
| Hero | Hero (rewritten) |
| BenefitStrip | **What makes V Exclusive unique** (new) |
| Fleet | Fleet (restyled) |
| About ("Why choose V Exclusive", with an empty image) | **Why choose V Exclusive**, a dark stats band (new) |
| Process | How it works (rebuilt as notched cards) |
| Services | Services (restyled, with the coast photo) |
| Pickup | **Delivery across Goa**, a location list (new; replaces Pickup) |
| Destination (one photo) | **Popular destinations** carousel (new) |
| none | **Reviews** with Customer and Chauffeur tabs (new) |
| FAQ | FAQ (rewritten) |
| Footer | Footer (call-to-action band, brand column, link columns) |

Deleted files (their content was replaced as above; the originals are in the
zip): `benefit-strip.tsx`, `about-section.tsx`, `pickup-section.tsx`,
`destination-section.tsx`, `home/service-card.tsx`, `layout/contact-sheet.tsx`,
and `ui/circular-link.tsx`.

### Copy

- All "demo", "design example", "not confirmed", "not yet confirmed by the
  business", and "an enquiry does not reserve" wording is removed from the
  pages, the FAQ, the fleet cards, and the page metadata.
- Every heading and button is now in sentence case.
- Hero headline: "Your Goa Journey, Your Way." became "Your Goa journey, *your way.*"

### Fleet

- `src/data/vehicles.ts`: the three lists (`demoVehicles`,
  `fleetDemoVehicles`, `homepageFleet`) are merged into one `vehicles` list.
  `featured: true` puts a car on the homepage.
- `src/types/vehicle.ts`: the `demo` field is removed; `tagline`, `fuel`,
  `seats`, `transmission`, and `ratePerDay` are now required.
- The highlighted second homepage card (`highlight` in `vehicle-card.tsx`)
  changed from `bg-forest` (`#187544`, green) to `bg-night` (`#0c2a28`, dark
  teal) to match the stats band and footer. To revert, change `bg-night` back
  to `bg-forest`.
- Prices now display as "₹30,000 / day". They previously displayed as "Rs. 30,000".
- Each card's WhatsApp message names the car: "Hi V Exclusive Goa, I'd like
  to book the {car}…".
- `/fleet` (`src/app/fleet/page.tsx`) now has a header band with a
  breadcrumb, filter pills with a result count, cards with specs, price, and
  "Book on WhatsApp", and the How it works section.

### Section spacing

- Before: `py-16 sm:py-20 lg:py-24`. After: `py-20 sm:py-24 lg:py-28`
  (in `ui/section.tsx`).

---

## Placeholder content to confirm before launch

These were written for the client presentation. Replace or confirm each one
before the site goes live.

| What | Where |
| --- | --- |
| Stats (1,500+ guests, 4.9 rating, 30+ delivery points, 24/7) | `src/data/highlights.ts`, plus the hero numbers in `hero-section.tsx` |
| "Average from 500+ reviews" | `src/components/sections/reviews-section.tsx` |
| All customer and chauffeur reviews | `src/data/reviews.ts` |
| FAQ answers (age, deposit, fuel, kilometres, cancellation) | `src/data/faq.ts` |
| Prices for the BMW 3 Series, Creta, Carens, and Swift | `src/data/vehicles.ts`. The client supplied only the Mercedes, Audi, Defender, and MINI prices |
| Car specs (seats, gearbox, fuel) and taglines | `src/data/vehicles.ts` |
| Delivery areas other than Anjuna, Assagao, and Vagator | `src/data/locations.ts` |
| Destination drive times | `src/data/destinations.ts` |
| Insurance and sanitisation claims | `src/data/highlights.ts`, and the `/fleet` intro |
| Phone and WhatsApp number (currently a testing number) | `src/config/contact.ts` |

## Destination photos (added)

The six destination cards now use real photos in `public/images/destinations/`.
Until a photo loads, the card still falls back to its teal gradient.

- Fort Aguada arrived as a JPEG and was converted to `fort-aguada.webp`.
  The original JPEG was removed. The card crops toward the lighthouse
  (`object-[68%_center]` in `src/data/destinations.ts`).
- Chapora Fort had a black strip along the top (9 pixels). It was cropped off.
- Dudhsagar Falls is cropped slightly toward the waterfall (`object-[58%_center]`).
