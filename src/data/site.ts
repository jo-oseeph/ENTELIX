export const siteConfig = {
  name: "Entelix Technologies",
  shortName: "ENTELIX",
  tagline: "Software Engineered Around How Your Business Runs.",
  description:
    "Entelix Technologies is a software development agency serving businesses and corporate organizations with custom software, web applications, mobile apps, and AI integrations.",
  domain: "https://entelix.co.ke",
  email: "info@entelix.co.ke",
  phone: "+254 719 238 337",
  phoneRaw: "254719238337",
  location: "Nairobi, Kenya",
  hours: "Mon – Fri, 8:00 AM – 6:00 PM EAT",
  socials: {
    linkedin: "https://www.linkedin.com/company/entelixtech",
    instagram: "https://www.instagram.com/entelixtech/",
    facebook: "https://www.facebook.com/profile.php?id=61572147917054",
    whatsapp: (text = "Hi Entelix, I'd like to discuss a software project.") =>
      `https://wa.me/254719238337?text=${encodeURIComponent(text)}`,
  },
  navLinks: [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
} as const;
