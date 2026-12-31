'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { siteConfig } from "@/data/site";

const navLinks = siteConfig.navLinks;
const EASE = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 12);
  });

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      setScrolled(window.scrollY > 12);
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-[#101926]/40 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>

      <header
        className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
          scrolled
            ? "border-[#E5E7EB] bg-white/95 backdrop-blur-xl shadow-[0_10px_30px_-6px_rgba(16,25,38,0.18)]"
            : "border-[#E5E7EB]/80 bg-white/95 backdrop-blur-md shadow-[0_6px_20px_-6px_rgba(16,25,38,0.12)]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 md:h-[72px] items-center justify-between gap-4">
            {/* Brand */}
            <Link
              href="/"
              className="group flex items-center gap-2 sm:gap-2.5 rounded-xl py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005BFF]"
            >
              <div className="relative flex h-7 w-7 sm:h-9 sm:w-9 -translate-y-[0.5px] flex-shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logo-blue.png"
                  alt="Entelix Technologies Limited"
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                  priority
                />
              </div>
              <span className="sr-only">Entelix Technologies Limited</span>
              <div
                aria-hidden="true"
                className="inline-flex flex-col justify-center select-none"
              >
                <span className="flex w-full items-center justify-between text-[0.98rem] sm:text-[1.24rem] font-black uppercase leading-[0.88] text-[#0B1220]">
                  {"ENTELIX".split("").map((ch, idx, arr) => (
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
                <span className="mt-[3px] flex items-center justify-between gap-[2px] sm:gap-[3px] text-[8px] sm:text-[10px] font-bold uppercase leading-[0.9] text-[#005BFF]">
                  {"TECHNOLOGIES".split("").map((ch, idx) => (
                    <span key={idx}>{ch}</span>
                  ))}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-7">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative py-2 text-sm tracking-[-0.01em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4FE0] rounded-md ${
                      active
                        ? "text-[#0A4FE0] font-semibold"
                        : "text-[#475569] font-medium hover:text-[#101926]"
                    }`}
                  >
                    <span>{link.name}</span>

                    {active && (
                      <motion.span
                        layoutId="nav-active-bar"
                        className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#0A4FE0]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0A4FE0] hover:bg-[#0840B8] py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 active:scale-[0.98]"
              >
                <span>Start Your Project</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0A4FE0]">
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#F5F7FA] border border-[#E5E7EB] text-[#101926] transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4FE0] active:scale-95 md:hidden"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Line */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="pointer-events-none h-[2px] w-full origin-left bg-[#0A4FE0]"
        />

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="overflow-hidden border-t border-[#E5E7EB] bg-white md:hidden"
            >
              <div className="px-4 py-4 space-y-1.5">
                {navLinks.map((link, i) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 border-l-2 transition-colors ${
                        active
                          ? "border-[#0A4FE0] text-[#0A4FE0] font-semibold"
                          : "border-transparent text-[#64748B] hover:text-[#101926]"
                      }`}
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          className={`font-mono text-[10px] tracking-widest ${
                            active ? "text-[#0A4FE0]" : "text-[#64748B]/60"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[15px] font-medium">
                          {link.name}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 opacity-70" />
                    </Link>
                  );
                })}

                <div className="pt-3 mt-2 border-t border-[#E5E7EB]">
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center justify-between rounded-full bg-[#0A4FE0] py-2 pl-5 pr-2 text-sm font-semibold text-white"
                  >
                    <span>Start Your Project</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0A4FE0]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
