"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Package, ArrowRight, ShieldCheck } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function OrderTrackPage() {
  const router = useRouter();
  const [orderQuery, setOrderQuery] = useState("");
  const [error, setError] = useState("");

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderQuery.trim()) {
      setError("Please enter your order reference number.");
      return;
    }
    router.push(`/order/${encodeURIComponent(orderQuery.trim())}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 kavero-page-enter max-w-xl mx-auto px-5 py-16 sm:py-24 w-full">
        <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-10 text-center space-y-6 shadow-luxury">
          <div className="w-14 h-14 rounded-2xl bg-[#A96C40]/15 border border-[#A96C40]/40 flex items-center justify-center text-[#C28B5E] mx-auto">
            <Package className="w-7 h-7 stroke-[1.5]" />
          </div>

          <div className="space-y-2">
            <span className="font-script text-[#C28B5E] text-3xl block leading-none select-none">
              Roastery Dispatch
            </span>
            <h1 className="font-display text-3xl sm:text-4xl text-[#F2E8D7]">
              Track Your Coffee Order
            </h1>
            <p className="text-xs sm:text-sm text-[#C7B2A1] font-light leading-relaxed">
              Enter your KAVERO order reference number to view roasting, aroma sealing, and transit
              progress.
            </p>
          </div>

          <form onSubmit={handleTrack} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-medium text-[#E6D9C3] mb-1.5">
                Order Number / Order ID
              </label>
              <input
                type="text"
                required
                value={orderQuery}
                onChange={(e) => {
                  setOrderQuery(e.target.value);
                  setError("");
                }}
                placeholder="e.g. KAV-123456-789"
                className="w-full h-11 rounded-lg bg-[#1E120B] border border-[#4A3022] px-4 text-sm text-[#F2E8D7] font-mono placeholder:text-[#C7B2A1]/45 focus:outline-none focus:border-[#C28B5E]"
              />
            </div>

            {error && <p className="text-xs text-[#D97A6C]">{error}</p>}

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] flex items-center justify-center gap-2 shadow-copper cursor-pointer"
            >
              <span>Track Dispatch</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-[#4A3022]/60 flex items-center justify-center gap-2 text-xs text-[#C7B2A1]">
            <ShieldCheck className="w-4 h-4 text-[#3E6B51]" />
            <span>Pan-India express dispatch in aroma-valve barrier pouches</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
