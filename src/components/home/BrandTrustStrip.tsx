import React from "react";
import { Mountain, Users, Coffee, Flame } from "lucide-react";

export function BrandTrustStrip() {
  const pillars = [
    {
      icon: Mountain,
      title: "Estate-Grown",
      subtitle: "Chikmagalur & Coorg Highlands",
    },
    {
      icon: Users,
      title: "Farmer-Owned",
      subtitle: "Direct Grower Trade Model",
    },
    {
      icon: Coffee,
      title: "Traditional Brew",
      subtitle: "Authentic Brass Filter Craft",
    },
    {
      icon: Flame,
      title: "Freshly Roasted",
      subtitle: "Small-Batch Drum Roasting",
    },
  ];

  return (
    <section
      aria-label="KAVERO Quality Pillars"
      className="w-full bg-[#1E120B] border-b border-[#4A3022]/55 py-8 sm:py-10"
    >
      <div className="kavero-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-[#4A3022]/55">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 lg:justify-center lg:px-6"
              >
                <div className="w-11 h-11 rounded-xl bg-[#2A1A12] border border-[#4A3022] flex items-center justify-center text-[#C28B5E] shrink-0">
                  <Icon className="w-5 h-5 stroke-[1.6]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[#F2E8D7] leading-tight">
                    {item.title}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#C7B2A1] font-light mt-0.5 leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
