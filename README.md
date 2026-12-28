# BUNN — Specialty Coffee & Roastery

A cinematic specialty coffee website built around a continuous photographic journey from coffee cherry to espresso.

**Live demo:** https://bunn-coffee-ivory.vercel.app

**GitHub:** https://github.com/joudkattaa/bunn-coffee

## Features

- Seven scroll-driven scenes with smooth camera movement, photographic transitions, roasting atmosphere and subtle espresso steam.
- A café menu with category filters, tasting notes, product photography and detail dialogs.
- An origin selector covering Ethiopia, Colombia and Guatemala.
- Responsive desktop and mobile layouts, mobile navigation and an espresso photograph composed for each screen size.
- Reduced-motion presentation and a photographic fallback when WebGL is unavailable.
- Local image assets, optimized Next.js images, page metadata and Open Graph preview.

## Screenshots

![BUNN desktop coffee journey](docs/screenshots/desktop.png)
![Café menu](docs/screenshots/menu.png)
<img src="docs/screenshots/mobile.png" alt="BUNN espresso scene on mobile" width="300" />

## Technologies

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Three.js, React Three Fiber, GSAP ScrollTrigger and Lucide icons. Cormorant Garamond and DM Sans are loaded through `next/font`.

## Run locally

Requires Node.js 22 LTS or newer and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No API keys or backend services are required. The first build needs internet access to download Google Fonts.

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

`NEXT_PUBLIC_SITE_URL` can optionally set the canonical site origin; it defaults to `https://bunn-coffee-ivory.vercel.app`.

## Project structure

- `src/components/CinemaExperience.tsx`: scene copy, scroll timeline, controls and accessible fallback.
- `src/components/CinemaEngine.tsx`: photographic WebGL renderer and atmospheric animation.
- `src/components/MenuSection.tsx`: menu filters and tasting details.
- `src/data/bunn.ts`: menu, origin and café data.
- `public/images/`: locally served photography.
- `src/app/globals.css`: brand palette, typography and responsive layouts.

## Deployment

Configured for Vercel's free Hobby plan using the Next.js preset. Install with `npm ci` and build with `npm run build`; no paid add-ons are required.

## Demonstration and imagery

BUNN is a fictional café demonstration. Prices, contact details, reservations and newsletter confirmations are illustrative. Forms validate locally; they do not send emails or create real bookings.

Journey imagery and the final espresso photograph include AI-generated visuals created for this project. Existing menu and café photography is stored locally; the original project credits Pexels as its source. Generated visuals are presented as brand imagery, not documentary photographs of a real café.
