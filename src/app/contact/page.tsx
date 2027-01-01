import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { Container, WhatsAppIcon, Reveal, PageHero } from "@/components/ui";
import ContactForm from "@/components/contact/ContactForm";
import { siteConfig } from "@/data/site";
import {
  buildMetadata,
  breadcrumbJsonLd,
  contactPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Entelix Technologies | Request a Quote",
  description:
    "Contact Entelix Technologies in Nairobi, Kenya via WhatsApp (+254 719 238 337), email (info@entelix.co.ke), or request a software development quote.",
  path: "/contact",
  absoluteTitle: true,
});

const directChannels = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
  },
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    value: "Quick Chat",
    href: siteConfig.socials.whatsapp(),
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Nairobi, Kenya",
  },
  {
    icon: Clock,
    label: "Hours",
    value: siteConfig.hours,
  },
];

export default function ContactPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);
  const contactSchema = contactPageJsonLd();

  return (
    <div className="bg-white text-[#101926]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <PageHero
        pill="Contact Us"
        compact
        title="Have a Challenge? Let's Find the Right Solution."
        description="Tell us what you're looking to achieve. Our team will work with you to understand your needs and explore the right technology solution for your business."
      />

      <section className="py-14 sm:py-20 bg-white">
        <Container>
          <div className="max-w-5xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Minimalist Contact List (4 cols) */}
            <Reveal className="lg:col-span-4 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex flex-col items-start">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0A4FE0]">
                    Contact
                  </p>
                  <span className="mt-1.5 h-[2px] w-8 rounded-full bg-[#0A4FE0]" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#101926]">
                  Direct Channels
                </h2>
              </div>

              <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                {directChannels.map((c) => {
                  const Icon = c.icon;
                  const Wrapper = c.href ? "a" : "div";
                  return (
                    <Wrapper
                      key={c.label}
                      {...(c.href
                        ? {
                            href: c.href,
                            target: c.href.startsWith("http")
                              ? "_blank"
                              : undefined,
                            rel: c.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined,
                          }
                        : {})}
                      className={`group flex items-center justify-between gap-3 py-3.5 transition-colors ${
                        c.href ? "hover:text-[#0A4FE0]" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <Icon className="w-4 h-4 text-[#0A4FE0] flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-[#64748B]">
                            {c.label}
                          </p>
                          <p className="text-sm font-semibold text-[#101926] group-hover:text-[#0A4FE0] truncate transition-colors">
                            {c.value}
                          </p>
                        </div>
                      </div>

                      {c.href && (
                        <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#0A4FE0] transition-colors flex-shrink-0" />
                      )}
                    </Wrapper>
                  );
                })}
              </div>
            </Reveal>

            {/* Right Column: Minimalist Form (8 cols) */}
            <Reveal delay={0.08} className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="h-[480px] rounded-3xl border border-[#E5E7EB] bg-white" />
                }
              >
                <ContactForm />
              </Suspense>
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
