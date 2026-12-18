import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { Container, WhatsAppIcon, Reveal } from "@/components/ui";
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
    "Contact Entelix Technologies in Kenya via WhatsApp (+254 719 238 337), email (info@entelix.co.ke), or request a software development quote.",
  path: "/contact",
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
    value: "Chat directly",
    href: siteConfig.socials.whatsapp(),
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.location,
  },
];

export default function ContactPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);
  const contactSchema = contactPageJsonLd();

  return (
    <section className="min-h-[calc(100svh-4.5rem)] bg-[#101926] text-white py-14 md:py-20 flex items-center">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <Container>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Title + Contact Information (5 cols) */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-white/70">
                Contact Us
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight text-white leading-[1.15]">
                Let&apos;s Build What&apos;s Next.
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
                Reach our engineering team directly or send your project brief for a clear technical roadmap.
              </p>
            </div>

            {/* Contact Info Cards */}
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
                          target: c.href.startsWith("http") ? "_blank" : undefined,
                          rel: c.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined,
                        }
                      : {})}
                    className="group flex items-center justify-between gap-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#0A4FE0] hover:bg-white/[0.07] p-4 transition-all duration-200"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-[#0A4FE0]/15 border border-[#0A4FE0]/30 text-white group-hover:bg-[#0A4FE0] group-hover:border-[#0A4FE0] flex items-center justify-center flex-shrink-0 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                          {c.label}
                        </p>
                        <p className="text-sm sm:text-base font-semibold text-white truncate mt-0.5">
                          {c.value}
                        </p>
                      </div>
                    </div>

                    {c.href && (
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
                    )}
                  </Wrapper>
                );
              })}
            </div>
          </Reveal>

          {/* Right Column: Futuristic Form (7 cols) */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <Suspense fallback={<div className="h-[520px] rounded-[2rem] border border-white/10 bg-[#141E2E]/90" />}>
              <ContactForm />
            </Suspense>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
