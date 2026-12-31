import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Instagram, Linkedin, Facebook, ArrowUpRight } from "lucide-react";
import { WhatsAppIcon, Reveal } from "@/components/ui";
import FooterNewsletter from "@/components/FooterNewsletter";
import { siteConfig } from "@/data/site";
import { products } from "@/data/products";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "LinkedIn", icon: Linkedin, href: siteConfig.socials.linkedin },
    { name: "WhatsApp", icon: WhatsAppIcon, href: siteConfig.socials.whatsapp() },
    { name: "Instagram", icon: Instagram, href: siteConfig.socials.instagram },
    { name: "Facebook", icon: Facebook, href: siteConfig.socials.facebook },
  ];

  return (
    <footer className="bg-[#101926] text-gray-300 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-[#0A4FE0]/40 to-transparent pointer-events-none" />

      {/* Faded Background Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 -bottom-4 sm:-bottom-8 flex justify-center overflow-hidden"
      >
        <span className="text-[clamp(4.75rem,18vw,15rem)] font-black uppercase tracking-[0.14em] leading-none bg-gradient-to-b from-white/[0.05] via-white/[0.025] to-transparent bg-clip-text text-transparent whitespace-nowrap">
          {siteConfig.shortName}
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20 pb-12">
        <Reveal y={20}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="relative h-8 w-8 sm:h-10 sm:w-10 -translate-y-[0.5px] flex-shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logo-white.png"
                  alt={siteConfig.name}
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="sr-only">{siteConfig.name}</span>
              <div
                aria-hidden="true"
                className="inline-flex flex-col justify-center select-none"
              >
                <span className="flex w-full items-center justify-between text-[1.15rem] sm:text-[1.28rem] font-black uppercase leading-[0.88] text-white">
                  {siteConfig.shortName.split("").map((ch, idx, arr) => (
                    <span
                      key={idx}
                      className={`inline-block scale-x-[1.14] ${
                        idx === 0
                          ? "origin-left"
                          : idx === arr.length - 1
                          ? "origin-right"
                          : "origin-center"
                      }`}
                    >
                      {ch}
                    </span>
                  ))}
                </span>
                <span className="mt-[3px] flex items-center justify-between gap-[2.75px] sm:gap-[3.25px] text-[9.5px] sm:text-[10.5px] font-bold uppercase leading-[0.9] text-[#60A5FA]">
                  {"TECHNOLOGIES".split("").map((ch, idx) => (
                    <span key={idx}>{ch}</span>
                  ))}
                </span>
              </div>
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              We build custom web platforms, mobile apps, and business systems that eliminate manual bottlenecks and keep your daily operations running smoothly.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-[#0A4FE0] hover:bg-[#0A4FE0] text-gray-300 hover:text-white flex items-center justify-center transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Products & Company Links (4 cols, cleanly paired on all screens) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
                Products
              </h3>
              <ul className="space-y-2.5 text-sm">
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="text-gray-400 hover:text-white hover:translate-x-0.5 inline-block transition-all duration-200"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/products"
                    className="text-gray-400 hover:text-white hover:translate-x-0.5 inline-block transition-all duration-200"
                  >
                    All Products
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm">
                {siteConfig.navLinks
                  .filter(
                    (item) =>
                      !["/", "/products", "/portfolio", "/contact"].includes(
                        item.href
                      )
                  )
                  .map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-gray-400 hover:text-white hover:translate-x-0.5 inline-block transition-all duration-200"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              Get In Touch
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-4 h-4 text-[#60A5FA] flex-shrink-0 mt-0.5" />
                <span>{siteConfig.location}</span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#60A5FA] flex-shrink-0" />
                  <span>{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#60A5FA] flex-shrink-0" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/contact"
                className="group/btn inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white hover:bg-gray-100 text-[#101926] text-xs font-semibold uppercase tracking-wider transition-all duration-200 active:scale-[0.98]"
              >
                <span>Start a Project</span>
                <span className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </span>
              </Link>
            </div>
          </div>
          </div>
        </Reveal>

        <FooterNewsletter />

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-gray-700">•</span>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
