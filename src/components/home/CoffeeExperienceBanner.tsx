"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Coffee, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/kavero-motion/ScrollReveal";

/**
 * Phase 9 Discovery Banner — Spotlights Coffee Match Quiz & Traditional Brew Guide.
 */
export function CoffeeExperienceBanner() {
  return (
    <section
      aria-label="Coffee Finder and Brew Guide"
      className="w-full bg-[#24160E] border-b border-[#4A3022]/55 py-14 sm:py-16"
    >
      <div className="kavero-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Coffee Finder */}
          <ScrollReveal className="h-full">
            <div className="h-full rounded-2xl bg-[#2A1A12] border border-[#4A3022] hover:border-[#A96C40] transition-colors p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#C28B5E] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Personalized Coffee Finder
                </span>
                <h2 className="font-display text-3xl sm:text-4xl text-[#F2E8D7] leading-tight">
                  Unsure Which Roast Fits Your Morning?
                </h2>
                <p className="text-xs sm:text-sm text-[#C7B2A1] font-light leading-relaxed max-w-md">
                  Tell us whether you prefer milk or black coffee, your ideal strength, chicory
                  balance, and brewing method to find your matched KAVERO blend.
                </p>
              </div>

              <div>
                <Link
                  href="/coffee-finder"
                  className="inline-flex items-center gap-2 bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-5 py-3 rounded-lg transition-colors"
                >
                  <span>Start Coffee Finder</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Traditional Brew Guide */}
          <ScrollReveal delayMs={90} className="h-full">
            <div className="h-full rounded-2xl bg-[#2A1A12] border border-[#4A3022] hover:border-[#3E6B51] transition-colors p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#78B38F] font-semibold">
                  <Coffee className="w-3.5 h-3.5" />
                  Brass Filter Craft
                </span>
                <h2 className="font-display text-3xl sm:text-4xl text-[#F2E8D7] leading-tight">
                  Master the South Indian Decoction Ritual
                </h2>
                <p className="text-xs sm:text-sm text-[#C7B2A1] font-light leading-relaxed max-w-md">
                  Learn our roaster-tested coffee-to-water ratio (20 g : 100 ml), 12-minute slow
                  percolation, and milk aeration technique for rich café-grade froth at home.
                </p>
              </div>

              <div>
                <Link
                  href="/brew-guide"
                  className="inline-flex items-center gap-2 border border-[#4A3022] hover:border-[#C28B5E] bg-[#1E120B]/70 text-[#F2E8D7] hover:text-[#C28B5E] text-xs font-semibold uppercase tracking-[0.12em] px-5 py-3 rounded-lg transition-colors"
                >
                  <span>Read Brew Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
