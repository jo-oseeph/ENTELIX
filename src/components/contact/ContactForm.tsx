'use client';

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, AlertCircle, Loader2, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { getProductBySlug } from "@/data/products";

const RECEIVING_EMAIL = siteConfig.email;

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
  const [honey, setHoney] = useState("");

  useEffect(() => {
    if (status !== "success") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStatus("idle");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [status]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honey.trim()) {
      setStatus("error");
      return;
    }
    setStatus("submitting");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${RECEIVING_EMAIL}`, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New Project Inquiry — ${form.fullName}${form.company ? ` (${form.company})` : ""}`,
          _template: "table",
          _replyto: form.email,
          _honey: honey,
          _autoresponse:
            "Thank you for contacting Entelix Technologies Limited. We have received your project inquiry and a member of our team will reach out to you within 24 hours.",
          "Client Name": form.fullName,
          "Email Address": form.email,
          "Phone Number": form.phone,
          "Company / Organization": form.company || "Not specified",
          ...(selectedProduct
            ? { "Product Interest": selectedProduct.name }
            : {}),
          "Estimated Budget": form.budget || "Not specified",
          "Target Timeline": form.timeline || "Not specified",
          "Project Overview": form.description,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || data?.success === "false" || data?.success === false) {
        throw new Error("Submission failed");
      }
      setStatus("success");
      setHoney("");
      setForm({
        ...initialForm,
        description: selectedProduct
          ? `I would like to request a demo of ${selectedProduct.name} for our business.`
          : "",
      });
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const inputClasses =
    "w-full px-4 py-3 rounded-xl border border-[#CBD5E1] bg-[#F1F5F9]/80 text-[#101926] text-sm placeholder:text-[#64748B]/75 shadow-[inset_0_1px_2px_rgba(16,25,38,0.04)] outline-none transition-all duration-200 hover:border-[#94A3B8] focus:bg-white focus:border-[#0A4FE0] focus:ring-4 focus:ring-[#0A4FE0]/10 focus:shadow-none";

  return (
    <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-9 shadow-[0_24px_60px_-15px_rgba(16,25,38,0.14),0_8px_20px_-6px_rgba(16,25,38,0.08)] ring-1 ring-[#101926]/[0.03]">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-[#101926] tracking-tight">
          Send a Project Brief
        </h2>
        {selectedProduct && (
          <span className="inline-flex items-center rounded-full border border-[#0A4FE0]/25 bg-[#EBF2FE] px-3 py-1 text-xs font-medium text-[#0A4FE0]">
            Demo Request: {selectedProduct.name}
          </span>
        )}
      </div>

      {status === "success" && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-success-title"
          onClick={() => setStatus("idle")}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101926]/55 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-[2rem] bg-white border border-[#E5E7EB] p-7 sm:p-9 text-center shadow-[0_24px_60px_-12px_rgba(16,25,38,0.28)] space-y-5"
          >
            <button
              type="button"
              onClick={() => setStatus("idle")}
              aria-label="Close confirmation"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F5F7FA] hover:bg-[#E5E7EB] text-[#64748B] hover:text-[#101926] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mx-auto w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h3
                id="inquiry-success-title"
                className="text-xl font-bold text-[#101926] tracking-tight"
              >
                Inquiry Received
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                We&apos;ve received your project details. A member of our team will reach out to you within 24 hours. Thank you.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-[#101926] hover:bg-[#1E293B] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-red-950">Unable to submit form</p>
            <p className="text-red-800 mt-0.5">
              The submission timed out or could not be delivered. Please email us directly at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold underline underline-offset-2"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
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
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-medium text-[#334155] mb-1.5"
            >
              Full Name <span className="text-[#0A4FE0]" aria-hidden="true">*</span>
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
              className="block text-xs font-medium text-[#334155] mb-1.5"
            >
              Email Address <span className="text-[#0A4FE0]" aria-hidden="true">*</span>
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
              className="block text-xs font-medium text-[#334155] mb-1.5"
            >
              Phone Number <span className="text-[#0A4FE0]" aria-hidden="true">*</span>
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
              className="block text-xs font-medium text-[#334155] mb-1.5"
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
              className="block text-xs font-medium text-[#334155] mb-1.5"
            >
              Estimated Budget
            </label>
            <select
              id="budget"
              name="budget"
              value={form.budget}
              onChange={handleChange}
              className={`${inputClasses} ${form.budget ? "text-[#101926]" : "text-[#64748B]"}`}
            >
              <option value="">
                Select range
              </option>
              {BUDGETS.map((b) => (
                <option key={b} value={b} className="text-[#101926]">
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="timeline"
              className="block text-xs font-medium text-[#334155] mb-1.5"
            >
              Timeline
            </label>
            <select
              id="timeline"
              name="timeline"
              value={form.timeline}
              onChange={handleChange}
              className={`${inputClasses} ${form.timeline ? "text-[#101926]" : "text-[#64748B]"}`}
            >
              <option value="">
                Select timeline
              </option>
              {TIMELINES.map((t) => (
                <option key={t} value={t} className="text-[#101926]">
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-xs font-medium text-[#334155] mb-1.5"
          >
            Project Overview <span className="text-[#0A4FE0]" aria-hidden="true">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            required
            value={form.description}
            onChange={handleChange}
            placeholder="Tell us what you want the software to do, who will use it, and what you want to achieve..."
            className={`${inputClasses} resize-none`}
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="group/btn inline-flex items-center justify-between gap-6 w-full pl-7 pr-2.5 py-3 rounded-full bg-[#101926] hover:bg-[#1E293B] text-white text-sm font-semibold shadow-sm transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
          >
            <span>
              {status === "submitting" ? "Sending Inquiry..." : "Send Inquiry"}
            </span>
            <span className="w-8 h-8 rounded-full bg-white text-[#101926] flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform">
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
