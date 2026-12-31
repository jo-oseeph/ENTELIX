export interface ProjectData {
  id: string;
  title: string;
  company: string;
  category: string;
  filterGroup: "saas" | "commerce" | "enterprise" | "hardware";
  domain?: string;
  description: string;
  image: string;
  link?: string;
  technologies: string[];
  highlights: string[];
  featured?: boolean;
}

export const projects: ProjectData[] = [
  {
    id: "cybex",
    title: "AI Cybersecurity Platform",
    company: "CYBEX",
    category: "Cybersecurity & AI",
    filterGroup: "saas",
    domain: "cybexv2.vercel.app",
    description:
      "A cybersecurity platform providing real-time threat monitoring, automated vulnerability assessment, and AI-driven protection for modern businesses.",
    image: "/projects/cybex.webp",
    link: "https://cybexv2.vercel.app",
    technologies: ["React", "AI Threat Detection", "Cloud Security", "Vercel"],
    highlights: [
      "Real-time threat monitoring",
      "Automated email security",
      "AI-driven anomaly detection",
    ],
    featured: true,
  },
  {
    id: "moihub",
    title: "Campus Services Marketplace",
    company: "MoiHub",
    category: "Digital Marketplace",
    filterGroup: "enterprise",
    domain: "moihub-silk.vercel.app",
    description:
      "A centralized multi-service digital marketplace connecting university campus communities to verified accommodation, food delivery, and local logistics.",
    image: "/projects/moihub.webp",
    link: "https://moihub-silk.vercel.app/",
    technologies: ["React", "Node.js", "REST APIs", "Tailwind CSS"],
    highlights: [
      "Multi-vendor listings",
      "Location-based matching",
      "Mobile-optimized interface",
    ],
    featured: true,
  },
  {
    id: "calwiz",
    title: "Enterprise Catalogue System",
    company: "Calwiz Tech",
    category: "Enterprise Commerce",
    filterGroup: "commerce",
    domain: "calwiz-tech.vercel.app",
    description:
      "Product catalogue management platform with an administrative dashboard for real-time inventory updates, dynamic categorization, and automated WhatsApp customer orders.",
    image: "/projects/cal.jpeg",
    link: "https://calwiz-tech.vercel.app/",
    technologies: ["Next.js", "Admin Dashboard", "Inventory Engine", "Commerce"],
    highlights: [
      "Secure admin management",
      "Instant WhatsApp orders",
      "Structured product taxonomy",
    ],
    featured: true,
  },
  {
    id: "ecycle",
    title: "E-Waste Logistics Platform",
    company: "E-Cycle",
    category: "Logistics & Operations",
    filterGroup: "enterprise",
    domain: "waste-frontend-two.vercel.app",
    description:
      "Electronic waste management platform coordinating disposal logistics by matching organizations and consumers with certified recycling partners.",
    image: "/projects/ecycle.webp",
    link: "https://waste-frontend-two.vercel.app/",
    technologies: ["Web Platform", "Logistics Routing", "Database Architecture"],
    highlights: [
      "Disposal request tracking",
      "Certified recycler directory",
      "Environmental impact metrics",
    ],
    featured: true,
  },
  {
    id: "spa",
    title: "Wellness & Booking Platform",
    company: "Serene Spa",
    category: "Booking & Wellness",
    filterGroup: "commerce",
    domain: "serenspa.vercel.app",
    description:
      "A modern wellness website showcasing service menus with an intuitive, seamless reservation and inquiry experience.",
    image: "/projects/spa.webp",
    link: "https://serenspa.vercel.app/",
    technologies: ["React", "UI/UX Engineering", "Booking Integration"],
    highlights: [
      "Smooth booking flows",
      "Responsive visual design",
      "Fast performance",
    ],
  },
  {
    id: "realestate",
    title: "Property Marketplace Platform",
    company: "Emali Adur Real Estate",
    category: "Property Platform",
    filterGroup: "enterprise",
    description:
      "A property marketplace platform for browsing, buying, and renting residential and commercial listings with detailed specifications.",
    image: "/projects/realestate.webp",
    link: "https://onungachristopher3.wixsite.com/emali-adur",
    technologies: ["Real Estate Listings", "Property Showcase", "Lead Generation"],
    highlights: [
      "Detailed property sheets",
      "Inquiry collection",
      "Location filtering",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
