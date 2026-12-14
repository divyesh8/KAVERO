"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/kavero-motion/ScrollReveal";

/**
 * Quiet editorial brand story chapter on Soft Cream (#EDE3D4).
 * Connects the homepage smoothly to /our-story without clutter.
 */
export function AboutEditorialSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full bg-[#EDE3D4] text-[#351B16]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-24 sm:py-32 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <ScrollReveal>
              <span className="block text-[11px] uppercase tracking-[0.26em] text-[#A95C32] mb-5">
                Chikmagalur &amp; Coorg
              </span>
              <h2
                id="about-heading"
                className="font-display font-normal text-[42px] sm:text-[54px] lg:text-[60px] leading-[1.02] tracking-[-0.015em] text-[#351B16]"
              >
                Grown beneath <em className="italic font-normal">highland shade.</em>
              </h2>
              <p className="mt-6 text-[13px] sm:text-[14px] leading-[1.85] text-[#603322] font-light max-w-md">
                KAVERO works directly with family-run estates across Karnataka&apos;s Western
                Ghats. Each harvest is hand-picked at peak ripeness, washed in mountain spring
                water, and roasted slowly to honor the quiet depth of its terroir.
              </p>

              <div className="pt-8">
                <Link
                  href="/our-story"
                  className="kavero-underline-cta group text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#351B16] hover:text-[#A95C32] transition-colors duration-300"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Editorial Still-Life Photography */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="photo" delayMs={100}>
              <div className="relative w-full aspect-[4/3] bg-[#DCC9B2] overflow-hidden select-none">
                <Image
                  src="/images/kavero-craft-editorial.jpg"
                  alt="Warm specialty coffee pouring from a matte bronze gooseneck kettle into a handmade ceramic carafe on travertine stone"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  className="object-cover object-center transition-transform duration-1000 ease-editorial hover:scale-[1.025] kavero-nondraggable-image"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
