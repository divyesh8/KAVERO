import Link from "next/link";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Returns & Refund Policy",
  description: "KAVERO Coffee replacement and freshness guarantee policy.",
};

export default function ReturnsPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1 kavero-page-enter max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 w-full">
        <div className="text-center space-y-2 mb-12">
          <span className="font-script text-[#C28B5E] text-3xl block leading-none select-none">
            Freshness Commitment
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7]">
            Returns &amp; Refund Policy
          </h1>
        </div>
        <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-10 space-y-6 text-sm text-[#C7B2A1] font-light leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#F2E8D7]">1. Perishable Coffee Goods</h2>
            <p>
              Because roasted coffee is a perishable food product, unsealed pouches cannot be
              returned except in cases of transit damage or fulfillment error.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#F2E8D7]">2. 100% Freshness Replacement</h2>
            <p>
              If your order arrives damaged, punctured, or incorrect, notify us within 48 hours at{" "}
              <a href="mailto:care@kaverocoffee.com" className="text-[#C28B5E] underline">
                care@kaverocoffee.com
              </a>{" "}
              with your Order Reference and photo. We will dispatch a fresh replacement immediately
              or issue a full refund within 5–7 business days.
            </p>
          </section>
          <div className="pt-4 border-t border-[#4A3022]">
            <Link href="/contact" className="text-xs font-semibold text-[#C28B5E] hover:underline">
              Contact Estate Concierge →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
