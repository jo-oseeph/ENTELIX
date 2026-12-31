import React from "react";
import type { Metadata } from "next";
import {
  Briefcase,
  CreditCard,
  Server,
  UserCheck,
  BookOpen,
  RefreshCw,
  ShieldAlert,
  Scale,
} from "lucide-react";
import { Container, Card, Reveal } from "@/components/ui";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms and Conditions",
  description:
    "Official terms of service, payment milestones, project delivery scope, and contractual terms for Entelix Technologies Limited clients.",
  path: "/terms",
});

const termsSections = [
  {
    icon: Briefcase,
    number: "01",
    title: "Services & Project Scope",
    content: (
      <p className="text-sm text-[#64748B] leading-relaxed">
        Entelix Technologies Limited provides custom software engineering, web application development, mobile development, and AI integration services. The precise scope, technical specifications, deliverables, and milestones for each engagement are defined separately in a written proposal or Service Level Agreement (SLA).
      </p>
    ),
  },
  {
    icon: CreditCard,
    number: "02",
    title: "Payment Milestones & Deposits",
    content: (
      <div className="space-y-3 text-[#64748B] text-sm leading-relaxed">
        <p>Our standard project billing structure operates on clear milestone-based invoicing:</p>
        <ul className="space-y-2 pt-1">
          {[
            "An upfront deposit of 30% of the total contract value is required before project kickoff.",
            "Intermediate progress payments may apply for phased multi-month projects as specified in the proposal.",
            "The remaining final balance is payable upon project completion, quality assurance signoff, and prior to production handover.",
            "Initial deposits are non-refundable once engineering and discovery phases have actively commenced.",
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
    icon: Server,
    number: "03",
    title: "Domain, Hosting & Third-Party Infrastructure",
    content: (
      <p className="text-sm text-[#64748B] leading-relaxed">
        Clients maintain primary ownership of their domain names, cloud hosting accounts, and third-party SaaS subscriptions unless explicitly contracted under a managed package. Entelix Technologies Limited is not liable for service disruptions caused by external hosting providers, domain registrar expirations, or third-party API outages.
      </p>
    ),
  },
  {
    icon: UserCheck,
    number: "04",
    title: "Client Obligations & Assets",
    content: (
      <div className="space-y-3 text-[#64748B] text-sm leading-relaxed">
        <p>Timely project delivery requires active client collaboration:</p>
        <ul className="space-y-2 pt-1">
          {[
            "Providing required assets, copy, logos, credentials, and brand guidelines in a timely manner.",
            "Ensuring all supplied content and media are legally owned or appropriately licensed by the client.",
            "Providing consolidated, timely feedback during milestone reviews to avoid project schedule shifts.",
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
    icon: BookOpen,
    number: "05",
    title: "Intellectual Property Ownership",
    content: (
      <p className="text-sm text-[#64748B] leading-relaxed">
        Upon full settlement of all outstanding invoices, full intellectual property rights for custom code, design assets, and deliverables are transferred to the client. Entelix Technologies Limited retains ownership of proprietary internal boilerplates, open-source modules, and reusable utility libraries utilized across multiple engagements.
      </p>
    ),
  },
  {
    icon: RefreshCw,
    number: "06",
    title: "Revisions & Change Requests",
    content: (
      <p className="text-sm text-[#64748B] leading-relaxed">
        Each project engagement includes a predefined number of revision rounds during design and staging phases as stipulated in the project agreement. Material additions to scope requested after agreement signing will be quoted separately as an addendum.
      </p>
    ),
  },
  {
    icon: ShieldAlert,
    number: "07",
    title: "Limitation of Liability",
    content: (
      <p className="text-sm text-[#64748B] leading-relaxed">
        To the maximum extent permitted by applicable law, Entelix Technologies Limited shall not be held liable for indirect, incidental, or consequential damages resulting from downtime, data loss, third-party platform alterations, or cyber events beyond our direct technical control.
      </p>
    ),
  },
  {
    icon: Scale,
    number: "08",
    title: "Governing Law & Jurisdiction",
    content: (
      <p className="text-sm text-[#64748B] leading-relaxed">
        These Terms and any contractual agreements entered into with Entelix Technologies Limited are governed by and construed in accordance with the laws of the Republic of Kenya. Any dispute shall be resolved through good-faith mediation prior to formal court arbitration in Nairobi, Kenya.
      </p>
    ),
  },
];

export default function TermsPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/terms" },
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
              Client Agreement
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#101926] tracking-tight">
              Terms &amp; Conditions
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl mx-auto">
              Clear, transparent guidelines governing our engineering engagements, payment milestones, and professional service deliverables.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <div className="grid md:grid-cols-2 gap-8">
            {termsSections.map(({ icon: Icon, number, title, content }) => (
              <Card key={number} variant="white" padding="lg">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#0A4FE0]/10 flex items-center justify-center text-[#0A4FE0] flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A4FE0]">
                      Clause {number}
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
