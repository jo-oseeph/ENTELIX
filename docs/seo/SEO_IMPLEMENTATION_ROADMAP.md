# Prioritized SEO Implementation Roadmap — Entelix Technologies

All tasks below are organized into 5 phased milestones based strictly on the audited codebase. **No application files have been modified yet.**

---

## Phase 1: Critical SEO Fixes (Indexing, Redirects & Title Integrity)

| Task | Why It Matters | Affected Files / Routes | Priority | Expected Outcome | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1.1 Fix broken legacy redirects** | `/cloud-solutions`, `/software-development`, and `/web-development` currently redirect to deleted `/services/[slug]` routes (404). | `next.config.mjs` (L11–35) | **Critical** | All 6 legacy redirects resolve cleanly (`308` → `200` on `/services` or `/contact`). | None |
| **1.2 Fix Homepage duplicate brand title & OG title** | `layout.tsx` `title.template` duplicates `Entelix Technologies` on `/` (`89` chars). | `src/lib/seo.ts`, `src/app/page.tsx` | **Critical** | Clean `<title>` (`~55–65` chars) and `og:title` on `/` with zero brand duplication. | None |
| **1.3 Add `<h1>` and intro header to `/products`** | `/products` currently starts at `<h2>`, violating semantic heading hierarchy. | `src/app/products/page.tsx` | **High** | Clear `<h1>` targeting `business management software Kenya` and distinct value from `/`. | None |
| **1.4 Unblock Hero `<h1>` LCP paint** | `initial={{ opacity: 0 }}` on Hero `<h1>` delays mobile LCP until React hydration. | `src/components/home/Hero.tsx` | **High** | Immediate above-the-fold text paint and improved mobile Core Web Vitals (LCP). | None |

---

## Phase 2: On-Page SEO Optimization

| Task | Why It Matters | Affected Files / Routes | Priority | Expected Outcome | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **2.1 Apply optimized titles & meta descriptions across all routes** | Aligns every route with distinct search intent and `140–158` char descriptions per `PAGE_SEO_PLAN.md`. | `src/app/page.tsx`, `about/page.tsx`, `services/page.tsx`, `portfolio/page.tsx`, `products/page.tsx`, `products/[slug]/page.tsx`, `contact/page.tsx` | **High** | Higher SERP click-through rate (CTR) and zero keyword cannibalization. | Task 1.2 |
| **2.2 Surface crawlable project context on `/portfolio`** | `projects.ts` has rich `description`, `category`, and `highlights` not rendered in the DOM. | `src/components/portfolio/PortfolioGrid.tsx` | **Medium** | Search engines index industry and technology terms across all 10 live builds. | None |
| **2.3 Add live portal links & product FAQs on `/products/[slug]`** | Connects `/products/entelix-pos` and `/products/entelwork` to `entelpos.entelix.co.ke` / `entelwork.entelix.co.ke` and answers buyer objections. | `src/data/products.ts`, `src/app/products/[slug]/page.tsx` | **Medium** | Stronger transactional conversion path and long-tail FAQ keyword coverage. | None |
| **2.4 Diversify Home `AboutSection` image** | `/hero2.jpg` is currently reused in `Hero.tsx`, `AboutSection.tsx`, and `/about`. | `src/components/home/AboutSection.tsx`, `public/` | **Low** | Distinct visual storytelling and unique image `alt` indexing. | New image asset |

---

## Phase 3: Technical SEO Improvements

| Task | Why It Matters | Affected Files / Routes | Priority | Expected Outcome | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **3.1 Expand JSON-LD helpers in `src/lib/seo.ts`** | Adds `localBusinessJsonLd` (`ProfessionalService`), `softwareApplicationJsonLd`, `serviceListJsonLd`, `aboutPageJsonLd`, and `contactPageJsonLd`. | `src/lib/seo.ts`, `layout.tsx`, `services/page.tsx`, `products/[slug]/page.tsx`, `about/page.tsx`, `contact/page.tsx` | **High** | Richer entity graph linking Entelix Technologies, Nairobi location, services, and products. | None |
| **3.2 Explicit `openGraph.images` & `twitter.images` in `buildMetadata()`** | Guarantees consistent `1200×630` social share previews across WhatsApp, LinkedIn, and X. | `src/lib/seo.ts` | **Medium** | Reliable social card rendering on every route. | None |
| **3.3 Make all 4 services crawlable in SSR HTML on `/`** | `ServicesSection` currently hides 3 of 4 services behind `useState` tabs. | `src/components/home/ServicesSection.tsx` | **Medium** | Full service descriptions indexed directly from the homepage HTML. | None |

---

## Phase 4: Content & Local SEO Optimization

| Task | Why It Matters | Affected Files / Routes | Priority | Expected Outcome | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **4.1 Add lightweight "How We Deliver" / FAQ block on `/services`** | Since `/services/[slug]` was removed, `/services` carries all commercial service search intent. | `src/app/services/page.tsx`, `src/data/faqs.ts` | **Medium** | Better topical depth for custom software, web, mobile, and AI queries in Kenya. | None |
| **4.2 Google Business Profile & external NAP alignment** | Captures local Nairobi map-pack & brand searches (`Entelix Technologies Nairobi`). | External (Google Business Profile) + `src/data/site.ts` | **High** | Verified local entity presence matching `Nairobi, Kenya`, `+254 719 238 337`, `info@entelix.co.ke`. | Live production domain |

---

## Phase 5: Continuous SEO Growth (Post-Launch)

| Task | Why It Matters | Affected Files / Routes | Priority | Expected Outcome | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **5.1 Connect Google Search Console & GA4 / Vercel Analytics** | Measures actual impressions, clicks, indexing coverage, and Core Web Vitals. | `src/app/layout.tsx` (optional analytics), external GSC | **High** | Data-driven iteration based on real search queries instead of guesswork. | Production deployment |
| **5.2 Launch `/insights` (Technical Guides & Case Studies)** | Targets informational & mid-funnel queries (M-Pesa Daraja integration, offline POS in Kenya, custom software ROI). | New `src/app/insights/` route | **Low** (Post-Phase 4) | Compounding organic traffic feeding `/services` and `/products/[slug]`. | Phase 1–4 complete |

---

## Next Step
Review these 5 documents in `/docs/seo/`. Once approved, we can begin implementing **Phase 1 (Critical SEO Fixes)** and **Phase 3.1 (Structured Data)** cleanly with full build & route verification.
