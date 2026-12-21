# Explore with Ashiq

A premium, single-page personal brand website for **Ashiq** — mountain explorer,
photographer and winter-adventure enthusiast from **Chandoosa, Baramulla,
Kashmir**, sharing eight years of first-hand knowledge of **Gulmarg**.

Cinematic, photography-led, mobile-first, and built so every enquiry goes
straight to Ashiq on WhatsApp.

---

## 1. Tech stack

| Layer        | Choice                                          |
| ------------ | ----------------------------------------------- |
| Framework    | Next.js (App Router) + React                   |
| Language     | TypeScript (strict)                             |
| Styling      | Tailwind CSS v4 (design tokens in `globals.css`) |
| Animation    | Framer Motion                                   |
| Icons        | Lucide React + hand-drawn SVG marks             |
| Fonts        | Playfair Display · Inter · Montserrat (Google Fonts) |
| Backend      | **None** — frontend-only, WhatsApp is the channel |

> The brief suggested Vite; this project is delivered on the Next.js App Router
> so it runs in this environment and deploys to Vercel/Netlify with zero config.
> Component structure mirrors the requested layout (`src/components/sections`,
> `src/data`, `src/hooks`), so porting to Vite is a copy/paste of `src/components`
> + `src/data` into `App.tsx`.

## 2. Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run build      # production build
npm run start      # serve the production build
```

## 3. Production build

```bash
npm run build
npm run start
```

## 4. Deployment

### Vercel

1. Push the repository to GitHub/GitLab.
2. Import it at [vercel.com/new](https://vercel.com/new) — Next.js is detected automatically.
3. Deploy. No environment variables are required.

### Netlify

1. Push the repository, then import it at [app.netlify.com](https://app.netlify.com).
2. Build command: `npm run build` · Publish directory: `.next`
   (or use the official **Netlify Next.js Runtime**, which needs no settings).
3. Deploy.

### Domain / SEO before going live

Update `SITE.url` in [`src/data/brand.ts`](src/data/brand.ts) to your real
domain — it drives `metadataBase`, canonical URL, Open Graph URL, sitemap and
robots. Then verify `/sitemap.xml`, `/robots.txt` and the favicon in Google
Search Console.

## 5. Project structure

```
src/
├── app/
│   ├── layout.tsx        # metadata, SEO, Open Graph, fonts
│   ├── page.tsx          # assembles every section
│   ├── globals.css       # palette, type scale, .label, grain, motion prefs
│   ├── sitemap.ts        # /sitemap.xml
│   ├── robots.ts         # /robots.txt
│   └── icon.svg          # favicon
├── components/
│   ├── Nav.tsx           # sticky glass nav + mobile menu
│   ├── AltitudeRail.tsx  # fixed numbered section index + scroll progress
│   ├── Snowfall.tsx      # subtle canvas snowfall (reduced-motion aware)
│   ├── FloatingWhatsApp.tsx
│   ├── sections/         # Hero · About · Experiences · Destinations ·
│   │                     # Gallery (+ lightbox) · WhyAshiq · Contact · Footer
│   └── ui/               # SmartImage · Reveal · SectionHead · WaButton ·
│                         # WhatsAppIcon · InstagramIcon
├── data/
│   ├── brand.ts          # brand, contact, WhatsApp messages, nav
│   ├── images.ts         # ← all eight photographs (central config)
│   └── content.ts        # about, experiences, destinations, gallery, why
├── hooks/
│   └── useActiveSection.ts
public/
├── og.jpg                # social sharing image
└── images/               # supporting winter plates for destinations
```

## 6. Editing content

- **Photographs** — every owner photo lives in `src/data/images.ts`.
  Swap a URL and it updates hero, about, experiences, destinations and gallery.
  Each image has an `onError` fallback, so a dead link degrades to a designed
  plate instead of a broken image.
- **Contact details / social links** — `src/data/brand.ts`. Every WhatsApp
  destination is one of the two approved URLs below and every Instagram button
  uses `INSTAGRAM_URL`; each is defined exactly once and imported everywhere.

```ts
export const WHATSAPP_URL = "https://wa.me/+916006912474?s=p";
export const INSTAGRAM_URL = "https://www.instagram.com/ashiiq.alii/";
```

Every WhatsApp button — hero, nav, floating button, experience enquiries,
destination buttons, contact CTA, footer icon — renders as a plain anchor:

```html
<a href="https://wa.me/+916006912474?s=p" target="_blank" rel="noopener noreferrer">
  Chat on WhatsApp
</a>
```

No JavaScript intercepts or rewrites these navigations. There are no
`window.open()` calls, no `window.location` assignments, no iframes, and no
WhatsApp/Instagram embed widgets anywhere in the project. `wa.me` redirects to
`api.whatsapp.com` on WhatsApp's own side — the site never constructs that URL.

### `ERR_BLOCKED_BY_RESPONSE`

This error is caused by cross-origin isolation headers on the **opening**
document, not by the link target. `next.config.ts` therefore explicitly sends:

```
Cross-Origin-Opener-Policy: unsafe-none
Cross-Origin-Embedder-Policy: unsafe-none
```

so the site never imposes COOP/COEP on the WhatsApp or Instagram navigation.
If you still see the error in an embedded website-builder preview, it is the
preview's sandbox (which strips popup permissions and makes the new tab inherit
its flags) — open the deployed URL in a normal browser tab to test.
- **Sections copy** — `src/data/content.ts`.

## 7. Notes on accuracy

- No bookings, payments, accounts or database: **all enquiries open WhatsApp
  with a prefilled message; the visitor presses Send themselves.**
- Skiing, snowboarding and guided winter activities are labelled as coordinated
  with **independent operators** and dependent on weather, permissions,
  equipment and seasonal availability.
- Destination copy deliberately contains **no invented prices, opening times,
  route availability or travel durations**.
- No fake testimonials, ratings, awards or certifications.
- Destination plates marked *Illustrative winter scene* are generated imagery
  used only where Ashiq has no photograph of a place on file; everything marked
  *Photograph by Ashiq* is his own work, unedited.

## 8. Accessibility

Semantic landmarks and heading order, skip link, keyboard-operable navigation
and lightbox (Esc / ← / →), visible focus rings, `prefers-reduced-motion`
support (animations, parallax and snowfall all stand down), lazy-loaded
below-the-fold images, and text contrast checked against the palette.
