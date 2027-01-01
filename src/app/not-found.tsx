import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-24 bg-[#F5F7FA]">
      <div className="max-w-md w-full text-center space-y-6">
        <p className="font-mono text-xs font-bold tracking-widest uppercase text-[#0A4FE0]">
          404 Error
        </p>
        <h1 className="text-4xl font-bold text-[#101926] tracking-tight">
          Page Not Found
        </h1>
        <p className="text-[#64748B] text-base leading-relaxed">
          The page you are looking for might have been moved, renamed, or is temporarily unavailable.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#0A4FE0] text-white text-sm font-semibold hover:bg-[#0840B8] transition shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Homepage
        </Link>
      </div>
    </section>
  );
}
