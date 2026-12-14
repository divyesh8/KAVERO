"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HeroIntro } from "@/components/kavero-motion/HeroIntro";
import { BrandButton } from "@/components/kavero-motion/BrandButton";
import { FloatingLeaves } from "@/components/kavero-motion/FloatingLeaves";

/**
 * Rebuilt Dark Espresso Hero Section.
 * - Strictly balanced 12-column CSS grid inside 1360px container
 * - Left text vertically centered against the authentic KAVERO brass tumbler photograph
 * - Preserves original brass tumbler, creamy froth, natural photographic steam (no duplicated artificial steam),
 *   roasted coffee beans, Karnataka foliage & ripe cherries
 */
export function Hero() {
  return (
    <section
      aria-label="KAVERO Authentic South Indian Filter Coffee"
      className="relative w-full bg-[#1E120B] text-[#F2E8D7] overflow-hidden border-b border-[#4A3022]/45"
    >
      {/* Subtle Environmental Glows (Restrained, Warm Earthy) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[520px] rounded-full bg-[#A96C40]/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 w-[420px] h-[420px] rounded-full bg-[#294736]/[0.12] blur-[110px]"
      />

      {/* Restrained GSAP-swaying Karnataka Coffee Foliage (top-right edge only) */}
      <FloatingLeaves variant="about" className="opacity-55 hidden xl:block" />

      <div className="kavero-container relative z-20 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">
          {/* LEFT COLUMN: Vertically Centered Editorial Copy & Clear Purchase CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <HeroIntro
              className="flex flex-col items-start gap-5 sm:gap-6"
              eyebrow={
                <div className="inline-flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#294736] ring-2 ring-[#3E6B51]/40" />
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#C28B5E]">
                    Estate-Grown Filter Coffee
                  </span>
                </div>
              }
              title={
                <h1 className="font-display font-medium text-[46px] sm:text-[58px] lg:text-[62px] xl:text-[72px] text-[#F2E8D7] leading-[1.03] tracking-[-0.015em]">
                  Your Morning
                  <br />
                  Has an{" "}
                  <em className="italic font-normal text-[#C28B5E]">Origin.</em>
                </h1>
              }
              description={
                <p className="text-sm sm:text-[15.5px] text-[#C7B2A1] font-light leading-[1.75] max-w-[520px]">
                  Authentic South Indian filter coffee, harvested beneath shade canopies in the
                  hills of Karnataka. Slow drum-roasted for rich aroma, balanced flavour and a
                  heritage in every cup.
                </p>
              }
              actions={
                <div className="flex flex-wrap items-center gap-3.5 pt-2 w-full sm:w-auto">
                  <BrandButton
                    href="/shop"
                    variant="primary"
                    className="w-full sm:w-auto shadow-copper"
                  >
                    <span>Shop Coffees</span>
                    <ArrowRight className="w-4 h-4" />
                  </BrandButton>

                  <BrandButton
                    href="/our-story"
                    variant="outline"
                    className="w-full sm:w-auto"
                  >
                    <span>Discover Our Story</span>
                  </BrandButton>
                </div>
              }
            />

            {/* Balanced Heritage Micro-Indicators */}
            <div className="mt-8 pt-6 border-t border-[#4A3022]/60 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#C7B2A1]">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C28B5E]" />
                Chikmagalur &amp; Coorg Single-Estate
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3E6B51]" />
                80:20, 70:30 &amp; 100% Pure Blends
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C28B5E]" />
                Roasted Weekly in Small Batches
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: Dominant Authentic KAVERO Brass Tumbler & Dabarah Photography */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[640px] aspect-[527/310] rounded-2xl overflow-hidden border border-[#4A3022]/60 bg-[#150C07] shadow-luxury select-none">
              <Image
                src="/images/hero-coffee-tumbler.png"
                alt="Traditional KAVERO South Indian brass filter coffee tumbler and dabarah with creamy froth, rising steam, roasted beans, and Karnataka coffee cherries"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 640px"
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                className="object-cover object-center kavero-nondraggable-image"
              />
              {/* Soft edge integration into deep espresso canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#1E120B]/45 via-transparent to-[#1E120B]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C28B5E]/15 rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
