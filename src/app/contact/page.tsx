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
  title: "Contact Us — Request a Software Development Quote",
  description:
    "Contact Entelix Technologies in Nairobi, Kenya via WhatsApp (+254 719 238 337), email (info@entelix.co.ke), or request a software development quote.",
  path: "/contact",
});

const directChannels = [
  {
    icon: Mail,
    label: "Email Us",
    value: siteConfig.email,
    hint: "Send project details or inquiries",
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Phone,
    label: "Call Us",
    value: siteConfig.phone,
    hint: "Speak directly with our team",
    href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
  },
  {
    icon: WhatsAppIcon,
    label: "Quick Chat",
    value: "WhatsApp Direct",
    hint: "Fast responses during business hours",
    href: siteConfig.socials.whatsapp(),
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Nairobi, Kenya",
    hint: "Serving clients locally and globally",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: siteConfig.hours,
    hint: "Response within 24 business hours",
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
        title="Let's Build You a Software That Works."
        description="Speak directly with our engineering team about your next project."
      />

      <section className="py-14 sm:py-20 bg-white">
        <Container>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Contact Details (5 cols) */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex flex-col items-start">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0A4FE0]">
                    Reach Us Directly
                  </p>
                  <span className="mt-1.5 h-[2px] w-8 rounded-full bg-[#0A4FE0]" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#101926]">
                  Contact Information
                </h2>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  Choose whichever channel works best for you—email, phone, or a quick WhatsApp chat.
                </p>
              </div>

              <div className="space-y-3">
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
                      className={`group flex items-center justify-between gap-4 rounded-2xl bg-[#F5F7FA] border border-[#E5E7EB] p-4 transition-all duration-200 ${
                        c.href
                          ? "hover:bg-white hover:shadow-[0_12px_28px_-10px_rgba(16,25,38,0.12)]"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-11 h-11 rounded-xl bg-[#101926] text-white flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#0A4FE0]">
                            {c.label}
                          </p>
                          <p className="text-sm sm:text-base font-semibold text-[#101926] truncate mt-0.5">
                            {c.value}
                          </p>
                          <p className="text-xs text-[#64748B] truncate">
                            {c.hint}
                          </p>
                        </div>
                      </div>

                      {c.href && (
                        <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#101926] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
                      )}
                    </Wrapper>
                  );
                })}
              </div>
            </Reveal>

            {/* Right Column: Clean Minimalist Form (7 cols) */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[520px] rounded-[2rem] border border-[#E5E7EB] bg-[#F5F7FA]" />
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
