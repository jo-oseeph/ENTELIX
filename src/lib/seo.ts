import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export function buildMetadata({
  title,
  description,
  path = "/",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = `${siteConfig.domain}${path === "/" ? "" : path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_KE",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.domain}/#organization`,
    name: siteConfig.name,
    legalName: "Entelix Technologies Limited",
    alternateName: "Entelix Technologies",
    url: siteConfig.domain,
    logo: `${siteConfig.domain}/logo-blue.png`,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "KE",
    },
    founder: {
      "@type": "Person",
      "@id": `${siteConfig.domain}/#founder`,
      name: "Joseph Situma",
      jobTitle: "Founder & Lead Engineer",
      url: `${siteConfig.domain}/about`,
      sameAs: "https://www.linkedin.com/in/joseph-situma-2876ab391",
      worksFor: {
        "@type": "Organization",
        "@id": `${siteConfig.domain}/#organization`,
        name: "Entelix Technologies Limited",
      },
    },
    owns: [
      {
        "@type": "SoftwareApplication",
        "@id": `${siteConfig.domain}/products/entelix-pos#software`,
        name: "Entelix POS",
        url: `${siteConfig.domain}/products/entelix-pos`,
        sameAs: "https://entelpos.entelix.co.ke",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteConfig.domain}/products/entelwork#software`,
        name: "Entelwork",
        url: `${siteConfig.domain}/products/entelwork`,
        sameAs: "https://entelwork.entelix.co.ke",
      },
    ],
    sameAs: [
      siteConfig.socials.linkedin,
      siteConfig.socials.instagram,
      siteConfig.socials.facebook,
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.domain,
    description: siteConfig.description,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.domain}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.domain,
    image: `${siteConfig.domain}/opengraph-image`,
    logo: `${siteConfig.domain}/logo-blue.png`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "KE",
    },
    areaServed: [
      { "@type": "Country", name: "Kenya" },
      { "@type": "Place", name: "East Africa" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    sameAs: [
      siteConfig.socials.linkedin,
      siteConfig.socials.instagram,
      siteConfig.socials.facebook,
    ],
  };
}

export function softwareApplicationJsonLd(product: {
  name: string;
  description: string;
  slug: string;
  liveUrl?: string;
  category?: string;
}) {
  const productPageUrl = `${siteConfig.domain}/products/${product.slug}`;
  const orgRef = {
    "@type": "Organization",
    "@id": `${siteConfig.domain}/#organization`,
    name: siteConfig.name,
    url: siteConfig.domain,
  };

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${productPageUrl}#software`,
    name: product.name,
    description: product.description,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: product.category,
    operatingSystem: "Web, Windows, Android",
    url: productPageUrl,
    mainEntityOfPage: productPageUrl,
    ...(product.liveUrl ? { sameAs: product.liveUrl } : {}),
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    creator: orgRef,
    publisher: orgRef,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.domain,
    },
  };
}

export function productListJsonLd(
  items: { name: string; slug: string; cardDescription: string; liveUrl?: string; category?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Entelix Technologies Business Software Products",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "SoftwareApplication",
        "@id": `${siteConfig.domain}/products/${item.slug}#software`,
        name: item.name,
        description: item.cardDescription,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: item.category,
        url: `${siteConfig.domain}/products/${item.slug}`,
        ...(item.liveUrl ? { sameAs: item.liveUrl } : {}),
        publisher: {
          "@type": "Organization",
          "@id": `${siteConfig.domain}/#organization`,
          name: siteConfig.name,
          url: siteConfig.domain,
        },
      },
    })),
  };
}

export function serviceListJsonLd(
  items: { title: string; overview: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Software Engineering Services",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: item.title,
        description: item.overview,
        provider: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.domain,
        },
        areaServed: "Kenya",
      },
    })),
  };
}

export function collectionPageJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: `${siteConfig.domain}${path}`,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.domain,
    },
  };
}

export function aboutPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${siteConfig.name}`,
    url: `${siteConfig.domain}/about`,
    mainEntity: {
      "@type": "Organization",
      "@id": `${siteConfig.domain}/#organization`,
      name: siteConfig.name,
      legalName: "Entelix Technologies Limited",
      foundingDate: "2024",
      url: siteConfig.domain,
      founder: {
        "@type": "Person",
        "@id": `${siteConfig.domain}/#founder`,
        name: "Joseph Situma",
        jobTitle: "Founder & Lead Engineer",
        sameAs: "https://www.linkedin.com/in/joseph-situma-2876ab391",
      },
    },
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.name}`,
    url: `${siteConfig.domain}/contact`,
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.name,
      email: siteConfig.email,
      telephone: siteConfig.phone,
    },
  };
}

export function faqPageJsonLd(
  items: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
