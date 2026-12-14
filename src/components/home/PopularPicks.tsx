"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { POPULAR_PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { ScrollReveal } from "@/components/kavero-motion/ScrollReveal";
import { BrandButton } from "@/components/kavero-motion/BrandButton";

/**
 * Phase 5 — Shopping Discovery Section immediately after the Hero.
 * Heading: Find Your Perfect Cup.
 * Four shoppable Karnataka coffee cards with quick add, wishlist, and View All Coffees CTA.
 */
export function PopularPicks() {
  return (
    <section
      id="collection"
      aria-labelledby="perfect-cup-heading"
      className="w-full bg-[#24160E] text-[#F2E8D7] border-b border-[#4A3022]/55 kavero-section"
    >
      <div className="kavero-container">
        {/* Header Row */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2.5 max-w-xl">
            <span className="font-script text-[#C28B5E] text-3xl sm:text-4xl block leading-none select-none">
              Estate Collection
            </span>
            <h2
              id="perfect-cup-heading"
              className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7] leading-[1.06] tracking-[-0.015em]"
            >
              Find Your Perfect{" "}
              <em className="italic font-normal text-[#C28B5E]">Cup.</em>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#C7B2A1] font-light leading-relaxed">
              Explore our carefully crafted Karnataka coffee collection—small-batch drum roasted
              and sealed fresh at origin.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/shop"
              className="kavero-link inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C28B5E] hover:text-[#F2E8D7] transition-colors"
            >
              <span>View All Coffees</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Four-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {POPULAR_PRODUCTS.map((product, idx) => (
            <ScrollReveal key={product.id} delayMs={idx * 75} className="h-full">
              <ProductCard product={product} priority={idx < 2} />
            </ScrollReveal>
          ))}
        </div>

        {/* Prominent Discovery CTA */}
        <ScrollReveal delayMs={140} className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <BrandButton href="/shop" variant="primary" className="shadow-copper">
            <span>View All Coffees</span>
            <ArrowRight className="w-4 h-4" />
          </BrandButton>
          <BrandButton href="/coffee-finder" variant="outline">
            <span>Take Coffee Match Quiz</span>
          </BrandButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
