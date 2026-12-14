"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { POPULAR_PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { ScrollReveal } from "@/components/kavero-motion/ScrollReveal";

/**
 * Product Collection Section — The collection.
 * Centered editorial serif heading + four-column collection displaying all four existing KAVERO products.
 */
export function ProductCollection() {
  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="w-full bg-[#F5F0E7] text-[#351B16]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-24 sm:py-32 lg:py-40">
        {/* Centered Editorial Heading */}
        <ScrollReveal className="text-center max-w-xl mx-auto mb-16 sm:mb-20 lg:mb-24">
          <span className="block text-[11px] uppercase tracking-[0.26em] text-[#A95C32] mb-4 font-normal">
            Karnataka Estate Roasts
          </span>
          <h2
            id="collection-heading"
            className="font-display font-normal text-[46px] sm:text-[60px] lg:text-[68px] leading-[1.02] tracking-[-0.015em] text-[#351B16]"
          >
            The <em className="italic font-normal">collection.</em>
          </h2>
          <p className="mt-4 text-[13px] sm:text-[14px] text-[#603322] font-light tracking-[0.01em]">
            Small-batch roasted at origin and sealed fresh with one-way aroma valves.
          </p>
        </ScrollReveal>

        {/* Four-Column Desktop / Two-Column Tablet / Single-Column Mobile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 xl:gap-x-9 gap-y-14 sm:gap-y-16">
          {POPULAR_PRODUCTS.map((product, idx) => (
            <ScrollReveal key={product.id} delayMs={idx * 85} className="h-full">
              <ProductCard product={product} priority={idx < 2} />
            </ScrollReveal>
          ))}
        </div>

        {/* Minimal Navigation Links Underneath Collection */}
        <ScrollReveal
          delayMs={180}
          className="mt-16 sm:mt-20 flex flex-wrap items-center justify-center gap-8 sm:gap-12"
        >
          <Link
            href="/shop"
            className="kavero-underline-cta group text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#351B16] hover:text-[#A95C32] transition-colors duration-300"
          >
            <span>Shop All Coffees</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
          </Link>

          <Link
            href="/coffee-finder"
            className="kavero-link text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#603322] hover:text-[#A95C32] transition-colors duration-300"
          >
            <span>Take Coffee Match Quiz</span>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
