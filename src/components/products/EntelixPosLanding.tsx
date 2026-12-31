'use client';

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Compass,
  ShoppingCart,
  Package,
  Building2,
  BarChart3,
  Check,
  ShoppingBasket,
  Hammer,
  Sparkles,
  PackageCheck,
  Calendar,
  X,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui";

const EASE = [0.22, 1, 0.36, 1] as const;
const DEMO_EMAIL = "entelixtech@gmail.com";
const POS_REGISTER_URL = "https://entelpos.entelix.co.ke/register";

const capabilities = [
  {
    title: "Sales, Checkout & Shifts",
    summary:
      "Serve customers faster at the counter and close every shift with confidence.",
    icon: ShoppingCart,
    borderTop: "border-t-[#0B59ED]",
    iconBg: "bg-[#E4EDFE] text-[#0B59ED]",
    items: [
      "Quick checkout with barcode scan and instant search",
      "Accept cash, M-Pesa, bank, card, or split payments",
      "Monitor every sale and cash movement per shift",
      "End-of-shift cash reconciliation with zero guesswork",
    ],
  },
  {
    title: "Stock & Inventory",
    summary:
      "Stop guessing what is on your shelves and catch shortages before you lose a sale.",
    icon: Package,
    borderTop: "border-t-sky-600",
    iconBg: "bg-sky-50 text-sky-600",
    items: [
      "Live stock levels updated automatically on every sale",
      "Low-stock alerts before fast-moving items run out",
      "Buy in bulk and sell in single units automatically",
      "Record new deliveries and verify shelf counts easily",
    ],
  },
  {
    title: "Branches & Staff",
    summary:
      "Run all your shops from one account and control what each worker can see or do.",
    icon: Building2,
    borderTop: "border-t-indigo-600",
    iconBg: "bg-indigo-50 text-indigo-600",
    items: [
      "Monitor branch sales and stock from anywhere",
      "Move stock between branches with tracking",
      "Secure, role-based access for managers and cashiers",
      "Track what each staff member sold or refunded",
    ],
  },
  {
    title: "Reports & Analytics",
    summary:
      "See how much you sold, what is making money, and where your business stands.",
    icon: BarChart3,
    borderTop: "border-t-emerald-600",
    iconBg: "bg-emerald-50 text-emerald-600",
    items: [
      "Sales reporting",
      "Inventory reporting",
      "Transaction history",
      "Business performance insights",
    ],
  },
];

const retailVerticals = [
  {
    label: "Supermarkets & Mini-Marts",
    icon: ShoppingBasket,
    iconBg: "bg-[#E4EDFE] text-[#0B59ED]",
  },
  {
    label: "Hardware & Building Supplies",
    icon: Hammer,
    iconBg: "bg-amber-50 text-amber-600",
  },
  {
    label: "Cosmetics & Beauty Shops",
    icon: Sparkles,
    iconBg: "bg-rose-50 text-rose-600",
  },
  {
    label: "Wholesale & General Retail Stores",
    icon: PackageCheck,
    iconBg: "bg-emerald-50 text-emerald-600",
  },
];

const howItWorksSteps = [
  {
    number: "01",
    title: "Set Up Your Business",
    description:
      "Create your account and get your store ready in minutes.",
  },
  {
    number: "02",
    title: "Add Products and Team",
    description:
      "Build your product catalogue and bring your team on board.",
  },
  {
    number: "03",
    title: "Start Selling",
    description:
      "Serve customers faster and track your sales and stock in real time.",
  },
];

const BUSINESS_TYPES = [
  "Supermarkets & Mini-Marts",
  "Hardware & Building Supplies",
  "Cosmetics & Beauty Shops",
  "Wholesale & General Retail",
  "Other",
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
          className="object-contain"
        />
      </div>
    </div>
  );
}

function DemoRequestModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [businessName, setBusinessName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [secondName, setSecondName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState("");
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
            _subject: `Entelix POS Demo Request — ${businessName}`,
            _template: "table",
            _replyto: email,
            _honey: honey,
            "Business Name": businessName,
            "Contact Name": `${firstName} ${secondName}`.trim(),
            "Phone Number": phone,
            "Email Address": email,
            "Business Type": businessType || "Not specified",
            Message: message || "No additional message",
          }),
        }
      );
      const data = await res.json().catch(() => null);
      if (!res.ok || data?.success === "false" || data?.success === false) {
        throw new Error(data?.message || "Failed");
      }
      setStatus("success");
      setBusinessName("");
      setFirstName("");
      setSecondName("");
      setPhone("");
      setEmail("");
      setBusinessType("");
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
      aria-labelledby="demo-modal-title"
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
                id="demo-modal-title"
                className="text-xl font-bold text-[#101926]"
              >
                Thank You for Contacting Us
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                We&apos;ve received your demo request. Our team will reach out to
                you within 24 hours.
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
                id="demo-modal-title"
                className="text-xl font-bold text-[#101926] tracking-tight"
              >
                Request an Entelix POS Demo
              </h3>
              <p className="text-sm text-[#64748B] mt-1">
                Tell us about your retail business and our team will schedule a
                walkthrough.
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
                  htmlFor="demo-business-name"
                  className="block text-xs font-medium text-[#334155] mb-1.5"
                >
                  Business Name{" "}
                  <span className="text-[#0B59ED]" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="demo-business-name"
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Horizon Mini-Mart"
                  className={fieldClasses}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="demo-first-name"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    First Name{" "}
                    <span className="text-[#0B59ED]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="demo-first-name"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className={fieldClasses}
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-second-name"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Second Name{" "}
                    <span className="text-[#0B59ED]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="demo-second-name"
                    type="text"
                    required
                    value={secondName}
                    onChange={(e) => setSecondName(e.target.value)}
                    placeholder="Second name"
                    className={fieldClasses}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="demo-phone"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Phone Number{" "}
                    <span className="text-[#0B59ED]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="demo-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+254 700 000 000"
                    className={fieldClasses}
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-email"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Email Address{" "}
                    <span className="text-[#0B59ED]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@business.com"
                    className={fieldClasses}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-business-type"
                  className="block text-xs font-medium text-[#334155] mb-1.5"
                >
                  Business Type{" "}
                  <span className="text-[#0B59ED]" aria-hidden="true">
                    *
                  </span>
                </label>
                <select
                  id="demo-business-type"
                  required
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className={`${fieldClasses} ${
                    businessType ? "text-[#101926]" : "text-[#64748B]"
                  }`}
                >
                  <option value="">Select business type</option>
                  {BUSINESS_TYPES.map((bt) => (
                    <option key={bt} value={bt} className="text-[#101926]">
                      {bt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-message"
                  className="block text-xs font-medium text-[#334155] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="demo-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Number of branches, preferred demo time, or specific questions..."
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

export default function EntelixPosLanding() {
  const [demoOpen, setDemoOpen] = useState(false);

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
                ENTELIX RETAIL POS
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
              <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-tight leading-[1.12]">
                <span className="text-[#0B59ED]">Run Your Retail</span>{" "}
                <span className="text-[#101926]">
                  Business With Complete Control.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-xl">
                Manage sales, inventory, branches and your team from one connected
                platform. Get a clearer view of your operations and make better
                business decisions.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={POS_REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 pl-6 pr-2 py-2.5 rounded-full bg-[#0B59ED] hover:bg-[#0949C6] text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <span>Start a Free Trial</span>
                  <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>

                <a
                  href="#features"
                  className="group inline-flex items-center gap-3 pl-2 pr-6 py-2.5 rounded-full bg-white border border-[#CBD2DC] hover:border-[#0B59ED]/40 text-[#101926] text-sm font-semibold transition-colors"
                >
                  <span className="w-8 h-8 rounded-full bg-[#E4EDFE] text-[#0B59ED] flex items-center justify-center">
                    <Compass className="w-4 h-4" />
                  </span>
                  <span>Explore Features</span>
                </a>
              </div>

              <div className="flex items-center gap-2.5 pt-1 text-xs sm:text-sm text-[#64748B] font-medium">
                <span className="w-2 h-2 rounded-full bg-[#0B59ED]" />
                <span>Built for modern retail businesses.</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <ProductMockupFrame
                src="/projects/hero.png"
                alt="Entelix POS retail point-of-sale and dashboard interface"
                priority
              />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Section 2: Capabilities */}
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
              Everything You Need. One Connected Platform.
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              Run your counter, track your stock, balance every shift, and see
              how your business is doing — all from one place.
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 lg:gap-8">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.article
                  key={cap.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                  className={`rounded-2xl bg-white border border-[#E4E8EF] border-t-[3px] ${cap.borderTop} p-6 sm:p-8 shadow-sm space-y-5`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-full ${cap.iconBg} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#101926]">
                        {cap.title}
                      </h3>
                      <p className="text-sm text-[#64748B] mt-1 leading-relaxed">
                        {cap.summary}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {cap.items.map((item) => (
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

      {/* Section 3: Inventory Showcase */}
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
                src="/projects/inv.png"
                alt="Entelix POS inventory management screen showing branch stock levels and movements"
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
                INVENTORY CONTROL
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#101926] tracking-tight">
                Know Your Stock. Manage It Better.
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                Monitor inventory, manage stock movements, and maintain clear
                visibility across all your branches from one place.
              </p>
              <ul className="space-y-3 pt-1">
                {[
                  "Live stock levels across every branch",
                  "Stock receiving, counts, and adjustments",
                  "Inter-branch stock transfers with full history",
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

      {/* Section 4: Who It's For & How It Works */}
      <section className="py-16 md:py-24 bg-[#F4F7FC] border-b border-[#E4E8EF]">
        <Container>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Left Card: Who It's For */}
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
                  Built for the Way Retail Businesses Operate.
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {retailVerticals.map((item) => {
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

            {/* Right Card: How It Works */}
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
                  Get Your Business Running With Entelix POS.
                </h2>
              </div>

              <div className="space-y-3">
                {howItWorksSteps.map((step) => (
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

      {/* Section 5: Final CTA */}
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
              Take Control of Your Retail Operations.
            </h2>
            <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto leading-relaxed">
              Bring your sales, inventory and business operations together with
              Entelix POS.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href={POS_REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2.5 rounded-full bg-[#0B59ED] hover:bg-[#0949C6] text-white text-sm font-semibold transition-colors"
              >
                <span>Start a Free Trial</span>
                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>

              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-white/20 bg-white/10 hover:bg-white/15 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Request a Demo</span>
              </button>
            </div>
          </motion.div>
        </Container>
      </section>

      <DemoRequestModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
