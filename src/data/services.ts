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
    tag: "01. Business Software & Systems",
    title: "Custom Software Development",
    overview:
      "We design and develop business-specific software, including management systems, enterprise applications and operational tools that bring your business processes into one connected system.",
    deliverables: [
      "Business management systems for HR, inventory, sales and operations",
      "Custom ERP, CRM and administrative applications",
      "Multi-branch management and staff access systems",
      "Backend APIs, database architecture, M-Pesa and third-party integrations",
    ],
  },
  {
    slug: "web-applications",
    tag: "02. Web Development",
    title: "Websites & Web Platforms",
    overview:
      "We build business websites, customer portals and web-based platforms that establish your digital presence, deliver online services and support business transactions.",
    deliverables: [
      "Corporate websites and business landing pages",
      "E-commerce platforms and online ordering systems",
      "Customer portals, booking platforms and subscription-based applications",
      "Search-engine-optimized websites and content management systems",
    ],
  },
  {
    slug: "mobile-applications",
    tag: "03. Mobile App Development",
    title: "iOS & Android Applications",
    overview:
      "We develop mobile applications that put your services, products and business operations directly into the hands of customers, employees and field teams.",
    deliverables: [
      "Android and iOS applications for customers and businesses",
      "Mobile shopping, booking and payment applications",
      "Field workforce, tracking and data collection applications",
      "Push notifications, device integrations and app store deployment",
    ],
  },
  {
    slug: "ai-integrations",
    tag: "04. AI & Business Automation",
    title: "AI Integration & Automation",
    overview:
      "We integrate artificial intelligence and workflow automation into business processes to reduce repetitive work, make information more accessible and improve how teams handle everyday tasks.",
    deliverables: [
      "AI-powered customer support and business assistants",
      "Document processing and automated data extraction",
      "WhatsApp, email and website workflow automation",
      "AI-powered search, knowledge retrieval and system integrations",
    ],
  },
];
