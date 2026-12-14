"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/kavero-motion/ScrollReveal";

/**
 * Storytelling Section — Follow the pour.
 * Left: Large editorial serif heading ("Follow" / italic "the pour.") and supporting description.
 * Right: Large vertical close-up coffee photography on warm cream/beige surface.
 */
export function FollowThePour() {
  return (
    <section
      aria-label="Follow the pour"
      className="w-full bg-[#EDE3D4]/60 border-y border-[#351B16]/[0.07]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-24 sm:py-32 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Left Column: Editorial Heading & Craft Heritage Description */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-center items-start">
            <ScrollReveal>
              <span className="block text-[11px] uppercase tracking-[0.26em] text-[#A95C32] mb-6 font-normal">
                The Decoction Ritual
              </span>

              <h2 className="font-display font-normal text-[#351B16] text-[56px] sm:text-[74px] md:text-[84px] lg:text-[82px] xl:text-[100px] leading-[0.93] tracking-[-0.02em]">
                <span className="block">Follow</span>
                <span className="block">
                  <em className="italic font-normal">the pour.</em>
                </span>
              </h2>

              <p className="mt-8 sm:mt-10 text-[13.5px] sm:text-[15px] leading-[1.85] text-[#603322] font-light max-w-[380px]">
                Every morning begins in stillness—estate-grown Karnataka beans drum-roasted
                slowly and ground fine for the brass filter, yielding a thick, fragrant first
                decoction rich with heritage.
              </p>

              <div className="mt-9">
                <Link
                  href="/brew-guide"
                  className="kavero-underline-cta group text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#351B16] hover:text-[#A95C32] transition-colors duration-300"
                >
                  <span>Read Brew Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Large Vertical Coffee Beans & Grounds Photography */}
          <div className="lg:col-span-7 xl:col-span-7">
            <ScrollReveal variant="photo" delayMs={80} className="w-full">
              <div className="relative w-full aspect-[3/4] sm:aspect-[4/5] max-h-[740px] bg-[#DCC9B2] overflow-hidden select-none">
                <Image
                  src="/images/kavero-follow-the-pour.jpg"
                  alt="Freshly roasted coffee beans and aromatic coffee grounds cascading naturally onto a warm pale beige surface"
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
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
