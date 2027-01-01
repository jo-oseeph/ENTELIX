'use client';

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CalendarCheck,
  ShieldCheck,
  Bell,
  Lock,
  Check,
  Users,
  Briefcase,
  UserCheck,
  Globe,
  X,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui";

const EASE = [0.22, 1, 0.36, 1] as const;
const DEMO_EMAIL = "entelixtech@gmail.com";

const problemsSolved = [
  {
    pain: "Manual day-counting errors",
    before: "Forgetting weekends, company off-days, or public holidays when calculating return dates.",
    after: "Automatically calculates end dates and exact return-to-work dates from your working week and holiday calendar.",
  },
  {
    pain: "Overlapping & conflicting requests",
    before: "Double-booked dates slipping through email threads or shared spreadsheets.",
    after: "Blocks overlapping pending or approved date ranges automatically at submission time.",
  },
  {
    pain: "Policy rules kept in HR’s head",
    before: "Manually checking tenure minimums, department eligibility, and max days per request.",
    after: "Enforces service-day minimums, organizational level rules, and request caps automatically.",
  },
  {
    pain: "Messy year-end rollovers",
    before: "Disputed leave balances and error-prone manual carry-forward spreadsheets.",
    after: "Runs leave-year renewals with carry-forward caps, expired-day tracking, and a full balance ledger.",
  },
  {
    pain: "Approval bottlenecks & lost emails",
    before: "Requests sitting unseen with no visibility into how long they have been waiting.",
    after: "Routes to reporting-line managers, flags requests waiting over 3 days, and sends in-app & email alerts.",
  },
  {
    pain: "Blind spots on who is out today",
    before: "Asking around in chat to figure out who is away this week.",
    after: "Live absence directory filterable by department and leave type, plus an Out This Week view.",
  },
];

const corePillars = [
  {
    title: "Calendar-Aware Leave Requests",
    summary:
      "Employees pick a start date and working days and immediately see their end and return-to-work dates.",
    icon: CalendarCheck,
    borderTop: "border-t-[#0B59ED]",
    iconBg: "bg-[#E4EDFE] text-[#0B59ED]",
    items: [
      "Custom Monday–Sunday working-week calendar",
      "Organization-wide public & company holiday exclusions",
      "Live end-date and return-date preview before submitting",
      "Automatic overlap and eligibility guardrails",
    ],
  },
  {
    title: "Automated Policies & Rollovers",
    summary:
      "Configure entitlements once and let Entelwork handle eligibility, accruals, and year-end renewals.",
    icon: ShieldCheck,
    borderTop: "border-t-sky-600",
    iconBg: "bg-sky-50 text-sky-600",
    items: [
      "Configurable leave types, caps, and eligibility rules",
      "Custom leave-year start dates and renewal processing",
      "Automatic carry-forward caps and expired-day tracking",
      "Immutable balance transaction ledger with attribution",
    ],
  },
  {
    title: "Reporting-Line Approvals & Alerts",
    summary:
      "Route every request to the right approvers with clear SLA visibility and dual-channel alerts.",
    icon: Bell,
    borderTop: "border-t-indigo-600",
    iconBg: "bg-indigo-50 text-indigo-600",
    items: [
      "Single or multi-manager reporting-line routing",
      "Decision tracking with required approval/rejection reasons",
      "Requests waiting over 3 days highlighted automatically",
      "Real-time in-app notifications plus transactional emails",
    ],
  },
  {
    title: "Granular Access & Auditability",
    summary:
      "Replace all-or-nothing admin roles with permission-based access and full organizational audit logs.",
    icon: Lock,
    borderTop: "border-t-emerald-600",
    iconBg: "bg-emerald-50 text-emerald-600",
    items: [
      "Granular per-user permissions across leave, org, and users",
      "Departments, executive/departmental levels & dept heads",
      "48-hour hashed account activation & brute-force lockout",
      "Audit trail logging actor, target, details, and IP address",
    ],
  },
];

const suitableFor = [
  {
    label: "Growing & Mid-Sized Companies (20–500+)",
    icon: Users,
    iconBg: "bg-[#E4EDFE] text-[#0B59ED]",
  },
  {
    label: "HR & People Operations Teams",
    icon: Briefcase,
    iconBg: "bg-sky-50 text-sky-600",
  },
  {
    label: "Department Heads & Team Leads",
    icon: UserCheck,
    iconBg: "bg-indigo-50 text-indigo-600",
  },
  {
    label: "Distributed, Hybrid & Multi-Schedule Teams",
    icon: Globe,
    iconBg: "bg-emerald-50 text-emerald-600",
  },
];

const howItWorks = [
  {
    number: "01",
    title: "Configure Calendar & Policies",
    description:
      "Set your working week, public holidays, departments, and leave entitlement rules.",
  },
  {
    number: "02",
    title: "Invite Your Team",
    description:
      "Send secure 48-hour activation links—leave balances initialize automatically.",
  },
  {
    number: "03",
    title: "Approve & Track Availability",
    description:
      "Review requests with full context and see who is out today or this week in real time.",
  },
];

const personaTabs = [
  {
    id: "hr",
    label: "For HR & Admins",
    headline: "Automated compliance without spreadsheet reconciliation.",
    points: [
      "Enforce tenure, department, and max-days-per-request rules automatically",
      "Run clean leave-year renewals with carry-forward caps and expired-day logs",
      "Audit every balance adjustment, department edit, and lifecycle event",
      "Grant granular permissions instead of broad all-or-nothing admin access",
    ],
  },
  {
    id: "managers",
    label: "For Managers",
    headline: "Fast, informed approvals across your reporting lines.",
    points: [
      "See pending requests routed specifically to your reporting lines",
      "Spot requests waiting longer than 3 days with automatic urgency flags",
      "Check who in your department is out today or this week before approving",
      "Approve or reject with documented reasons and instant employee alerts",
    ],
  },
  {
    id: "employees",
    label: "For Employees",
    headline: "Transparent self-service with zero guesswork.",
    points: [
      "View live balances across annual, sick, compassionate, maternity, and paternity leave",
      "Preview exact end dates and return-to-work dates before submitting",
      "Track pending approvals and past leave history in one clean workspace",
      "Receive instant in-app and email updates when requests are decided",
    ],
  },
] as const;

const COMPANY_SIZES = [
  "1 – 20 employees",
  "21 – 100 employees",
  "101 – 500 employees",
  "500+ employees",
];

function ProductMockupFrame({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[#E4E8EF] bg-white p-2 sm:p-3 shadow-[0_20px_50px_-15px_rgba(16,25,38,0.14)]">
      <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#F4F7FC]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

function EntelworkDemoModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [organization, setOrganization] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const resetAndClose = () => {
    setStatus("idle");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honey.trim()) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    setErrorMessage("");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${DEMO_EMAIL}`,
        {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `Entelwork Demo Request — ${organization}`,
            _template: "table",
            _replyto: email,
            _honey: honey,
            Organization: organization,
            "Contact Name": fullName,
            "Email Address": email,
            "Phone Number": phone,
            "Team Size": companySize || "Not specified",
            Message: message || "No additional message",
          }),
        }
      );
      const data = await res.json().catch(() => null);
      if (!res.ok || data?.success === "false" || data?.success === false) {
        throw new Error(data?.message || "Failed");
      }
      setStatus("success");
      setOrganization("");
      setFullName("");
      setEmail("");
      setPhone("");
      setCompanySize("");
      setMessage("");
      setHoney("");
    } catch (err) {
      const msg =
        err instanceof Error &&
        err.message !== "Failed" &&
        err.message !== "Failed to fetch"
          ? err.message
          : "";
      setErrorMessage(msg);
      setStatus("error");
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const fieldClasses =
    "w-full px-3.5 py-2.5 rounded-xl border border-[#CBD2DC] bg-[#F4F7FC]/60 text-[#101926] text-sm placeholder:text-[#64748B]/75 outline-none transition-all focus:bg-white focus:border-[#0B59ED] focus:ring-4 focus:ring-[#0B59ED]/10";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="entelwork-demo-title"
      onClick={resetAndClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101926]/60 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-3xl bg-white border border-[#E4E8EF] p-6 sm:p-8 shadow-[0_24px_60px_-12px_rgba(16,25,38,0.28)] max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close demo request modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F4F7FC] hover:bg-[#E4E8EF] text-[#64748B] hover:text-[#101926] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {status === "success" ? (
          <div className="py-6 text-center space-y-5">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3
                id="entelwork-demo-title"
                className="text-xl font-bold text-[#101926]"
              >
                Thank You for Contacting Us
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                We&apos;ve received your Entelwork demo request. Our team will
                reach out to you within 24 hours.
              </p>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-[#0B59ED] hover:bg-[#0949C6] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <h3
                id="entelwork-demo-title"
                className="text-xl font-bold text-[#101926] tracking-tight"
              >
                Request an Entelwork Demo
              </h3>
              <p className="text-sm text-[#64748B] mt-1">
                See how Entelwork automates leave policies, reporting-line
                approvals, and team availability.
              </p>
            </div>

            {status === "error" && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-2.5 text-sm">
                <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                <span>
                  {errorMessage ? `${errorMessage} ` : "Unable to send your request right now. "}
                  Please email{" "}
                  <a
                    href={`mailto:${DEMO_EMAIL}`}
                    className="font-semibold underline"
                  >
                    {DEMO_EMAIL}
                  </a>
                  .
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div>
                <label
                  htmlFor="ew-org"
                  className="block text-xs font-medium text-[#334155] mb-1.5"
                >
                  Organization Name{" "}
                  <span className="text-[#0B59ED]" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="ew-org"
                  type="text"
                  required
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="e.g. Acme Logistics Ltd"
                  className={fieldClasses}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="ew-name"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Your Name{" "}
                    <span className="text-[#0B59ED]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="ew-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full name"
                    className={fieldClasses}
                  />
                </div>
                <div>
                  <label
                    htmlFor="ew-phone"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Phone Number{" "}
                    <span className="text-[#0B59ED]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="ew-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+254 700 000 000"
                    className={fieldClasses}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="ew-email"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Work Email{" "}
                    <span className="text-[#0B59ED]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="ew-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className={fieldClasses}
                  />
                </div>
                <div>
                  <label
                    htmlFor="ew-size"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Team Size{" "}
                    <span className="text-[#0B59ED]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <select
                    id="ew-size"
                    required
                    value={companySize}
                    onChange={(e) => setCompanySize(e.target.value)}
                    className={`${fieldClasses} ${
                      companySize ? "text-[#101926]" : "text-[#64748B]"
                    }`}
                  >
                    <option value="">Select team size</option>
                    {COMPANY_SIZES.map((s) => (
                      <option key={s} value={s} className="text-[#101926]">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="ew-message"
                  className="block text-xs font-medium text-[#334155] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="ew-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your leave policies, approval structure, or preferred demo time..."
                  className={`${fieldClasses} resize-none`}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-5 py-2.5 rounded-full border border-[#CBD2DC] text-sm font-medium text-[#64748B] hover:text-[#101926] hover:bg-[#F4F7FC] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B59ED] hover:bg-[#0949C6] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
                >
                  {status === "submitting" && (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  )}
                  <span>{status === "submitting" ? "Sending..." : "Submit"}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function EntelworkLanding() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<(typeof personaTabs)[number]["id"]>("hr");
  const currentPersona =
    personaTabs.find((t) => t.id === activeTab) ?? personaTabs[0];

  return (
    <div className="bg-white">
      {/* Section 1: Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FC] to-white border-b border-[#E4E8EF]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#0B59ED]/[0.05] blur-3xl"
        />
        <Container className="relative z-10 py-10 sm:py-16 lg:py-20">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex flex-col items-center">
              <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#0B59ED]">
                ENTELWORK
              </span>
              <span className="mt-2 h-[2px] w-10 rounded-full bg-[#0B59ED]" />
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="space-y-6"
            >
              <h1 className="text-3xl sm:text-4xl lg:text-[3rem] font-extrabold tracking-tight leading-[1.12]">
                <span className="text-[#0B59ED]">Leave Management</span>{" "}
                <span className="text-[#101926]">at Ease.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-xl">
                Calculate working days around your custom calendar and holidays,
                route approvals through real reporting lines, and track
                real-time team availability—all in one secure workspace.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="group inline-flex items-center gap-3 pl-6 pr-2 py-2.5 rounded-full bg-[#0B59ED] hover:bg-[#0949C6] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  <span>Request a Demo</span>
                  <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 pl-5 pr-2 py-2.5 rounded-full bg-white border border-[#CBD2DC] hover:border-[#0B59ED]/40 text-[#101926] text-sm font-semibold transition-colors"
                >
                  <span>Start Your Project</span>
                  <span className="w-8 h-8 rounded-full bg-[#E4EDFE] text-[#0B59ED] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>

              <div className="flex items-center gap-2.5 pt-1 text-xs sm:text-sm text-[#64748B] font-medium">
                <span className="w-2 h-2 rounded-full bg-[#0B59ED]" />
                <span>
                  Built for HR teams, department leads, and growing organizations.
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <ProductMockupFrame
                src="/projects/el.png"
                alt="Entelwork My Leave self-service workspace showing leave balances and pending approvals"
                priority
              />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Section 2: Problems Entelwork Solves */}
      <section className="py-16 md:py-24 bg-white border-b border-[#E4E8EF]">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="max-w-2xl md:mx-auto md:text-center space-y-3 mb-12"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0B59ED]">
              WHY ENTELWORK
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#101926] tracking-tight">
              Replace Spreadsheets and Email Chains With Policy Control.
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              Every rule your HR team used to track by hand is enforced
              automatically from request submission to year-end rollover.
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Left: Without Entelwork */}
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="rounded-2xl border border-[#E4E8EF] bg-[#F4F7FC]/60 p-6 sm:p-8 flex flex-col"
            >
              <div className="pb-4 border-b border-[#E4E8EF]">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                  Without Entelwork
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-[#101926] mt-1">
                  Spreadsheets &amp; Email Chains
                </h3>
              </div>
              <ul className="divide-y divide-[#E4E8EF] flex-1">
                {problemsSolved.map((item) => (
                  <li key={item.pain} className="py-4 flex items-start gap-3">
                    <X className="w-4 h-4 text-[#64748B] flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-[#101926]">
                        {item.pain}
                      </p>
                      <p className="text-xs sm:text-sm text-[#64748B] mt-0.5 leading-relaxed">
                        {item.before}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right: With Entelwork */}
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="rounded-2xl border border-[#E4E8EF] border-t-[3px] border-t-[#0B59ED] bg-white p-6 sm:p-8 shadow-sm flex flex-col"
            >
              <div className="pb-4 border-b border-[#E4E8EF]">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B59ED]">
                  With Entelwork
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-[#101926] mt-1">
                  Policy-Driven Leave Platform
                </h3>
              </div>
              <ul className="divide-y divide-[#E4E8EF] flex-1">
                {problemsSolved.map((item) => (
                  <li key={item.pain} className="py-4 flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#0B59ED] flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-[#101926]">
                        {item.pain}
                      </p>
                      <p className="text-xs sm:text-sm text-[#64748B] mt-0.5 leading-relaxed">
                        {item.after}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Section 3: 4-Pillar Core Features */}
      <section
        id="features"
        className="py-16 md:py-24 bg-[#F4F7FC] border-b border-[#E4E8EF]"
      >
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="max-w-2xl md:mx-auto md:text-center space-y-3 mb-12"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0B59ED]">
              CAPABILITIES
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#101926] tracking-tight">
              Built Around Real Organizational Rules.
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              From working-day calculations to immutable balance ledgers and
              granular permissions.
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 lg:gap-8">
            {corePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                  className={`rounded-2xl bg-white border border-[#E4E8EF] border-t-[3px] ${pillar.borderTop} p-6 sm:p-8 shadow-sm space-y-5`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-full ${pillar.iconBg} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#101926]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#64748B] mt-1 leading-relaxed">
                        {pillar.summary}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {pillar.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl bg-[#F4F7FC]/75 px-3.5 py-2.5 text-sm text-[#101926]"
                      >
                        <Check className="w-4 h-4 text-[#0B59ED] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Section 4: Employees & Reporting Lines Showcase (el2.jpeg) */}
      <section className="py-16 md:py-24 bg-white border-b border-[#E4E8EF] overflow-x-clip">
        <Container>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <ProductMockupFrame
                src="/projects/el2.jpeg"
                alt="Entelwork Employees directory showing departments, reporting lines, and activation status"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="space-y-5"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0B59ED]">
                ORGANIZATION &amp; PEOPLE
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#101926] tracking-tight">
                Structure Teams, Reporting Lines &amp; Access.
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                Manage employee records, departments, executive and departmental
                positions, and multi-manager reporting lines from one directory.
              </p>
              <ul className="space-y-3 pt-1">
                {[
                  "Track active staff, pending activations, and unassigned line managers",
                  "Onboard staff with 48-hour hashed activation links",
                  "Assign granular permissions per user instead of broad admin roles",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#101926]"
                  >
                    <Check className="w-4 h-4 text-[#0B59ED] flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Section 5: Notifications & Approvals Showcase (el3.jpeg) */}
      <section className="py-16 md:py-24 bg-[#F4F7FC] border-b border-[#E4E8EF] overflow-x-clip">
        <Container>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="space-y-5"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0B59ED]">
                APPROVALS &amp; ALERTS
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#101926] tracking-tight">
                Never Miss a Request or Approval Update.
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                Keep managers and employees aligned with a real-time in-app
                notification center paired with transactional HTML emails.
              </p>
              <ul className="space-y-3 pt-1">
                {[
                  "Instant alerts when new leave requests enter the queue",
                  "Requests waiting longer than 3 days are flagged automatically",
                  "Email and in-app updates for approvals, rejections, and HR alerts",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#101926]"
                  >
                    <Check className="w-4 h-4 text-[#0B59ED] flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <ProductMockupFrame
                src="/projects/el3.jpeg"
                alt="Entelwork Notifications center displaying unread leave request alerts"
              />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Section 6: Role-Based Value Tabs */}
      <section className="py-16 md:py-24 bg-white border-b border-[#E4E8EF]">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center space-y-3 mb-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0B59ED]">
                BUILT FOR EVERY ROLE
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101926] tracking-tight">
                Clarity for HR, Managers, and Employees.
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {personaTabs.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#101926] text-white"
                        : "bg-[#F4F7FC] text-[#64748B] hover:text-[#101926] border border-[#E4E8EF]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[#E4E8EF] bg-[#F4F7FC]/60 p-6 sm:p-8 space-y-5">
              <h3 className="text-xl font-bold text-[#101926]">
                {currentPersona.headline}
              </h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {currentPersona.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 rounded-xl bg-white border border-[#E4E8EF] px-4 py-3 text-sm text-[#101926]"
                  >
                    <Check className="w-4 h-4 text-[#0B59ED] flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Section 7: Who It's For & How It Works */}
      <section className="py-16 md:py-24 bg-[#F4F7FC] border-b border-[#E4E8EF]">
        <Container>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <motion.div
              id="solutions"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="rounded-2xl bg-white border border-[#E4E8EF] p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0B59ED]">
                  WHO IT&apos;S FOR
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101926] tracking-tight">
                  Designed for Growing Teams That Outgrew Spreadsheets.
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {suitableFor.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#E4E8EF] bg-[#F4F7FC]/60 p-4 flex items-center gap-3"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center flex-shrink-0`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-semibold text-[#101926] leading-snug">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              id="how-it-works"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="rounded-2xl bg-white border border-[#E4E8EF] p-6 sm:p-8 shadow-sm space-y-6"
            >
              <div className="space-y-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0B59ED]">
                  HOW IT WORKS
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101926] tracking-tight">
                  Launch Your Workspace in Three Steps.
                </h2>
              </div>

              <div className="space-y-3">
                {howItWorks.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-[#E4E8EF] bg-[#F4F7FC]/60 p-4 flex items-start gap-4"
                  >
                    <span className="font-mono text-xs font-bold text-[#0B59ED] bg-[#E4EDFE] px-2.5 py-1 rounded-lg flex-shrink-0">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-[#101926]">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#64748B] mt-0.5 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Section 8: Final CTA */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="max-w-5xl mx-auto rounded-3xl bg-[#101926] px-6 py-12 sm:px-12 sm:py-16 text-center space-y-6"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              Ready to Retire Your Leave Spreadsheets?
            </h2>
            <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto leading-relaxed">
              See how Entelwork automates leave policies, reporting-line
              approvals, and live team availability for your organization.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2.5 rounded-full bg-[#0B59ED] hover:bg-[#0949C6] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Request a Demo</span>
                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <Calendar className="w-4 h-4" />
                </span>
              </button>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2.5 rounded-full border border-white/20 bg-white/10 hover:bg-white/15 text-white text-sm font-semibold transition-colors"
              >
                <span>Start Your Project</span>
                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>

      <EntelworkDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
