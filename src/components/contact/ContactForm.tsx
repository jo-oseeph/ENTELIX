'use client';

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, AlertCircle, Loader2, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { getProductBySlug } from "@/data/products";

const RECEIVING_EMAIL = "entelixtech@gmail.com";

const BUDGETS = [
  "Under KSh 50,000",
  "KSh 50,000 – KSh 150,000",
  "KSh 150,000 – KSh 300,000",
  "KSh 300,000+",
  "To be determined",
];

const TIMELINES = [
  "Immediate (ASAP)",
  "Within 1 month",
  "1 – 3 months",
  "3+ months",
  "Flexible",
];

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  budget: "",
  timeline: "",
  description: "",
};

export default function ContactForm() {
  const searchParams = useSearchParams();
  const productSlug = searchParams.get("product");
  const selectedProduct = productSlug ? getProductBySlug(productSlug) : undefined;

  const [form, setForm] = useState(() => ({
    ...initialForm,
    description: selectedProduct
      ? `I would like to request a demo of ${selectedProduct.name} for our business.`
      : "",
  }));
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [whatsappUrl, setWhatsappUrl] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    const message = [
      "New Project Inquiry — Entelix Technologies",
      "",
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      selectedProduct ? `Product Interest: ${selectedProduct.name}` : null,
      form.phone ? `Phone / WhatsApp: ${form.phone}` : null,
      form.company ? `Company / Organization: ${form.company}` : null,
      form.budget ? `Estimated Budget: ${form.budget}` : null,
      form.timeline ? `Timeline: ${form.timeline}` : null,
      "",
      "Project Overview:",
      form.description,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    const url = siteConfig.socials.whatsapp(message);
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");

    try {
      await fetch(`https://formsubmit.co/ajax/${RECEIVING_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New Project Inquiry from ${form.fullName} (${form.company || "Individual"})`,
          ...form,
        }),
      });
    } catch {
      // Email backup is best-effort; WhatsApp handoff already succeeded.
    }

    setStatus("success");
    setForm(initialForm);
  };

  const inputClasses =
    "w-full px-4 py-3.5 rounded-2xl border border-white/10 bg-[#101926] text-white text-sm placeholder:text-white/20 outline-none transition-all duration-200 focus:border-[#0A4FE0] focus:ring-4 focus:ring-[#0A4FE0]/20";

  return (
    <div className="rounded-[2rem] border border-white/10 bg-[#141E2E]/90 p-7 sm:p-10">
      <div className="mb-7 pb-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Send a Project Brief
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Typical response within 24 hours.
          </p>
        </div>
        {selectedProduct && (
          <span className="inline-flex items-center rounded-full border border-[#0A4FE0]/40 bg-[#0A4FE0]/15 px-3 py-1 text-xs font-medium text-[#60A5FA]">
            Demo Request: {selectedProduct.name}
          </span>
        )}
      </div>

      {status === "success" && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm space-y-2">
            <div>
              <p className="font-semibold text-white">Inquiry prepared for WhatsApp.</p>
              <p className="text-emerald-200/80 mt-0.5">
                Your project details have been formatted and opened in WhatsApp. If it didn&apos;t open automatically, click below.
              </p>
            </div>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white underline underline-offset-4 hover:text-emerald-200 transition-colors"
              >
                <span>Open in WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-white">Unable to submit form</p>
            <p className="text-red-200/80 mt-0.5">
              Please reach out directly at info@entelix.co.ke or via WhatsApp.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="fullName"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2"
            >
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Jane Doe"
              className={inputClasses}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="jane@company.com"
              className={inputClasses}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="phone"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2"
            >
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+254 700 000 000"
              className={inputClasses}
            />
          </div>

          <div>
            <label
              htmlFor="company"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2"
            >
              Company
            </label>
            <input
              id="company"
              name="company"
              type="text"
              value={form.company}
              onChange={handleChange}
              placeholder="Organization name"
              className={inputClasses}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="budget"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2"
            >
              Estimated Budget
            </label>
            <select
              id="budget"
              name="budget"
              value={form.budget}
              onChange={handleChange}
              className={`${inputClasses} ${form.budget ? "text-white" : "text-white/20"}`}
            >
              <option value="" className="bg-[#101926]">
                Select range
              </option>
              {BUDGETS.map((b) => (
                <option key={b} value={b} className="bg-[#101926]">
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="timeline"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2"
            >
              Timeline
            </label>
            <select
              id="timeline"
              name="timeline"
              value={form.timeline}
              onChange={handleChange}
              className={`${inputClasses} ${form.timeline ? "text-white" : "text-white/20"}`}
            >
              <option value="" className="bg-[#101926]">
                Select timeline
              </option>
              {TIMELINES.map((t) => (
                <option key={t} value={t} className="bg-[#101926]">
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="description"
            className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2"
          >
            Project Overview
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            required
            value={form.description}
            onChange={handleChange}
            placeholder="Briefly describe what you'd like to build or improve..."
            className={`${inputClasses} resize-none`}
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="group/btn inline-flex items-center justify-between gap-6 w-full pl-7 pr-2.5 py-3 rounded-full bg-white hover:bg-gray-100 text-[#101926] text-sm font-semibold transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
          >
            <span>
              {status === "submitting" ? "Sending Inquiry..." : "Send Inquiry"}
            </span>
            <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform">
              {status === "submitting" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-3.5 h-3.5" />
              )}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
