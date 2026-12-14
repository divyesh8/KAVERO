"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { ScrollReveal } from "@/components/kavero-motion/ScrollReveal";

/**
 * About KAVERO — More Than Just Coffee.
 * Deliberate Warm Cream (#F2E8D7) editorial contrast band alternating against the
 * Deep Coffee Brown canvas to create rich visual rhythm while preserving 100% KAVERO identity.
 */
export function AboutKavero() {
  return (
    <section
      id="about"
      aria-labelledby="about-kavero-heading"
      className="w-full bg-[#F2E8D7] text-[#1E120B] border-y border-[#4A3022]/25 kavero-section"
    >
      <div className="kavero-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Authentic Estate Packaging Photograph */}
          <div className="lg:col-span-6">
            <ScrollReveal variant="photo" className="w-full">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#4A3022]/25 bg-[#2A1A12] shadow-warm select-none">
                <Image
                  src="/images/about-kavero-estate.png"
                  alt="KAVERO South Indian filter coffee pouch surrounded by roasted beans, ripe cherries, and misty Karnataka hills"
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  draggable={false}
                  className="object-cover object-center transition-transform duration-700 ease-editorial hover:scale-[1.03] kavero-nondraggable-image"
                />
                <span className="absolute bottom-4 left-4 bg-[#1E120B]/90 text-[#F2E8D7] text-[10.5px] uppercase tracking-[0.18em] px-3 py-1.5 rounded-md border border-[#4A3022]">
                  Chikmagalur Highlands · Lot #04
                </span>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Editorial Story & Heritage Values */}
          <div className="lg:col-span-6 space-y-6">
            <ScrollReveal delayMs={70}>
              <span className="font-script text-[#A96C40] text-3xl sm:text-4xl block leading-none select-none">
                About KAVERO
              </span>

              <h2
                id="about-kavero-heading"
                className="font-display font-medium text-4xl sm:text-5xl text-[#1E120B] leading-[1.05] tracking-[-0.015em] mt-2"
              >
                More Than Just{" "}
                <em className="italic font-normal text-[#A96C40]">Coffee.</em>
              </h2>

              <p className="mt-4 text-sm sm:text-[15px] text-[#3E271C] font-normal leading-[1.8] max-w-xl">
                At KAVERO, coffee is a sacred journey from our Karnataka estates to your morning
                cup. Rooted in deep volcanic soil and shaded beneath native rainforest canopies, our
                beans are nurtured by third-generation grower families who treat harvesting as an
                art form.
              </p>

              <ul className="mt-6 space-y-3 text-xs sm:text-sm text-[#1E120B]">
                {BRAND.aboutValues.map((value) => (
                  <li key={value} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#294736] text-[#F2E8D7] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span className="font-medium">{value}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href="/our-story"
                  className="inline-flex items-center gap-2 bg-[#1E120B] hover:bg-[#A96C40] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3.5 rounded-lg transition-colors duration-200"
                >
                  <span>Learn Our Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/our-estates"
                  className="kavero-link inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E120B] hover:text-[#A96C40] transition-colors"
                >
                  <span>Explore Karnataka Origins</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
