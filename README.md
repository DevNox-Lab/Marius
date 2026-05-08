# Marius Mohammédia — Sales Demo Site

A polished, mobile-first **React + Vite + Tailwind** sales demo for **Marius**, a restaurant in Mohammédia, Morocco. The site is engineered to convert paid ads, Instagram, Facebook, Threads, Google, and Maps traffic into:

- direct delivery orders (Marius runs its own bikes)
- WhatsApp orders
- table reservations
- phone calls
- driving directions
- repeat-customer engagement

The project is intentionally frontend-only — perfect to demo directly to the business owner without any backend setup.

---

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173/

Production build:

```bash
npm run build
npm run preview
```

---

## Stack

- **Vite 5** + **React 18**
- **Tailwind CSS v3** with custom Marius brand tokens
- **framer-motion** for subtle reveals and micro-interactions
- **lucide-react** for icons
- Inter (sans) + Playfair Display (serif) via Google Fonts

No router, no backend. Single-page demo with anchor navigation.

---

## Brand palette

Defined in [`tailwind.config.js`](tailwind.config.js):

| Token | Value | Notes |
| --- | --- | --- |
| `marius-red` | `rgb(140, 22, 18)` | Primary brand color |
| `marius-red-deep` / `marius-red-soft` | shades | Hover & accents |
| `marius-white` | `rgb(252, 255, 254)` | Body background |
| `marius-cream` / `marius-cream-warm` | warm neutrals | Section rhythm, cards |
| `marius-charcoal` | `rgb(28, 24, 22)` | Primary type, dark CTAs |
| `marius-gray` / `marius-gray-soft` | neutrals | Muted text, borders |
| `marius-gold` | `rgb(196, 154, 88)` | Subtle accent |

---

## Single source of truth

All copy, contact info, social links, menu items, offers, reservation options, hours, and reviews live in:

- [`src/data/businessData.js`](src/data/businessData.js)

It also exports `telLink()`, `waLink(message)`, `mapsLink()`, `directionsLink()`, and `formatMad(n)` helpers so every CTA wires up consistently.

To rebrand to a different restaurant, edit this one file.

---

## Section / component map

Composed in [`src/App.jsx`](src/App.jsx):

| # | Component | Anchor | Purpose |
| --- | --- | --- | --- |
| 1 | [`Header`](src/components/Header.jsx) | `#top` | Sticky navbar + mobile sheet, WhatsApp & Call CTAs |
| 2 | [`Hero`](src/components/Hero.jsx) | `#top` | Deep-red hero, badge row, 3 CTAs |
| — | [`TrustStats`](src/components/TrustStats.jsx) | — | 8 trust tiles (rating, reviews, hours, price, delivery, …) |
| 3 | [`PaidAdsConversionSection`](src/components/PaidAdsConversionSection.jsx) | — | Funnel narrative — sources → Marius site → conversions |
| 5 | [`DirectDeliverySection`](src/components/DirectDeliverySection.jsx) | `#delivery` | 3 order channels + animated 5-step order tracker |
| 6 | [`MenuSection`](src/components/MenuSection.jsx) | `#menu` | 14 categories, search, label chips, local cart, ETA, WhatsApp checkout |
| 7 | [`ReservationSection`](src/components/ReservationSection.jsx) | `#reservations` | Frontend-only form + WhatsApp send |
| 8 | [`OffersPromoSection`](src/components/OffersPromoSection.jsx) | `#offers` | 6 promo cards — campaign-landing layout |
| 9 | [`RooftopDiningSection`](src/components/RooftopDiningSection.jsx) | — | Rooftop / dining experience visual + tags |
| 10 | [`SocialProofSection`](src/components/SocialProofSection.jsx) | — | Mock IG / FB / Threads cards with follower counts |
| 11 | [`ReviewsSection`](src/components/ReviewsSection.jsx) | `#reviews` | 4.5 score, distribution bars, placeholder reviews |
| 12 | [`AccessibilityConvenienceSection`](src/components/AccessibilityConvenienceSection.jsx) | — | Accessibility, payments, parking, family/kids |
| 13 | [`LocationSection`](src/components/LocationSection.jsx) | `#location` | Address, hours, contact CTAs, embedded Google Maps iframe |
| 14 | [`FinalCTA`](src/components/FinalCTA.jsx) | — | Closing red banner — Order, Reserve, WhatsApp |
| — | [`Footer`](src/components/Footer.jsx) | — | Repeat contact, hours, socials |
| — | [`MobileCtaBar`](src/components/MobileCtaBar.jsx) | — | Sticky bottom bar on mobile: Order / WhatsApp / Reserve / Call |

---

## Conversion wiring

All buttons across the site funnel into one of these five paths:

- **Order Direct** → `#menu` (in-page cart with WhatsApp checkout)
- **WhatsApp Order** → `https://wa.me/212707301030?text=…` with prefilled order/reservation messages
- **Call Now** → `tel:+212703196969`
- **Open Directions** → the provided Google Maps URL
- **Follow Marius** → real Instagram / Facebook / Threads URLs

These can be retargeted by paid ads, Instagram bio links, Facebook posts, Threads, and Google Business — every channel ends in a measurable action.

---

## Photos & imagery

All real images are centralized in [`src/data/images.js`](src/data/images.js). They use **Unsplash** CDN URLs (free for hotlinking) so the demo runs without any image hosting setup.

- **Hero**, **Menu cards**, **Rooftop visual**, **Offers**, and the **Facebook promo card** all render real photos via the [`SmartImage`](src/components/SmartImage.jsx) component, which falls back to a Marius-branded gradient if a URL fails to load.
- To replace any photo with the restaurant's own shot, just edit the URL in `src/data/images.js`. Menu items match the photo to their item by `id`.

To use locally hosted photos instead, drop them under `public/` and reference them as `/your-photo.jpg`.

---

## Live Instagram feed

The SocialProofSection's Instagram card uses the [`useInstagramFeed`](src/hooks/useInstagramFeed.js) hook, which can pull real posts from `@mariusmohammedia`.

> **Why this can't "just fetch" anonymously:** Instagram blocks unauthenticated client-side access to a public profile's media. For a frontend-only site you must use one of these:

### Option 1 — Behold.so (recommended for demos, free, no token)

1. Sign in at https://behold.so as the Instagram account owner.
2. Connect `@mariusmohammedia` and copy the generated feed ID.
3. Create a `.env.local` (see [`.env.example`](.env.example)) with:
   ```
   VITE_BEHOLD_FEED_ID=your_feed_id_here
   ```
4. Restart `npm run dev`. The card will fetch live posts from `https://feeds.behold.so/{id}`.

### Option 2 — Instagram Graph API access token

1. Convert the IG account to **Business** or **Creator** and link it to a Facebook Page.
2. Generate a long-lived access token via [Meta for Developers](https://developers.facebook.com/docs/instagram-basic-display-api/).
3. Add it to `.env.local`:
   ```
   VITE_INSTAGRAM_TOKEN=IGQVJ...
   ```
4. Restart the dev server. The hook will call `graph.instagram.com/me/media`.

### Fallback

If neither variable is set (or the request fails), the card renders a curated grid of Instagram-style food photos so the demo still looks polished. The status pill at the bottom of the card tells you which source is currently active (`Live · Behold.so feed`, `Live · Instagram Graph API`, or `Preview · Connect feed for live posts`).

---

## Notes for the demo

- The MenuSection cart and ReservationSection form are **frontend-only** state — no network requests are made.
- The Google Maps iframe uses an embed URL based on the latitude / longitude so it works without an API key. The "Open in Google Maps" button uses the exact URL provided by the business.
- `MobileCtaBar` keeps the four primary conversion actions one tap away on mobile — meaningful since most paid social traffic will land on phones.
