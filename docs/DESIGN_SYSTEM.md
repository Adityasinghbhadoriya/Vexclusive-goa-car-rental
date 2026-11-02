# V Exclusive Goa: design system

How the site is styled, and where to change things. Every visual decision
lives in one of the places below, so a change (or a rollback) is usually a
one-line edit.

## 1. Colour tokens

All colours are defined once in `src/app/globals.css` inside `@theme`.
Tailwind turns each `--color-*` token into utilities such as `bg-sun`,
`text-night`, and `border-line`. Change the hex value there and it updates
everywhere.

| Token | Value | Used for |
| --- | --- | --- |
| `ivory` | `#fbf6ec` | Page background, alternate section tone |
| `paper` | `#fffdf8` | Cards, header, white sections |
| `surface` | `#f6efe0` | Soft sand sections (How it works, Reviews), spec chips |
| `mint` | `#e7f3e4` | Fleet section and `/fleet` page header |
| `ice` | `#dceeea` | Hover state for secondary buttons |
| `line` | `#e7dfcc` | Borders and dividers |
| `ink` | `#1f2a24` | Main text |
| `muted` | `#6b675b` | Secondary text |
| `navy` / `accent` | `#0e7c7b` | Brand teal: eyebrows, icons, links |
| `deep-navy` | `#0b5e5d` | Darker teal for icon glyphs and secondary button text |
| `sky` | `#2bbbb0` | Bright teal: gradients, footer hover |
| `forest` | `#187544` | Highlighted (second) homepage fleet card |
| `sun` | `#f5c518` | Sun-yellow accent from the logo: eyebrow bar, stars, badges |
| `sun-soft` | `#fdf3c4` | Icon tile backgrounds |
| `night` | `#0c2a28` | Dark sections: stats band, drawer backdrop, step icons, active pills |
| `night-soft` | `#9fb8b4` | Secondary text on dark backgrounds |

Gradients that are not tokens:

- Primary button: `.btn-primary` in `globals.css` (`#16201d → #0e7c7b → #2bbbb0`).
- Footer background: `.site-footer` in `globals.css`.
- Destination card placeholders: `fallbackTones` in
  `src/components/sections/destinations-section.tsx`.

## 2. Typography

Fonts are loaded in `src/app/layout.tsx`:

- **Fraunces** (serif) for `h1`, `h2`, the big stat numbers, and the
  destination names. In Tailwind this is `font-heading`.
- **Figtree** (sans) for everything else.

Conventions:

- **Sentence case** for every heading, button, and label ("Explore the fleet",
  not "Explore The Fleet"). The exception is the brand wordmark, V EXCLUSIVE.
- **Eyebrows** (small uppercase labels above headings) use the `Eyebrow`
  component. Do not hand-write them.
- Section titles: `text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem]`, set in
  `SectionHeading`.
- Card titles (`h3`): `font-semibold`, 16–20 px.
- Body copy: `text-[15px] leading-7` in sections, `text-sm leading-6` in small cards.

## 3. Spacing and layout

- Page width: `Container` (`src/components/ui/container.tsx`), 1160 px wide
  with 16, 24, or 32 px side padding.
- Vertical rhythm: every homepage section uses `Section`
  (`src/components/ui/section.tsx`) with `py-20 sm:py-24 lg:py-28`.
  Change it there to re-space the whole site.
- Corner radius: cards use 24 px, large feature cards 28 px, and buttons and
  pills are fully rounded.
- Anchor offset for the sticky header: `scroll-padding-top` on `html` in
  `globals.css`.

## 4. Shared components

| Component | File | Notes |
| --- | --- | --- |
| `Section` | `ui/section.tsx` | Section wrapper with a `tone` (`ivory`, `paper`, `surface`, `mint`) |
| `SectionHeading` / `Eyebrow` | `ui/section-heading.tsx` | Eyebrow, title, description, optional `action`, `align`, `tone` |
| `ButtonLink` | `ui/button-link.tsx` | Variants `primary`, `secondary`, `light`, `outline`; sizes `md`, `sm`. Internal paths use `next/link` |
| `IconTile` | `ui/icon-tile.tsx` | Yellow rounded square behind icons |
| `RatingStars` | `ui/rating-stars.tsx` | Five stars in the sun colour |
| `Carousel` | `ui/carousel.tsx` | Scroll-snap track with previous and next buttons (used by destinations and reviews) |
| `SiteImage` | `ui/site-image.tsx` | Fades in when loaded and supports a custom `fallback` for missing photos |
| `Reveal` | `ui/reveal.tsx` | Small rise-in on scroll; `as="li"` for list items |
| `VehicleCard` | `fleet/vehicle-card.tsx` | `layout="row"` for the homepage zigzag, `layout="stack"` for the `/fleet` grid |

## 5. Content files

Text and numbers live in `src/data/`, separate from the layout code:

| File | Content |
| --- | --- |
| `vehicles.ts` | Every car, its price, specs, and whether it is featured on the homepage |
| `highlights.ts` | "What makes V Exclusive unique" tiles and the "Why choose" stats |
| `process.ts` | How it works steps |
| `services.ts` | Services cards |
| `locations.ts` | Delivery areas, and which ones are free |
| `destinations.ts` | Destination carousel |
| `reviews.ts` | Customer and chauffeur reviews |
| `faq.ts` | FAQ |

Contact details: `src/config/contact.ts`. Menu items: `src/config/navigation.ts`.
