'use client';

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [honey, setHoney] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honey.trim()) {
      setStatus("error");
      return;
    }
    if (!email.trim()) return;
    setStatus("submitting");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: "New Product Updates Subscription — Entelix Technologies Limited",
          _template: "table",
          _replyto: email.trim(),
          _honey: honey,
          "Subscriber Email": email.trim(),
          Source: "Footer Product Updates",
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || data?.success === "false" || data?.success === false) {
        throw new Error("Failed");
      }
      setStatus("success");
      setHoney("");
      setEmail("");
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <div className="py-7 border-b border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <p className="text-sm font-medium text-gray-300">
        Subscribe to get our latest product updates.
      </p>

      <div className="w-full md:max-w-sm">
        {status === "success" ? (
          <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Subscribed to product updates.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex items-center rounded-full border border-white/15 bg-white/[0.05] p-1 focus-within:border-[#60A5FA] transition-colors"
          >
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
            <label htmlFor="footer-newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/30 outline-none"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="group inline-flex items-center gap-2 rounded-full bg-white hover:bg-gray-100 text-[#101926] pl-4 pr-1.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60 flex-shrink-0"
            >
              <span>{status === "submitting" ? "Sending" : "Subscribe"}</span>
              <span className="w-6 h-6 rounded-full bg-[#101926] text-white flex items-center justify-center">
                {status === "submitting" ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                )}
              </span>
            </button>
          </form>
        )}
        {status === "error" && (
          <p className="mt-2 text-xs text-red-400">
            Could not subscribe right now. Please email {siteConfig.email}.
          </p>
        )}
      </div>
    </div>
  );
}
