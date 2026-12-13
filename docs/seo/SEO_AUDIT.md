# Comprehensive SEO Audit — Entelix Technologies

**Audit Date:** December 10, 2026  
**Codebase:** `entelix-web` (Next.js `16.4.6` App Router, React `19`, Tailwind CSS `4`, Framer Motion)  
**Production Domain (`siteConfig.domain`):** `https://entelix.co.ke`  
**Target Market:** Nairobi, Kenya & East Africa (with global custom engineering reach)

---

## 1. Application Context & Architecture Summary

Entelix Technologies is a software engineering agency and proprietary software product company founded in 2024 and based in Nairobi, Kenya (`src/data/site.ts`). Its core business model spans two pillars:

1. **Custom Engineering Services (`src/data/services.ts`):**
   - Custom Software Development (`custom-software`)
   - Web Applications (`web-applications`)
   - Mobile Applications (`mobile-applications`)
   - AI Integrations (`ai-integrations`)
2. **Proprietary SaaS / Business Products (`src/data/products.ts`):**
   - **Entelix POS** (`entelix-pos`, hosted at `https://entelpos.entelix.co.ke`) — Offline-first retail POS & multi-branch inventory platform with Daraja M-Pesa STK push.
   - **Entelwork** (`entelwork`, hosted at `https://entelwork.entelix.co.ke`) — Workforce scheduling, shift planning, and leave governance platform.
3. **Production Client Portfolio (`src/data/projects.ts`):**
   - 10 documented projects across AI/Cybersecurity (`CYBEX`), Digital Marketplace (`MoiHub`), Enterprise Commerce (`Calwiz Tech`), E-Commerce (`Kipawa Store`), FinTech/Logistics (`JengaSafi`), IoT (`Smart Home`), E-Waste (`E-Cycle`), Solar/EV (`Electrify`), Booking (`Luxury Spa`), and Real Estate (`Prime Estates`).

### Public Routes Audited (`16` static/SSG routes in `next build`)
- `/` (`src/app/page.tsx`)
- `/products` (`src/app/products/page.tsx`)
- `/products/entelix-pos` (`src/app/products/[slug]/page.tsx`)
- `/products/entelwork` (`src/app/products/[slug]/page.tsx`)
- `/portfolio` (`src/app/portfolio/page.tsx`)
- `/services` (`src/app/services/page.tsx`)
- `/about` (`src/app/about/page.tsx`)
- `/contact` (`src/app/contact/page.tsx`)
- `/privacy` (`src/app/(legal)/privacy/page.tsx`)
- `/terms` (`src/app/(legal)/terms/page.tsx`)
- System routes: `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/opengraph-image`, `/_not-found`

---

## 2. Critical & High-Impact Audit Findings

### A. Technical SEO Findings

| Severity | Finding | Location in Codebase | Impact |
| :--- | :--- | :--- | :--- |
| **Critical** | **3 permanent redirects point to deleted 404 routes.** `/cloud-solutions`, `/software-development`, and `/web-development` redirect to `/services/custom-software` and `/services/web-applications`, which were removed when `/services/[slug]` was deleted. | `next.config.mjs` (L11–35) | Crawlers and users hitting legacy URLs receive a `308` redirect into a `404` page, wasting crawl budget and losing link equity. |
| **Critical** | **Homepage `<title>` duplicates the brand name.** `src/app/page.tsx` passes `${siteConfig.name} - ${siteConfig.tagline}` to `buildMetadata()`, and `layout.tsx` applies `title.template: "%s | Entelix Technologies"`. | `src/app/page.tsx` (L16), `src/app/layout.tsx` (L33) | Renders `Entelix Technologies - We Build High-Performance Digital Solutions. | Entelix Technologies` (89 chars, truncated in SERPs). |
| **High** | **`/products` page has NO `<h1>` tag.** `src/app/products/page.tsx` renders `<ProductsSection />` directly, whose `SectionHeader` outputs an `<h2>`. | `src/app/products/page.tsx` (L20–28), `src/components/home/ProductsSection.tsx` (L20) | Weakens semantic hierarchy and primary topic signal for `/products`. |
| **High** | **Above-the-fold Hero `<h1>` starts at `opacity: 0` on initial paint.** `Hero.tsx` animates `motion.h1` from `initial={{ opacity: 0, y: 20 }}` on mount. | `src/components/home/Hero.tsx` (L24–28) | Delays Largest Contentful Paint (LCP) on mobile (where the desktop hero image is `hidden lg:block`) until JS hydration completes. |
| **High** | **Rich portfolio & service data is omitted from rendered HTML.** `projects.ts` has `description`, `category`, `technologies`, and `highlights`, but `PortfolioGrid.tsx` and `PortfolioSection.tsx` only render `title`, `company`, and image. `ServicesSection.tsx` on `/` uses `useState` so 3 of 4 services' deliverables are absent from initial SSR HTML. | `src/components/portfolio/PortfolioGrid.tsx`, `src/components/home/ServicesSection.tsx` (L25–145) | Search crawlers miss valuable domain keywords (M-Pesa, React, Next.js, cybersecurity, logistics, inventory) and case-study context. |
| **Medium** | **Missing `LocalBusiness` / `ProfessionalService` & `SoftwareApplication` schemas.** `layout.tsx` outputs `Organization` and `WebSite`, `/` outputs `FAQPage`, and subpages output `BreadcrumbList`. | `src/lib/seo.ts`, `src/app/products/[slug]/page.tsx`, `src/app/services/page.tsx` | Misses rich-result eligibility for software products and local Nairobi/Kenya business signals. |
| **Medium** | **`buildMetadata()` does not set `openGraph.images` / `twitter.images` explicitly** and `og:title` on `/` duplicates brand name via `buildMetadata` + `siteConfig.name`. | `src/lib/seo.ts` (L21–33) | Suboptimal social preview titles on `/` and reliance on root `opengraph-image.tsx` fallback without per-page alt/image control. |
| **Low** | **`robots.ts` disallows `/api/` and `/admin/`** even though neither route exists in `src/app/`. | `src/app/robots.ts` (L10) | Benign, but should be kept clean or aligned with any future endpoints. |

---

## 3. On-Page & Content SEO Findings

### 1. Home Page (`/`)
- **Current Title:** `Entelix Technologies - We Build High-Performance Digital Solutions. | Entelix Technologies` (brand duplication).
- **Current H1:** `We Build High-Performance Digital Solutions.` — clean UX, but lacks explicit commercial keywords (`Custom Software`, `Web & Mobile Apps`, `Kenya`).
- **Heading & Content Structure:** Good section coverage (`Hero`, `ProductsSection`, `PortfolioSection`, `ServicesSection`, `AboutSection`, `WhyPartnerSection`, `OurApproach`, `ContactCTA`, `HomeFAQ`), with `FAQPage` JSON-LD already wired in `src/app/page.tsx`.
- **Image Reuse Issue:** `/hero2.jpg` is used in **three** places: `Hero.tsx` (desktop), `AboutSection.tsx` (on `/`), and `src/app/about/page.tsx`. Diversifying imagery and descriptive `alt` text improves visual credibility and image search relevance.

### 2. Products Hub (`/products`) & Product Detail Pages (`/products/entelix-pos`, `/products/entelwork`)
- **Products Hub (`/products`):** Duplicates `<ProductsSection />` verbatim from `/` and lacks an `<h1>` and introductory overview.
- **Product Detail Pages (`/products/[slug]`):** Strong copy (`challenges`, `architecturePillars`, `specifications`), clean `<h1>`, and `BreadcrumbList` JSON-LD. However, they do **not** link out to the live hosted portals (`https://entelpos.entelix.co.ke` / `https://entelwork.entelix.co.ke`), lack `SoftwareApplication` schema, and lack product-specific FAQs (e.g., M-Pesa Daraja integration, offline sync, pricing/onboarding).

### 3. Services Page (`/services`)
- **Current State:** Clean dark hero (`<h1>`: `Software Engineering Built for Modern Businesses.`), 4 comprehensive self-contained service cards (`Custom Software Development`, `Web Applications`, `Mobile Applications`, `AI Integrations`) with deliverables, plus `ContactCTA`.
- **Gap:** Because `/services/[slug]` was intentionally removed, `/services` is now the **sole** landing page for all 4 core engineering disciplines. It currently lacks `Service` JSON-LD, engagement/FAQ context, and explicit local market framing (e.g., M-Pesa/API integrations, East African enterprise systems).

### 4. Portfolio Page (`/portfolio`)
- **Current State:** Clean 2-column visual grid (`PortfolioGrid.tsx`) showing 10 projects with title, company, and external link.
- **Gap:** Zero descriptive copy per project in the DOM (`description`, `category`, `highlights` exist in `src/data/projects.ts` but are not rendered). Adding concise, scannable metadata or accessible descriptions (without cluttering the minimalist card aesthetic) unlocks substantial organic relevance.

### 5. About Page (`/about`)
- **Current State:** Dark hero (`Engineering Software Built to Last.`), **Our Story** (founded 2024), **Guiding Principles** (Mission, Vision, Core Values), **What We Do** (4 services list + CTA to `/services`), **Our Products** dark card (links to `entelpos.entelix.co.ke` & `entelwork.entelix.co.ke`), and `ContactCTA`.
- **Gap:** Strong narrative and structure; could benefit from `AboutPage` schema and slightly richer Kenya/East Africa context in the Mission/Story copy where natural.

### 6. Contact Page (`/contact`)
- **Current State:** Dark 2-column layout with direct contact channels (`info@entelix.co.ke`, `+254 719 238 337`, WhatsApp, `Nairobi, Kenya`) and `ContactForm` (WhatsApp handoff + email backup).
- **Gap:** Add `ContactPage` + `LocalBusiness` JSON-LD so Google associates the Nairobi contact details and business hours (`Mon – Fri, 8:00 AM – 6:00 PM EAT`) with the brand entity.

### 7. Legal Pages (`/privacy`, `/terms`)
- **Current State:** Well-structured, readable legal documentation under `src/app/(legal)/` with `buildMetadata()` and `BreadcrumbList`.
- **Recommendation:** Keep indexable or set `robots: { index: false, follow: true }` if you prefer keeping thin/boilerplate legal pages out of SERP competition (optional; keeping them indexed is also standard for transparency).

---

## 4. Strengths Already in Place
- Clean Next.js App Router SSG/Static architecture (`16` prerendered routes, zero client-only blank shells except `Hero` opacity animation).
- Centralized metadata helper (`buildMetadata`) and JSON-LD builders (`organizationJsonLd`, `websiteJsonLd`, `breadcrumbJsonLd`) in `src/lib/seo.ts`.
- Dynamic `sitemap.ts`, `robots.ts`, `manifest.ts`, and `opengraph-image.tsx` already implemented.
- Clean `next/font/google` (`Plus_Jakarta_Sans`, `JetBrains_Mono`) with `display: "swap"` and `next/image` WebP project assets (`public/projects/*.webp`).
