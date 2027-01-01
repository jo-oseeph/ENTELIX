# Technical SEO & Codebase Standards — Entelix Technologies

**Framework:** Next.js `16.4.6` (App Router, Turbopack, Static/SSG prerendering)  
**Canonical Origin:** `https://entelix.co.ke`

---

## 1. Redirects & Broken Route Fixes (`next.config.mjs`)

### Current Issue
`next.config.mjs` defines 6 permanent (`308`) redirects, 3 of which point to deleted `/services/[slug]` routes:
- `/cloud-solutions` → `/services/custom-software` ❌ (404)
- `/software-development` → `/services/custom-software` ❌ (404)
- `/web-development` → `/services/web-applications` ❌ (404)

### Required Standard
Update all 3 destinations to `/services`:
```js
{ source: "/cloud-solutions", destination: "/services", permanent: true },
{ source: "/software-development", destination: "/services", permanent: true },
{ source: "/web-development", destination: "/services", permanent: true },
```
Also ensure trailing-slash consistency (Next.js default strips trailing slashes via `308` redirect) and enforce HTTPS + non-`www` (`https://entelix.co.ke`) at the hosting/DNS edge (Vercel / Cloudflare).

---

## 2. Metadata & Title Template Standards (`src/app/layout.tsx` & `src/lib/seo.ts`)

### Current Issue
- `src/app/layout.tsx` defines `title.template: "%s | Entelix Technologies"`.
- `src/app/page.tsx` calls `buildMetadata({ title: "${siteConfig.name} - ${siteConfig.tagline}" })`, which gets wrapped by `title.template` into:
  `Entelix Technologies - We Build High-Performance Digital Solutions. | Entelix Technologies`
- `buildMetadata()` in `src/lib/seo.ts` also appends `| ${siteConfig.name}` unconditionally in `openGraph.title` and `twitter.title`, duplicating the brand name on `/`.

### Recommended Standard for `src/lib/seo.ts`
Support an optional `absoluteTitle?: boolean` flag in `buildMetadata()`:
- When `absoluteTitle: true` (used on `/`), return `title: { absolute: title }` and set `openGraph.title` and `twitter.title` to `title` directly without appending `| Entelix Technologies`.
- When `absoluteTitle` is omitted/false (all subpages), return `title` (which `layout.tsx` formats via `%s | Entelix Technologies`) and set `openGraph.title` / `twitter.title` to `${title} | ${siteConfig.name}`.
- Explicitly include `images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: ... }]` in `openGraph` and `twitter` so social crawlers (WhatsApp, LinkedIn, X/Twitter, Slack) always resolve the `1200×630` card cleanly.

---

## 3. Structured Data (JSON-LD) Architecture (`src/lib/seo.ts`)

| Route(s) | Current Schema | Recommended Schema |
| :--- | :--- | :--- |
| Global (`layout.tsx`) | `Organization`, `WebSite` | Keep `Organization` + `WebSite`, add `ProfessionalService` (`LocalBusiness` subtype for Nairobi, KE, hours `Mo-Fr 08:00-18:00`, `areaServed: "KE"`) |
| `/` (`src/app/page.tsx`) | `FAQPage` | Keep `FAQPage` |
| `/services` | `BreadcrumbList` | Add `ItemList` of `Service` items (`Custom Software Development`, `Web Applications`, `Mobile Applications`, `AI Integrations`) |
| `/products` | `BreadcrumbList` | Add `ItemList` of `SoftwareApplication` items |
| `/products/[slug]` | `BreadcrumbList` | Add `SoftwareApplication` (`name`, `applicationCategory: "BusinessApplication"`, `operatingSystem`, `url`, `offers` if applicable) + optional `FAQPage` |
| `/portfolio` | `BreadcrumbList` | Add `CollectionPage` / `ItemList` of `CreativeWork` / `SoftwareApplication` builds |
| `/about` | `BreadcrumbList` | Add `AboutPage` |
| `/contact` | `BreadcrumbList` | Add `ContactPage` |

**Validation Requirement:** Every JSON-LD block must be validated with Google Rich Results Test and Schema.org Validator after implementation; never include unverified ratings, review counts, or prices.

---

## 4. Crawling, Indexing & Sitemap (`src/app/robots.ts` & `src/app/sitemap.ts`)

- **`robots.ts`:** Keep `Allow: /` and `Disallow: ["/api/", "/admin/"]` with `sitemap: https://entelix.co.ke/sitemap.xml`.
- **`sitemap.ts`:** Currently outputs all `10` public indexable routes (`/`, `/products`, `/products/entelix-pos`, `/products/entelwork`, `/portfolio`, `/services`, `/about`, `/contact`, `/privacy`, `/terms`). Keep `sitemap.ts` strictly synchronized with live routes (already cleaned of `/services/[slug]`).
- **Non-public / Utility Routes:** No `/admin`, `/dashboard`, or `/api` routes currently exist; any future private routes must be `noindex` + disallowed in `robots.ts`.

---

## 5. Rendering, Core Web Vitals & Image SEO

1. **LCP Optimization (`src/components/home/Hero.tsx`):**
   - **Issue:** `motion.h1` and `motion.p` start at `opacity: 0` on initial mount (`initial={{ opacity: 0, y: 20 }}`), delaying LCP paint on mobile devices until JS hydration runs.
   - **Fix:** Render `<h1>` visible immediately (`initial={false}` or subtle CSS/transform without `opacity: 0` on the LCP element) while keeping animations on secondary elements.
2. **SSR HTML Completeness (`src/components/home/ServicesSection.tsx` & `PortfolioGrid.tsx`):**
   - Ensure all 4 service descriptions are rendered in the SSR HTML (either visually in a clean layout or accessible accordion/list) rather than hiding 3 of 4 behind `useState`.
   - Surface concise project descriptions/categories in `PortfolioGrid.tsx` so `/portfolio` has rich, crawlable text.
3. **Image SEO & Diversity:**
   - Replace duplicate `/hero2.jpg` usage in `src/components/home/AboutSection.tsx` with a distinct workspace/engineering photo so `Hero.tsx`, `AboutSection.tsx`, and `/about` don't share the exact same asset.
   - Maintain descriptive, keyword-natural `alt` attributes (`"Entelix POS offline retail dashboard"`, `"CYBEX AI Cybersecurity Platform built by Entelix Technologies"`), explicit `sizes` props on `next/image` `fill` images, and WebP format (`public/projects/*.webp`).
4. **Canonical URLs:**
   - Every indexable page calls `buildMetadata({ ..., path })`, which sets `alternates.canonical` using `siteConfig.domain`. Keep `metadataBase: new URL(siteConfig.domain)` in `layout.tsx`.
