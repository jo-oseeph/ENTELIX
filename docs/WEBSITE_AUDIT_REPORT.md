# Entelix Technologies — Website Codebase Audit, Optimization & SEO Report

**Audit Date:** December 16, 2026  
**Framework:** Next.js `16.4.6` (App Router, Turbopack), React `19.1.1`, TypeScript `5.7.3`, Tailwind CSS `4.1.16`, Framer Motion `12.38.0`  
**Canonical Domain (`siteConfig.domain`):** `https://entelix.co.ke`

---

## 1. Executive Summary

- **Overall Condition:** Clean, modern, and well-structured Next.js App Router application (`16` prerendered static/SSG routes).
- **Production Readiness:** **Ready for production** after the fixes implemented during this audit (broken ESLint config & `next lint` script fixed, unused root/public/component files removed, HTTP security headers added in `next.config.mjs`, homepage portfolio SEO context surfaced, and `FloatingWhatsApp` centralized).
- **Major Findings Resolved:**
  1. `npm run lint` was broken in Next.js 16 (`next lint` treated `lint` as a directory, and `eslint.config.js` threw `TypeError: Converting circular structure to JSON` via `FlatCompat`).
  2. Unused files remained in the repository (`temp-cra-app/`, `tatus -sb`, `public/logojpeg.jpg`, `src/components/home/AboutSection.tsx`).
  3. `next.config.mjs` lacked HTTP security response headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
  4. `Navbar.tsx` had 2 `react-hooks/set-state-in-effect` ESLint errors and `postcss.config.mjs` had 1 anonymous-default-export warning.
- **Most Important Remaining Actions:**
  1. Replace the 3 placeholder testimonials in `src/components/home/TestimonialsSection.tsx` with verified client quotes before marketing launch.
  2. Run `npm audit` on a network without local TLS certificate interception and run a live Lighthouse audit against the deployed `https://entelix.co.ke` URL.

---

## 2. Audit Results

| Category | Status | Findings |
| :--- | :--- | :--- |
| **Code quality** | **PASS** | `npx tsc --noEmit` exits `0`; `npm run lint` (`eslint .`) now exits `0` with 0 errors and 0 warnings after fixing `eslint.config.js`, `Navbar.tsx`, and `postcss.config.mjs`. |
| **Project structure** | **PASS** | Clean separation across `src/app/`, `src/components/{home,portfolio,contact,ui}/`, `src/data/`, and `src/lib/`. Unused `temp-cra-app/`, `tatus -sb`, `public/logojpeg.jpg`, and `AboutSection.tsx` removed. |
| **Broken links** | **PASS** | All internal routes (`/`, `/products`, `/products/entelix-pos`, `/products/entelwork`, `/portfolio`, `/services`, `/about`, `/contact`, `/privacy`, `/terms`) and system routes (`/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/opengraph-image`) return HTTP `200`. Legacy redirects (`/cloud-solutions`, `/software-development`, `/web-development`, `/graphic-design`, `/website-management`, `/pricing`) resolve cleanly (`308` -> `200`). |
| **Functionality** | **PASS** | Mobile accordion & desktop split showcase in `ServicesSection`, `ContactForm` WhatsApp (`254719238337`) handoff + `formsubmit.co` backup, `HomeFAQ` accordion, and `Navbar` mobile drawer all verified cleanly. |
| **Performance** | **PASS (Build) / NOT VERIFIED (Lighthouse)** | All 16 routes prerender as static/SSG HTML; `next/font/google` uses `display: "swap"`; project images are WebP with explicit `sizes`; Hero `<h1>` paints at `opacity: 0.01` immediately. Live Lighthouse scores were not executed in this terminal environment. |
| **Security** | **PASS (Headers) / NOT VERIFIED (`npm audit`)** | Added `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` in `next.config.mjs` and verified live HTTP headers. No exposed secrets or `.env` files committed. `npm audit` failed due to local TLS certificate interception (`unable to verify the first certificate`). |
| **SEO** | **PASS** | Unique titles & descriptions via `buildMetadata()`, canonical URLs, `sitemap.xml`, `robots.txt`, `opengraph-image`, and JSON-LD (`Organization`, `WebSite`, `ProfessionalService`, `SoftwareApplication`, `Service` `ItemList`, `CollectionPage`, `AboutPage`, `ContactPage`, `FAQPage`, `BreadcrumbList`). |
| **Accessibility** | **PASS** | Semantic landmarks (`<header>`, `<main>`, `<footer>`), single `<h1>` per page, `sr-only` labels for brand wordmarks and portfolio context, `aria-expanded` on toggles, and `focus-visible:ring-2` added to `FloatingWhatsApp`. |
| **Mobile responsiveness** | **PASS** | Responsive grids, mobile full-bleed Hero with dark overlay, inline `ServicesSection` accordion on `< lg`, and compact mobile Navbar wordmark verified in code. |
| **Production readiness** | **PASS** | `npm run build`, `npm run lint`, `tsc --noEmit`, and `next start` live route + header probes all pass cleanly. |

---

## 3. Issues Identified

| # | Description | Severity | Affected File(s) | Impact | Correction & Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `npm run lint` failed (`next lint` treated `lint` as a directory in Next.js 16) and `eslint.config.js` crashed with `Converting circular structure to JSON`. | **High** | `package.json`, `eslint.config.js` | Blocked automated linting in CI/local dev. | **Fixed:** Switched `package.json` `"lint"` to `"eslint ."` and updated `eslint.config.js` to native flat config imports (`eslint-config-next/core-web-vitals`, `eslint-config-next/typescript`). |
| 2 | `Navbar.tsx` called `setState` synchronously inside `useEffect` (`react-hooks/set-state-in-effect`). | **Medium** | `src/components/Navbar.tsx` | Cascading render warning/error under React 19 ESLint rules. | **Fixed:** Replaced pathname `useEffect` with render-time state sync and wrapped initial scroll check in `requestAnimationFrame`. |
| 3 | Unused files & scratch directory left in repo (`temp-cra-app/`, `tatus -sb`, `public/logojpeg.jpg`, `src/components/home/AboutSection.tsx`). | **Medium** | Root, `public/`, `src/components/home/`, `src/app/page.tsx` | Cluttered repository and triggered lint warning in `temp-cra-app/`. | **Fixed:** Deleted all 4 unused items and removed commented `AboutSection` references from `src/app/page.tsx`. |
| 4 | Missing HTTP security headers in Next.js config. | **Medium** | `next.config.mjs` | Missing clickjacking, MIME-sniffing, referrer, and permissions protections. | **Fixed:** Added `headers()` returning `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`. |
| 5 | `FloatingWhatsApp.tsx` hardcoded phone number and lacked `focus-visible` ring. | **Low** | `src/components/FloatingWhatsApp.tsx` | Duplicated contact config and reduced keyboard focus visibility. | **Fixed:** Used `siteConfig.socials.whatsapp(...)` and added `focus-visible:ring-2`. |
| 6 | `PortfolioSection.tsx` on `/` omitted `project.category` and `project.description` from DOM. | **Low** | `src/components/home/PortfolioSection.tsx` | Homepage missed crawlable project context present on `/portfolio`. | **Fixed:** Added `sr-only` category/description and enriched image `alt` attributes. |
| 7 | `TestimonialsSection.tsx` currently contains placeholder quotes (`David Kamau`, `Grace Wanjiku`, `Brian Ochieng`). | **High (Content)** | `src/components/home/TestimonialsSection.tsx` | Placeholder testimonials must be replaced with real client quotes before public marketing push. | **Open (User Content Required):** Marked with `// TODO` in code. |
| 8 | `npm audit` could not reach npm registry due to local TLS proxy (`unable to verify the first certificate`). | **Low** | Environment / Network | Dependency CVE status unverified locally. | **Open (`NOT VERIFIED`):** Run `npm audit` in CI or production network. |

---

## 4. Changes Implemented

- **Modified Files:**
  - `package.json`: Updated `"lint"` script from `"next lint"` to `"eslint ."`.
  - `eslint.config.js`: Migrated from `FlatCompat` to native ESLint 9 `defineConfig` with `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
  - `postcss.config.mjs`: Named default export (`postcssConfig`) to resolve `import/no-anonymous-default-export`.
  - `next.config.mjs`: Added `async headers()` with security headers for `/(.*)`.
  - `src/components/Navbar.tsx`: Fixed React 19 `set-state-in-effect` errors.
  - `src/components/FloatingWhatsApp.tsx`: Centralized WhatsApp URL via `siteConfig.socials.whatsapp()` and added `focus-visible` ring.
  - `src/components/home/PortfolioSection.tsx`: Added `sr-only` category/description and descriptive `alt` text.
  - `src/app/page.tsx`: Removed commented `AboutSection` import/JSX.
- **Created Files:**
  - `docs/WEBSITE_AUDIT_REPORT.md` (this report).
  - *(Earlier in SEO blueprint phase)* `docs/seo/{SEO_AUDIT,SEO_STRATEGY,PAGE_SEO_PLAN,TECHNICAL_SEO,SEO_IMPLEMENTATION_ROADMAP}.md`.
- **Deleted Files:**
  - `temp-cra-app/` (unused CRA template directory)
  - `tatus -sb` (accidental git-status output file)
  - `public/logojpeg.jpg` (unused source logo superseded by `favicon.png`)
  - `src/components/home/AboutSection.tsx` (unused component)
- **Dependencies Added / Removed:** None during this audit pass (`react-icons` was added earlier for `TechStackSection`).

---

## 5. SEO Strategy and Keyword Research

> **Note:** Search volumes and keyword difficulty metrics are not fabricated; keyword targets below follow Entelix Technologies' approved positioning across Kenya (`src/data/{services,products,projects,site}.ts`).

| Page | Primary Keyword | Supporting Keywords | Search Intent |
| :--- | :--- | :--- | :--- |
| `/` | `software development company Kenya` | `custom software development Kenya`, `technology solutions for businesses` | Commercial / Navigational |
| `/services` | `software development services Kenya` | `web development services`, `mobile app development`, `AI integration services` | Commercial Investigation |
| `/products` | `business software solutions Kenya` | `business applications`, `retail software`, `workforce management software` | Commercial Overview |
| `/products/entelix-pos` | `POS software Kenya` | `retail POS system`, `inventory management software`, `multi-branch POS` *(In Development)* | Product Evaluation |
| `/products/entelwork` | `leave management software Kenya` | `employee leave management system`, `staff leave tracking software` | Product Evaluation |
| `/portfolio` | `custom software development projects` | `web application projects`, `software development case studies` | Commercial Validation |
| `/about` | `Entelix Technologies` | `Entelix software development`, `Entelix Technologies Kenya` | Informational / Brand Trust |
| `/contact` | No dedicated primary keyword | `Contact details`, `request a software development quote` | Transactional |

**Content & Local SEO Strategy:**
- Maintain strict entity consistency (`Entelix Technologies`, `Kenya`, `+254 719 238 337`, `info@entelix.co.ke`) across `ProfessionalService` JSON-LD, `Footer`, `/contact`, and Google Business Profile without implying an unverified physical Nairobi street office.
- Future Phase 5 growth: add `/insights` articles covering practical topics tied to real builds (e.g., *Custom Software vs. Off-the-Shelf Templates for Growing Kenyan Businesses*, *Multi-Branch Retail Inventory Control in Kenya*).

---

## 6. Performance Results

- **Production Build Verification (`npm run build`):**
  - `next build` (Next.js `16.4.6` Turbopack): Exit code `0` (`Compiled successfully in 2.8s`, `TypeScript in 5.5s`, `16/16` static/SSG pages generated in `2.2s`).
- **Lint & Type Verification:**
  - `npm run lint` (`eslint .`): Exit code `0` (`0` errors, `0` warnings).
  - `npx tsc --noEmit`: Exit code `0`.
- **Lighthouse & Live Core Web Vitals:** **NOT VERIFIED** in this environment (no headless Lighthouse CLI run was executed against the deployed production domain).

---

## 7. Outstanding Issues

1. **Placeholder Testimonials (`src/components/home/TestimonialsSection.tsx`):** Replace dummy quotes (`David Kamau`, `Grace Wanjiku`, `Brian Ochieng`) with verified client quotes before marketing launch.
2. **Dependency Vulnerability Audit (`npm audit`):** Could not connect to `registry.npmjs.org` locally due to TLS certificate interception (`unable to verify the first certificate`).
3. **External Production Setup:** HTTPS/non-`www` canonical redirect (`www.entelix.co.ke` -> `https://entelix.co.ke`), Google Search Console sitemap submission (`https://entelix.co.ke/sitemap.xml`), and Google Business Profile verification.

---

## 8. Recommendations and Action Plan

- **Immediate (Before Public Launch):**
  - Replace the 3 placeholder testimonials in `src/components/home/TestimonialsSection.tsx` with real client quotes (or temporarily hide `TestimonialsSection` until collected).
  - Run `npm audit` in CI or on an unrestricted network to verify zero critical/high CVEs.
- **Short-Term (First 2 Weeks Post-Deploy):**
  - Run Google Lighthouse & PageSpeed Insights on `https://entelix.co.ke` (mobile + desktop) to record baseline LCP, INP, and CLS.
  - Submit `https://entelix.co.ke/sitemap.xml` to Google Search Console and validate JSON-LD via Google Rich Results Test.
  - Set up Google Business Profile for **Entelix Technologies** (Kenya).
- **Long-Term (Ongoing Growth):**
  - Update **Entelix POS** (`src/data/products.ts`) when M-Pesa STK Push and offline sync ship to production.
  - Publish high-intent technical guides/case studies under `/insights` once Search Console data shows initial query impressions.

---

## 9. Final Assessment

- **Ready for Production:** **Yes** (with the explicit caveat to replace the placeholder testimonials in `TestimonialsSection.tsx` before public promotion).
- **Technically Sound:** **Yes** (`tsc --noEmit`, `eslint .`, and `next build` all exit `0`; all 14 probed routes/assets return HTTP `200`).
- **SEO-Ready:** **Yes** (clean metadata, canonicals, sitemap, robots, and comprehensive Schema.org JSON-LD).
- **Maintainable:** **Yes** (unused scratch files removed, clean component structure, consistent TypeScript data modules).
- **Optimized for Performance:** **Structurally Yes** (static/SSG prerendering, `next/font` swap, WebP assets, and security headers verified; live Lighthouse score remains to be measured on production hosting).
