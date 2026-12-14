"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { CUSTOMER_REVIEWS } from "@/data/reviews";
import { ReviewAvatar } from "@/components/ui/ReviewAvatar";
import { ScrollReveal } from "@/components/kavero-motion/ScrollReveal";

/**
 * Customer Testimonials — Preserves existing customer feedback cleanly without fabricating
 * unverified purchase badges or synthetic review counts.
 */
export function CustomerStories() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((cur) => (cur > 0 ? cur - 1 : CUSTOMER_REVIEWS.length - 1));
  };

  const next = () => {
    setActiveIndex((cur) => (cur < CUSTOMER_REVIEWS.length - 1 ? cur + 1 : 0));
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="w-full bg-[#24160E] text-[#F2E8D7] border-t border-[#4A3022]/55 kavero-section"
    >
      <div className="kavero-container">
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="font-script text-[#C28B5E] text-3xl sm:text-4xl block leading-none select-none">
              Tasting Impressions
            </span>
            <h2
              id="reviews-heading"
              className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7] leading-[1.06]"
            >
              Loved by Coffee <em className="italic font-normal text-[#C28B5E]">Enthusiasts.</em>
            </h2>
            <p className="text-sm text-[#C7B2A1] font-light max-w-md">
              Feedback shared by filter coffee drinkers across Karnataka and South India.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={prev}
              type="button"
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-lg border border-[#4A3022] bg-[#2A1A12] text-[#F2E8D7] hover:border-[#C28B5E] hover:text-[#C28B5E] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs text-[#C7B2A1] min-w-[44px] text-center">
              0{activeIndex + 1} / 0{CUSTOMER_REVIEWS.length}
            </span>
            <button
              onClick={next}
              type="button"
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-lg border border-[#4A3022] bg-[#2A1A12] text-[#F2E8D7] hover:border-[#C28B5E] hover:text-[#C28B5E] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {CUSTOMER_REVIEWS.map((review, idx) => {
            const isActive = idx === activeIndex;
            return (
              <ScrollReveal key={review.id} delayMs={idx * 75} className="h-full">
                <article
                  onClick={() => setActiveIndex(idx)}
                  className={`h-full rounded-2xl bg-[#2A1A12] border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "border-[#C28B5E] shadow-warm"
                      : "border-[#4A3022]/80 hover:border-[#A96C40]"
                  }`}
                >
                  <div>
                    <Quote className="w-6 h-6 text-[#C28B5E]/70 mb-4 rotate-180" />
                    <blockquote className="font-display italic text-xl sm:text-[22px] leading-[1.5] text-[#F2E8D7] mb-7">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="flex items-center gap-3.5 pt-4 border-t border-[#4A3022]/60 mt-auto">
                    <ReviewAvatar name={review.author} size="md" />
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-[#F2E8D7] truncate">{review.author}</p>
                      <p className="text-xs text-[#C7B2A1] font-light">{review.location}</p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
