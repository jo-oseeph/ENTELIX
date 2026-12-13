# Page-by-Page SEO Plan — Entelix Technologies

> **Title Tag Convention:** `layout.tsx` uses `title.template: "%s | Entelix Technologies"`. Every subpage passes a concise title (target **45–60 chars** total including suffix, or **<= 38 chars** before `| Entelix Technologies`). The Home page (`/`) uses `title.absolute` so the brand name is never duplicated.  
> **Meta Description Convention:** **140–158 characters**, action-oriented, natural keyword placement, zero stuffing.

---

## 1. Home Page (`/`) — `src/app/page.tsx`
- **Search Purpose:** Primary brand & agency entry point capturing broad commercial intent for custom software, web/mobile apps, and business products in Kenya.
- **Primary Keyword:** `software development company in Kenya`
- **Secondary Keywords:** `custom software Nairobi`, `web applications Kenya`, `Entelix POS`, `Entelwork`
- **Recommended SEO Title (`title.absolute`):**  
  `Entelix Technologies | Custom Software & Digital Solutions in Kenya` *(67 chars — or `Entelix Technologies | Custom Software & Web Apps Kenya`, 55 chars)*
- **Recommended Meta Description:**  
  `Entelix Technologies builds custom software, web applications, mobile apps, AI integrations, Entelix POS, and Entelwork for growing businesses in Kenya.` *(152 chars)*
- **Recommended H1 (`src/components/home/Hero.tsx`):**  
  Keep visual punch while adding clarity, or pair with keyword-rich eyebrow/subcopy:  
  `Custom Software & High-Performance Digital Solutions.`
- **Suggested H2/H3 Structure:**
  - `H2`: Software Built for Modern Teams (`Entelix POS`, `Entelwork` as `H3`)
  - `H2`: Projects Built for Real Businesses
  - `H2`: What We Build Beyond Our Products
  - `H2`: Software Built for Growth
  - `H2`: Our Approach
  - `H2`: Frequently Asked Questions
- **Content & Internal Linking Improvements:**
  - Remove `opacity: 0` initial state on Hero `<h1>` so LCP paints immediately.
  - Use a distinct image in `AboutSection.tsx` (don't reuse `/hero2.jpg` from `Hero.tsx`).
  - Ensure all 4 service overviews in `ServicesSection.tsx` are crawlable in SSR HTML.
- **Schema Markup:** `Organization`, `WebSite`, `ProfessionalService` (`LocalBusiness`), `FAQPage` (already present).

---

## 2. Products Hub (`/products`) — `src/app/products/page.tsx`
- **Search Purpose:** Overview & comparison page for Entelix's proprietary software products.
- **Primary Keyword:** `business management software Kenya`
- **Secondary Keywords:** `Entelix POS`, `Entelwork`, `retail POS and workforce software`
- **Recommended SEO Title:**  
  `Business Software Products` *(renders `Business Software Products | Entelix Technologies`, 49 chars)*
- **Recommended Meta Description:**  
  `Explore Entelix POS for offline-first retail and M-Pesa checkout, and Entelwork for workforce scheduling and leave management in Kenya.` *(138 chars)*
- **Recommended H1:**  
  `Proprietary Software Built for Modern Operations`
- **Suggested H2/H3 Structure:**
  - `H2`: Our Platforms (`H3`: `Entelix POS`, `H3`: `Entelwork`)
  - `H2`: Built for Reliability & Scale
- **Content & Internal Linking Improvements:**
  - Add a dedicated dark or clean light hero with an `<h1>` (fixing the current missing `<h1>` issue) instead of only wrapping `<ProductsSection />`.
  - Link clearly to `/products/entelix-pos`, `/products/entelwork`, and `/contact`.
- **Schema Markup:** `BreadcrumbList` + `ItemList` referencing the two `SoftwareApplication` products.

---

## 3. Entelix POS (`/products/entelix-pos`) — `src/app/products/[slug]/page.tsx`
- **Search Purpose:** High-intent product landing page for retail POS & inventory software in Kenya.
- **Primary Keyword:** `POS system with M-Pesa integration Kenya`
- **Secondary Keywords:** `offline POS software Kenya`, `multi-branch inventory software`, `retail point of sale Nairobi`
- **Recommended SEO Title:**  
  `Entelix POS — Offline Retail & M-Pesa POS` *(64 chars with suffix; or `Entelix POS — Retail POS Kenya`, 53 chars)*
- **Recommended Meta Description:**  
  `Offline-first retail POS with instant M-Pesa STK push, multi-branch inventory tracking, barcode support, and shift audits for Kenyan retailers.` *(144 chars)*
- **Recommended H1:**  
  `Entelix POS: Offline-First Retail & Multi-Branch Point of Sale` *(already strong)*
- **Suggested H2/H3 Structure:**
  - `H2`: Core Retail Capabilities
  - `H2`: Operational Challenges Solved (`H3` per challenge)
  - `H2`: System Architecture & Hardware Support (`H3` per pillar)
  - `H2`: Technical Specifications
  - `H2`: Frequently Asked Questions (recommended addition)
- **Content & Internal Linking Improvements:**
  - Add a direct link to the live product portal (`https://entelpos.entelix.co.ke`) alongside the Demo CTA (`/contact?product=entelix-pos`).
  - Add 3–4 product-specific FAQs (offline sync behavior, M-Pesa Daraja setup, supported printers/scanners).
- **Schema Markup:** `BreadcrumbList` + `SoftwareApplication` (`applicationCategory: "BusinessApplication"`, `operatingSystem: "Web, Windows, Android"`).

---

## 4. Entelwork (`/products/entelwork`) — `src/app/products/[slug]/page.tsx`
- **Search Purpose:** High-intent product landing page for leave governance and workforce scheduling.
- **Primary Keyword:** `leave management software Kenya`
- **Secondary Keywords:** `workforce scheduling software Nairobi`, `employee shift planner`, `HR attendance governance`
- **Recommended SEO Title:**  
  `Entelwork — Workforce & Leave Software` *(61 chars with suffix; or `Entelwork — Leave Management Kenya`, 57 chars)*
- **Recommended Meta Description:**  
  `Streamline employee leave approvals, shift scheduling, holiday tracking, and team attendance governance with Entelwork by Entelix Technologies.` *(142 chars)*
- **Recommended H1:**  
  `Entelwork: Automated Leave Governance & Workforce Scheduling` *(already strong)*
- **Content & Internal Linking Improvements:**
  - Add direct link to `https://entelwork.entelix.co.ke` alongside `/contact?product=entelwork`.
  - Add 3–4 product FAQs (multi-level approvals, leave balance carry-over, team calendar visibility).
- **Schema Markup:** `BreadcrumbList` + `SoftwareApplication`.

---

## 5. Services Page (`/services`) — `src/app/services/page.tsx`
- **Search Purpose:** Main commercial services page covering all 4 engineering disciplines (since `/services/[slug]` is intentionally removed).
- **Primary Keyword:** `custom software development services Kenya`
- **Secondary Keywords:** `web application development Nairobi`, `mobile app development Kenya`, `AI integrations`
- **Recommended SEO Title:**  
  `Custom Software & App Development Services` *(65 chars with suffix; or `Software Engineering Services`, 52 chars)*
- **Recommended Meta Description:**  
  `Custom software development, Next.js web applications, iOS and Android mobile apps, and practical AI integrations engineered by Entelix Technologies.` *(149 chars)*
- **Recommended H1:**  
  `Software Engineering Built for Modern Businesses.` *(already strong)*
- **Suggested H2/H3 Structure:**
  - `H2` per service card: `Custom Software Development`, `Web Applications`, `Mobile Applications`, `AI Integrations`
  - `H2`: How We Deliver (`Discovery`, `Architecture`, `Launch & Support`) — optional lightweight section or link to `/#our-approach`
- **Content & Internal Linking Improvements:**
  - Ensure all 4 service cards remain self-contained (no per-card CTAs per user design preference) while linking to `/portfolio` and `/contact` in the hero/bottom CTA.
- **Schema Markup:** `BreadcrumbList` + `ItemList` of `Service` objects.

---

## 6. Portfolio Page (`/portfolio`) — `src/app/portfolio/page.tsx`
- **Search Purpose:** Proof-of-work and industry capability showcase.
- **Primary Keyword:** `software development portfolio Kenya`
- **Secondary Keywords:** `custom web application case studies`, `SaaS and marketplace builds Nairobi`
- **Recommended SEO Title:**  
  `Portfolio & Production Builds` *(52 chars with suffix)*
- **Recommended Meta Description:**  
  `Explore 10 production web applications, marketplaces, AI platforms, and custom software systems engineered by Entelix Technologies.` *(130 chars — can expand to ~150 chars with key verticals)*
- **Recommended H1:**  
  `Projects Built for Real Businesses`
- **Content & Internal Linking Improvements:**
  - Render `project.category` or concise `project.description` in an accessible/clean way (or subtle bottom caption/sr-only/modal summary) so the 10 projects' domain keywords are present in HTML without cluttering the clean card visuals.
- **Schema Markup:** `BreadcrumbList` + `CollectionPage` / `ItemList`.

---

## 7. About Page (`/about`) — `src/app/about/page.tsx`
- **Search Purpose:** Brand credibility, 2024 founding story, engineering standards, and product/service overview.
- **Primary Keyword:** `about Entelix Technologies`
- **Secondary Keywords:** `software engineering company Nairobi`, `custom software Kenya`
- **Recommended SEO Title:**  
  `About Us — Story & Engineering Standards` *(63 chars with suffix; or `About Entelix Technologies`, 49 chars)*
- **Recommended Meta Description:**  
  `Founded in 2024, Entelix Technologies engineers custom software, web and mobile applications, AI integrations, Entelix POS, and Entelwork.` *(138 chars)*
- **Recommended H1:**  
  `Engineering Software Built to Last.`
- **Schema Markup:** `BreadcrumbList` + `AboutPage`.

---

## 8. Contact Page (`/contact`) — `src/app/contact/page.tsx`
- **Search Purpose:** Project inquiry conversion and direct Nairobi contact channels.
- **Primary Keyword:** `contact Entelix Technologies Nairobi`
- **Secondary Keywords:** `hire software developers Kenya`, `software project quote Nairobi`
- **Recommended SEO Title:**  
  `Contact Us — Start a Project` *(51 chars with suffix)*
- **Recommended Meta Description:**  
  `Contact Entelix Technologies in Nairobi via WhatsApp (+254 719 238 337), email (info@entelix.co.ke), or our project brief form.` *(130 chars)*
- **Recommended H1:**  
  `Let's Build What's Next.`
- **Schema Markup:** `BreadcrumbList` + `ContactPage`.

---

## 9. Legal Pages (`/privacy`, `/terms`)
- **Search Purpose:** Legal transparency & trust (not organic acquisition targets).
- **Title Tags:** `Privacy Policy` (`Privacy Policy | Entelix Technologies`), `Terms of Service` (`Terms of Service | Entelix Technologies`).
- **Indexing Decision:** Keep `index: true, follow: true` for brand trust queries, or optionally set `noindex, follow` if keeping sitemap strictly commercial (currently included in `sitemap.ts` at priority `0.4`).
