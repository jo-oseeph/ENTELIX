export interface ServiceData {
  slug:
    | "custom-software"
    | "web-applications"
    | "mobile-applications"
    | "ai-integrations";
  tag: string;
  title: string;
  shortDescription: string;
  overview: string;
  deliverables: string[];
  techStack: string[];
  ctaText: string;
  processSteps: {
    title: string;
    description: string;
  }[];
  useCases: string[];
}

export const services: ServiceData[] = [
  {
    slug: "custom-software",
    tag: "Enterprise Systems & Backend",
    title: "Custom Software Development",
    shortDescription:
      "Purpose-built business software, automated operational workflows, and high-concurrency backend services tailored to your exact business operations—engineered to replace clunky off-the-shelf tools with proprietary intellectual assets.",
    overview:
      "We architect and build tailored software systems, internal operational portals, and resilient backend APIs designed specifically around your organization's workflows, security requirements, and growth plans.",
    deliverables: [
      "Distributed microservices & high-throughput API architecture",
      "Legacy system modernization & zero-loss database migrations",
      "Enterprise multi-tenant role governance & security controls",
      "Automated operational workflows that eliminate manual bottlenecks",
    ],
    techStack: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "REST/GraphQL"],
    ctaText: "Discuss Custom Software",
    processSteps: [
      {
        title: "System Architecture & Data Modeling",
        description:
          "We map your operational workflows, user roles, and integration points into a clean relational schema and API contract before writing production code.",
      },
      {
        title: "Iterative Backend & Portal Engineering",
        description:
          "Core modules are built in typed, testable increments with role-based access control, audit logging, and automated integration tests.",
      },
      {
        title: "Cloud Deployment & Long-Term Support",
        description:
          "We deploy to hardened cloud environments with automated backups, CI/CD pipelines, and clear documentation for your team.",
      },
    ],
    useCases: [
      "Internal ERP, inventory, and operations management systems",
      "Automated billing, invoicing, and M-Pesa/payment reconciliation tools",
      "Multi-branch reporting dashboards and data pipelines",
      "Third-party API integrations and legacy system modernization",
    ],
  },
  {
    slug: "web-applications",
    tag: "SaaS & Digital Platforms",
    title: "Web Applications",
    shortDescription:
      "Scalable, high-performance web applications and digital platforms engineered with modern frameworks. We deliver fast page transitions, real-time reactive state, and conversion-focused responsive interfaces.",
    overview:
      "From SaaS products and customer portals to high-conversion corporate websites, we engineer modern web applications built on Next.js, React, and TypeScript for speed, accessibility, and SEO.",
    deliverables: [
      "Next.js App Router & React Server Components for maximum speed",
      "High-density SaaS dashboards, portals & role-based workspaces",
      "Core Web Vitals acceleration & clean semantic markup",
      "Automated CI/CD pipelines with zero-downtime deployments",
    ],
    techStack: ["Next.js 16", "React 19", "Tailwind CSS 4", "Redis", "Vercel"],
    ctaText: "Explore Web Engineering",
    processSteps: [
      {
        title: "UX Structure & Interface Design",
        description:
          "We design clean, responsive layouts with clear visual hierarchy so users can complete tasks quickly on both desktop and mobile.",
      },
      {
        title: "Full-Stack Next.js Development",
        description:
          "Server Components, typed API routes, and optimized image/font pipelines ensure fast initial loads and smooth client interactions.",
      },
      {
        title: "Technical SEO & Performance Verification",
        description:
          "Every build is verified for structured metadata, canonical routing, accessibility, and mobile responsiveness before launch.",
      },
    ],
    useCases: [
      "SaaS web applications and subscription platforms",
      "Client portals, marketplaces, and booking platforms",
      "High-performance corporate websites with technical SEO",
      "Interactive admin dashboards and analytics interfaces",
    ],
  },
  {
    slug: "mobile-applications",
    tag: "iOS & Android Ecosystems",
    title: "Mobile Applications",
    shortDescription:
      "Native and high-performance cross-platform mobile applications engineered for seamless iOS and Android deployment. From customer checkout apps to real-time field operations tools, we combine intuitive ergonomics with offline resilience.",
    overview:
      "We build reliable iOS and Android mobile applications using modern cross-platform architecture, enabling businesses to reach customers and equip field teams with fast, offline-capable mobile software.",
    deliverables: [
      "Cross-platform parity with React Native for accelerated delivery",
      "Offline-first data caching & local SQLite embedded synchronization",
      "Biometric security & instant mobile payment gateways (M-Pesa STK)",
      "Automated push notification dispatch & device hardware integration",
    ],
    techStack: ["React Native", "iOS & Android", "SQLite", "Firebase", "M-Pesa API"],
    ctaText: "Build Your Mobile App",
    processSteps: [
      {
        title: "Mobile User Flows & Prototyping",
        description:
          "We design thumb-friendly navigation and offline-aware user flows tailored to real-world mobile network conditions.",
      },
      {
        title: "Cross-Platform Engineering & Hardware Sync",
        description:
          "Single-codebase engineering for iOS and Android with local persistence, push notifications, and secure token authentication.",
      },
      {
        title: "Store Readiness & Release Management",
        description:
          "End-to-end testing on physical devices and preparation for Google Play Store and Apple App Store submission.",
      },
    ],
    useCases: [
      "Customer-facing commerce, booking, and loyalty apps",
      "Field agent data collection and delivery tracking apps",
      "Mobile companion apps for existing web and SaaS platforms",
      "M-Pesa and mobile money integrated service applications",
    ],
  },
  {
    slug: "ai-integrations",
    tag: "Machine Intelligence & Automation",
    title: "AI Integrations",
    shortDescription:
      "Practical artificial intelligence and automated workflow agents integrated directly into existing business pipelines. We engineer bespoke document extraction models, automated customer service systems, and intelligent workflows that reduce manual overhead.",
    overview:
      "We help organizations move past AI hype into practical, measurable automation—embedding language models, semantic search, and document processing safely into your existing software systems.",
    deliverables: [
      "Custom LLM pipelines, RAG systems & semantic vector search",
      "Automated document processing, OCR & invoice data extraction",
      "Predictive business intelligence & operational trend analytics",
      "Autonomous workflow agents for customer support & WhatsApp bots",
    ],
    techStack: ["OpenAI API", "Gemini", "LangChain", "pgvector", "Python"],
    ctaText: "Integrate Business AI",
    processSteps: [
      {
        title: "Use-Case Audit & Data Readiness",
        description:
          "We identify high-ROI repetitive tasks—such as document triage, support routing, or knowledge lookup—and evaluate data privacy boundaries.",
      },
      {
        title: "Grounded Pipeline Engineering",
        description:
          "We build retrieval-augmented generation (RAG) and structured extraction pipelines with strict output validation and fallback guardrails.",
      },
      {
        title: "Evaluation, Monitoring & Cost Control",
        description:
          "Token usage limits, latency tracking, and human-in-the-loop review ensure reliable, predictable behavior in production.",
      },
    ],
    useCases: [
      "Internal knowledge-base assistants over company policies and docs",
      "Automated PDF, receipt, and invoice data extraction",
      "WhatsApp and web customer support triage assistants",
      "Smart categorization, summarization, and reporting workflows",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug);
}
