# BUNN — Immersive 3D Specialty Coffee Experience

A luxury minimalist specialty coffee portfolio website built with **Next.js**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, and **GSAP ScrollTrigger**.

![BUNN Hero — Single-origin roasted Arabica coffee bean](public/images/hero-bean.jpg)

---

## Highlights

- **Cinematic 3D Hero** — Procedurally sculpted Arabica coffee bean with paired canvas PBR maps (diffuse, bump, roughness), orbiting crimson coffee cherries, floating golden dust motes, pointer parallax, and scroll-linked exit choreography.
- **Scroll-Driven "From Farm to Cup" Journey** — A pinned 6-act scrollytelling experience powered by GSAP ScrollTrigger driving a single Three.js / React Three Fiber diorama without per-frame React re-renders:
  1. **The Branch** — Swaying olive branch, glossy leaves, and ripe crimson cherries
  2. **The Harvest** — Cherries detaching into a sunlit spiral
  3. **Green Origin** — Washed raw green coffee beans in morning light
  4. **The Roast** — Dynamic green → cinnamon → espresso roast shader ramp with drifting volumetric smoke plumes and amber glow
  5. **The Grind** — Swirling cascade of fine ground-coffee particles pouring into a cone
  6. **Extraction** — Sculpted stoneware espresso cup & saucer, golden crema stream, tiger-striped crema swirl, and rising steam
- **Interactive Tasting Menu** — Warm cream editorial gallery featuring **Espresso**, **Milk**, **Cold Brew**, and **Desserts** with functional category filtering, animated hover reveals, and an interactive **Tasting Note Detail Modal** (origin, elevation, recipe, pairing).
- **Editorial Story & Origin Lot Explorer** — Parallax photography paired with an interactive single-origin sensory profile switcher (*Yirgacheffe*, *Huila*, *Antigua*).
- **Responsive & Accessible** — Mobile navigation drawer, stacked editorial journey layout on small screens, full `prefers-reduced-motion` support, and automatic WebGL capability / context-loss fallbacks.
- **Zero Backend Required** — All interactive controls (category filters, origin explorer, tasting modal, fictional reservation form, newsletter dispatch) work entirely client-side.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 + CSS Custom Properties |
| 3D / WebGL | Three.js, React Three Fiber, Drei |
| Motion | GSAP + ScrollTrigger |
| Icons | Lucide React |
| Typography | `Cormorant Garamond` & `DM Sans` (`next/font/google`) |

---

## Visual Identity

- **Espresso Brown** `#2B1912` (deep shadow `#1A0F0A`)
- **Warm Cream** `#F4EBDD`
- **Olive Green** `#414C35`
- **Caramel** `#B47B49`

---

## Project Structure

```text
bunn-coffee/
├── public/images/          # Cohesive local photography (no external hotlinks)
├── src/
│   ├── app/
│   │   ├── globals.css     # Brand tokens, typography, grain texture, motion CSS
│   │   ├── layout.tsx      # Google Fonts & SEO / OpenGraph metadata
│   │   └── page.tsx        # Entry route
│   ├── components/
│   │   ├── CoffeeExperience.tsx
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx / HeroScene.tsx
│   │   ├── JourneySection.tsx / JourneyScene.tsx
│   │   ├── MenuSection.tsx
│   │   ├── StorySection.tsx
│   │   ├── ReservationModal.tsx
│   │   ├── Footer.tsx
│   │   └── WebGLErrorBoundary.tsx
│   ├── data/bunn.ts        # Chapters, menu items, origin lots & fictional studio info
│   ├── hooks/useMotionPreferences.ts
│   └── lib/coffeeGeometry.ts # Procedural 3D geometries & canvas PBR textures
├── next.config.ts
├── vercel.json
└── package.json
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run quality checks
npm run lint
npm run typecheck

# Build for production
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deploying to Vercel

This repository is pre-configured for Vercel (`vercel.json` and Next.js App Router image optimization):

1. Push the repository to GitHub (when approved).
2. Import the project in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the default **Next.js** build command (`npm run build`) and deploy.

---

## Image Credits & Disclaimer

- Hero and journey origin visuals (`hero-bean.jpg`, `journey-branch.jpg`, `journey-harvest.jpg`, `journey-green.jpg`, `journey-roast.jpg`, `journey-grind.jpg`) were custom generated for this project.
- Menu, extraction, and story editorial photography is sourced from free-to-use photographs on [Pexels](https://www.pexels.com/) and stored locally under `public/images/` for fast, reliable loading.
- **Note:** This is a creative portfolio project. The studio address, phone number, email, prices, newsletter signup, and reservation booking are fictional.
