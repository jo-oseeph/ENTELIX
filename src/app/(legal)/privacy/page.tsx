import React from "react";
import type { Metadata } from "next";
import {
  Eye,
  Shield,
  Share2,
  Lock,
  Clock,
  UserCheck,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { Container, Card, Reveal } from "@/components/ui";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Entelix Technologies Limited privacy policy detailing our data collection, security standards, and client confidentiality commitments.",
  path: "/privacy",
});

const sections = [
  {
    icon: Eye,
    number: "01",
    title: "Information We Collect",
    content: (
      <div className="space-y-3 text-[#64748B] text-sm leading-relaxed">
        <p>
          We collect information strictly necessary to communicate with you, deliver our software engineering and design services, and improve your user experience on our platform.
        </p>
        <ul className="space-y-2.5 pt-1">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0A4FE0] flex-shrink-0 mt-2" />
            <span>
              <strong className="text-[#101926]">Personal Information:</strong> Name, professional email address, phone number, company name, and project scope submitted through contact forms or direct inquiry.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0A4FE0] flex-shrink-0 mt-2" />
            <span>
              <strong className="text-[#101926]">Technical Usage Data:</strong> Analytical metrics including browser type, operating system, pages visited, and referral paths to optimize site performance.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0A4FE0] flex-shrink-0 mt-2" />
            <span>
              <strong className="text-[#101926]">Communication Records:</strong> Correspondence logs from inquiries via WhatsApp, email, or scheduled consultation calls.
            </span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    icon: Shield,
    number: "02",
    title: "How We Use Your Information",
    content: (
      <div className="space-y-3 text-[#64748B] text-sm leading-relaxed">
        <p>Your information is utilized solely for legitimate operational and client service purposes:</p>
        <ul className="space-y-2 pt-1">
          {[
            "Evaluating project requirements and preparing accurate proposals and quotations.",
            "Delivering software engineering, web development, mobile, and AI services.",
            "Providing ongoing technical support, system maintenance, and updates.",
            "Complying with statutory, regulatory, and tax compliance obligations in Kenya.",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0A4FE0] flex-shrink-0 mt-2" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    icon: Share2,
    number: "03",
    title: "Sharing of Information",
    content: (
      <div className="space-y-3 text-[#64748B] text-sm leading-relaxed">
        <p>
          We do not sell, rent, or monetize your personal or company data. We only share information with third parties when required for service delivery:
        </p>
        <ul className="space-y-2 pt-1">
          {[
            "Trusted cloud hosting and infrastructure partners hosting customer environments under strict confidentiality.",
            "When required by applicable law, court order, or governmental regulatory authority in Kenya.",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0A4FE0] flex-shrink-0 mt-2" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    icon: Lock,
    number: "04",
    title: "Data Security Standards",
    content: (
      <p className="text-sm text-[#64748B] leading-relaxed">
        We implement technical and organizational measures to safeguard data against unauthorized access, loss, or alteration, including TLS encryption, secure credential management, and restricted team access.
      </p>
    ),
  },
  {
    icon: Clock,
    number: "05",
    title: "Data Retention",
    content: (
      <p className="text-sm text-[#64748B] leading-relaxed">
        We retain personal data and project documentation only for as long as necessary to fulfill contractual agreements, maintain project codebases, and satisfy legal accounting requirements.
      </p>
    ),
  },
  {
    icon: UserCheck,
    number: "06",
    title: "Your Rights",
    content: (
      <ul className="space-y-2 text-sm text-[#64748B] leading-relaxed">
        {[
          "Request access to personal data Entelix maintains regarding your account.",
          "Request rectification of outdated, incorrect, or incomplete information.",
          "Request deletion of personal information where no overriding legal obligation exists.",
          "Opt out of non-essential promotional correspondence at any time.",
        ].map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0A4FE0] flex-shrink-0 mt-2" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    icon: ExternalLink,
    number: "07",
    title: "Third-Party Links & Services",
    content: (
      <p className="text-sm text-[#64748B] leading-relaxed">
        Our website may reference external third-party tools, domain registrars, or cloud services. We do not control and are not responsible for the privacy practices or content of external sites.
      </p>
    ),
  },
  {
    icon: RefreshCw,
    number: "08",
    title: "Policy Updates",
    content: (
      <p className="text-sm text-[#64748B] leading-relaxed">
        Entelix Technologies Limited reserves the right to revise this Privacy Policy periodically to reflect service evolutions or statutory legal changes. The latest version is always accessible on this page.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="pt-16 pb-20 md:pt-20 md:pb-24 bg-[#F5F7FA] border-b border-[#E5E7EB]">
        <Container>
          <Reveal className="max-w-3xl mx-auto text-center space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0A4FE0]">
              Legal &amp; Privacy
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#101926] tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl mx-auto">
              Our transparent commitment to protecting your business data, project confidentiality, and personal information.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <div className="grid md:grid-cols-2 gap-8">
            {sections.map(({ icon: Icon, number, title, content }) => (
              <Card key={number} variant="white" padding="lg">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#0A4FE0]/10 flex items-center justify-center text-[#0A4FE0] flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A4FE0]">
                      Section {number}
                    </span>
                    <h2 className="text-xl font-bold text-[#101926] mt-0.5">
                      {title}
                    </h2>
                  </div>
                </div>
                {content}
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
