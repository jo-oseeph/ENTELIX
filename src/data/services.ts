export interface ServiceData {
  slug:
    | "custom-software"
    | "web-applications"
    | "mobile-applications"
    | "ai-integrations";
  tag: string;
  title: string;
  overview: string;
  deliverables: string[];
}

export const services: ServiceData[] = [
  {
    slug: "custom-software",
    tag: "Business Systems & APIs",
    title: "Custom Software Development",
    overview:
      "We build tailored internal systems, portals, and backend APIs designed around your exact workflows, security needs, and growth plans.",
    deliverables: [
      "Custom internal portals, dashboards, and management tools",
      "Automated workflows that replace manual spreadsheets",
      "Secure role-based access control for teams and branches",
      "Reliable third-party API and payment integrations",
    ],
  },
  {
    slug: "web-applications",
    tag: "Web Platforms & Portals",
    title: "Web Applications",
    overview:
      "From SaaS platforms and client portals to company websites, we build fast, responsive web applications designed to convert visitors and support daily operations.",
    deliverables: [
      "Fast, mobile-friendly web apps built for everyday users",
      "Client portals, booking systems, and admin dashboards",
      "Clean structure built for search visibility (SEO)",
      "Reliable hosting setup with smooth, zero-downtime updates",
    ],
  },
  {
    slug: "mobile-applications",
    tag: "iOS & Android Apps",
    title: "Mobile Applications",
    overview:
      "We build reliable iOS and Android apps using React Native, Flutter, and Expo—helping businesses reach customers and equip field teams on mobile.",
    deliverables: [
      "Cross-platform iOS and Android apps from one codebase",
      "Smooth mobile checkout, booking, and customer portals",
      "Field operations tools with local data caching",
      "Push notifications and store-ready release preparation",
    ],
  },
  {
    slug: "ai-integrations",
    tag: "AI & Workflow Automation",
    title: "AI Integrations",
    overview:
      "We help businesses use practical AI automation—embedding smart search, document handling, and customer support assistants directly into your existing tools.",
    deliverables: [
      "AI assistants trained on your company docs and FAQs",
      "Automated PDF, receipt, and invoice data extraction",
      "Smart WhatsApp and web customer support triage",
      "Clear usage controls and human-in-the-loop review",
    ],
  },
];
