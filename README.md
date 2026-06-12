# Kaarkhanaa — Interior Design Studio

A premium, production-ready portfolio website for **Kaarkhanaa**, a founder-led interior
design studio by **Aditi Jain**. Editorial, warm-neutral, architecturally-minded design with
subtle motion and a fully responsive layout.

> _Thoughtfully Designed Homes & Offices._

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (route-based code splitting, manual vendor chunks)
- **React Router 7**
- **Tailwind CSS v4** (CSS-first `@theme` config)
- **Framer Motion** (scroll reveals, stagger, page transitions, lightbox)
- **Lucide** icons (+ custom brand glyphs)

No backend, CMS, auth, or e-commerce — all content is local mock data.

## Getting Started

```bash
npm install
npm run dev        # start dev server
npm run build      # generate sitemap + typecheck + production build
npm run preview    # preview the production build
npm run lint       # eslint
npm run sitemap    # regenerate public/sitemap.xml
```

## Project Structure

```text
src/
├── assets/            # static assets
├── components/        # reusable components
│   └── ui/            # primitives (Button, LazyImage, Reveal, icons…)
├── data/              # mock content (site, founder, projects, services, testimonials)
├── hooks/             # useSEO, useScrollToTop
├── layouts/           # RootLayout (navbar + animated outlet + footer)
├── pages/             # Home, About, Projects, ProjectDetail, Services, Contact, NotFound
├── routes/            # lazy route definitions (code splitting)
├── types/             # shared domain types
└── utils/             # images, motion variants, cn
scripts/
└── generate-sitemap.mjs   # runs automatically on `prebuild`
public/
├── favicon.svg        # brand monogram
├── robots.txt
├── sitemap.xml        # generated
└── _redirects         # Netlify SPA fallback
vercel.json            # Vercel SPA rewrite + asset caching
```

## Pages

| Route               | Description                                                        |
| ------------------- | ------------------------------------------------------------------ |
| `/`                 | Hero, stats, featured projects, founder, services, testimonials, CTA |
| `/about`            | Founder story, mission/vision, philosophy, journey, why-choose-us  |
| `/projects`         | Filterable, animated portfolio grid (12 projects)                  |
| `/projects/:slug`   | Gallery + lightbox, goals, challenge/solution, materials, before/after, related |
| `/services`         | 6 detailed services with process, deliverables, timeline           |
| `/contact`          | Validated consultation form, studio details, map placeholder       |

## Design System

Defined in [`src/index.css`](src/index.css) via Tailwind v4 `@theme`:

- **Typography** — Playfair Display (headings) · Inter (body)
- **Palette** — ivory, cream, beige, sand, stone, taupe, clay, charcoal, ink + bronze accent
- **Motion** — shared variants in [`src/utils/motion.ts`](src/utils/motion.ts)

## Performance & SEO

- Lazy-loaded, responsive images with blur-up placeholders and `srcSet`
- Route-based code splitting + manual vendor chunks
- Per-page `<title>`, meta, Open Graph, Twitter, canonical & JSON-LD via `useSEO`
- Organization structured data in `index.html`
- Generated `sitemap.xml` + `robots.txt`
- `prefers-reduced-motion` respected

## Notes

Imagery uses optimized Unsplash URLs as placeholder content — swap the photo IDs in
`src/data/*` for the studio's real photography before launch. The contact form is
front-end only; wire it to an email service or form endpoint when a backend is available.
