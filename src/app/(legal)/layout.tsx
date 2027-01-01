import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Container } from "@/components/ui";
import { siteConfig } from "@/data/site";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white">
      {children}

      <section className="pb-20 md:pb-28">
        <Container>
          <div className="bg-[#101926] rounded-3xl p-8 sm:p-12 text-white">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                Legal &amp; Compliance
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Questions Regarding Our Policies or Terms?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Contact our office directly if you have questions regarding data protection, contracts, or service agreements.
              </p>

              <div className="grid sm:grid-cols-3 gap-6 pt-4 text-left">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <Mail className="w-5 h-5 text-[#60A5FA] mb-2" />
                  <p className="text-xs text-slate-400">Email Address</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm font-semibold hover:text-[#60A5FA] transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <Phone className="w-5 h-5 text-[#60A5FA] mb-2" />
                  <p className="text-xs text-slate-400">Direct Telephone</p>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="text-sm font-semibold hover:text-[#60A5FA] transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <MapPin className="w-5 h-5 text-[#60A5FA] mb-2" />
                  <p className="text-xs text-slate-400">Registered Office</p>
                  <p className="text-sm font-semibold">{siteConfig.location}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
