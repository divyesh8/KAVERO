"use client";

import React, { useEffect, useState } from "react";

const ANNOUNCEMENTS = [
  "FREE PAN-INDIA SHIPPING ABOVE ₹499",
  "FRESHLY ROASTED",
  "ESTATE-GROWN IN KARNATAKA",
] as const;

/**
 * Slim Forest Green (#294736 / #1B3024) announcement bar.
 * Desktop: displays all three concise brand assurances.
 * Mobile: restrained single-line rotation respecting prefers-reduced-motion.
 */
export function AnnouncementBar() {
  const [mobileIndex, setMobileIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setMobileIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-[#1E3628] border-b border-[#294736] text-[#F2E8D7] select-none relative z-50">
      <div className="kavero-container h-9 flex items-center justify-center">
        {/* Desktop (1024px+): All 3 items cleanly spaced on a single line */}
        <div className="hidden lg:flex items-center justify-center gap-5 text-[11px] tracking-[0.18em] font-medium uppercase whitespace-nowrap">
          <span>{ANNOUNCEMENTS[0]}</span>
          <span className="w-1 h-1 rounded-full bg-[#C28B5E]" aria-hidden="true" />
          <span className="text-[#E6D9C3]">{ANNOUNCEMENTS[1]}</span>
          <span className="w-1 h-1 rounded-full bg-[#C28B5E]" aria-hidden="true" />
          <span className="text-[#E6D9C3]">{ANNOUNCEMENTS[2]}</span>
        </div>

        {/* Mobile & Tablet (<1024px): Single focused rotating announcement */}
        <div className="lg:hidden text-center text-[10.5px] sm:text-[11px] tracking-[0.16em] font-medium uppercase text-[#F2E8D7] truncate">
          {ANNOUNCEMENTS[mobileIndex]}
        </div>
      </div>
    </div>
  );
}
