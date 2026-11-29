# CETAKIN Homepage Design — Phase 2

## Files created and changed

**Changed**
- `src/pages/index.astro` — rebuilt the homepage with the hero, category directory, print-service information, editorial cards, practical guides, CTA, about section, and footer.
- `src/components/SiteHeader.astro` — added the full desktop navigation, working native mobile menu, and category CTA.
- `src/styles/global.css` — applied the CETAKIN color tokens and global image/accessibility-friendly styles without changing Astro or Tailwind configuration.

**Created**
- `src/components/ArticleCard.astro` — reusable, typed editorial card.
- `src/content/articles.ts` — typed article-preview content used by the homepage.
- `public/images/hero-print-studio.svg` — locally authored, lightweight vector illustration with declared dimensions and descriptive alt text.
- `Homepage_Design.md` — this implementation report.

## Components and content

- `BaseLayout` continues to provide page metadata and SEO tags; the homepage passes its title and description through the existing layout.
- `SiteHeader` provides desktop links and a keyboard-operable mobile menu that closes after selecting a destination.
- `ArticleCard` renders previews from `src/content/articles.ts`; each card links to its corresponding on-page guide.
- The homepage covers screen printing, digital printing, offset printing, merchandise, promotional products, print preparation, and platform information.
- Article previews are CETAKIN educational content; no fictional authors, testimonials, providers, or contact details are presented.
- Phase 3 replaces the Phase 2 `src/content/articles.ts` preview data with the Astro Content Layer collection documented in the project README.

## Validation

- `npm.cmd run build` — passed; Astro check reported **0 errors, 0 warnings, 0 hints**, and the static build generated one page.
- Browser checks at **320, 360, 768, and 1440 px** found no horizontal overflow.
- Confirmed all **36 internal anchor links** have destinations, the hero illustration loads, and the mobile menu opens and closes on navigation.
- No dependencies or Astro/Tailwind configuration were changed.

## Run locally

```sh
npm.cmd run dev
```

Open `http://localhost:4321/` in a browser.
