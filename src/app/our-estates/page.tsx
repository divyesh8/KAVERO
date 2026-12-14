import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mountain, Droplets, Sun, Wind } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Our Karnataka Estates — Western Ghats Origins",
  description:
    "Explore KAVERO's single-estate coffee terroir across Chikmagalur, Coorg, and Baba Budan Giri in the Western Ghats.",
};

export default function OurEstatesPage() {
  const regions = [
    {
      name: "Chikmagalur Highlands",
      elevation: "3,800 – 4,200 ft MSL",
      soil: "Deep Volcanic Loam",
      varietals: "Washed Arabica (Selection 795, Cauvery)",
      description:
        "Perched along the Western Ghats, Chikmagalur's cool mountain mists slow cherry maturation, concentrating natural sugars for notes of cocoa, wild honey, and jaggery.",
      image: "/images/origin-waterfall-highres.jpg",
      badge: "Estate Lot #01",
    },
    {
      name: "Coorg Valley Estates",
      elevation: "3,500 – 4,000 ft MSL",
      soil: "Mineral-Rich Red Forest Soil",
      varietals: "Monsooned Robusta & Highland Arabica",
      description:
        "Nurtured beneath silver oak, jackfruit, and cardamom canopies, Coorg delivers dense, full-bodied beans with dark chocolate intensity and warm spice.",
      image: "/images/origin-harvest-highres.jpg",
      badge: "Estate Lot #02",
    },
    {
      name: "Baba Budan Giri Ridge",
      elevation: "4,200 – 4,800 ft MSL",
      soil: "Humus-Dense Mountain Peat",
      varietals: "Heirloom Single-Estate Arabica",
      description:
        "High-altitude ridges brushed by morning clouds produce remarkable aromatic complexity, jasmine floral lift, and crisp citrus clarity.",
      image: "/images/about-kavero-estate.png",
      badge: "Estate Lot #03",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 kavero-page-enter kavero-container py-12 sm:py-16">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <span className="font-script text-[#C28B5E] text-3xl sm:text-4xl block leading-none select-none">
            Western Ghats Terroir
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl text-[#F2E8D7]">
            Our Karnataka <em className="italic font-normal text-[#C28B5E]">Estates</em>
          </h1>
          <p className="text-sm sm:text-base text-[#C7B2A1] font-light leading-relaxed">
            Every KAVERO roast is traceable to shade-grown family estates across the biodiversity
            highlands of Karnataka.
          </p>
        </div>

        {/* Estate Video */}
        <div className="relative w-full aspect-video max-h-[480px] rounded-2xl overflow-hidden border border-[#4A3022] bg-black mb-14 shadow-luxury">
          <video
            autoPlay
            loop
            muted
            playsInline
            controls
            poster="/videos/kavero-origin-poster.jpg"
            className="w-full h-full object-cover"
          >
            <source src="/videos/kavero-origin-video.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Climate Pillars */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {[
            { icon: Mountain, title: "High Elevation", desc: "3,500 – 4,800 ft MSL" },
            { icon: Droplets, title: "Mountain Streams", desc: "Monsoon-fed Western Ghats waters" },
            { icon: Sun, title: "100% Shade-Grown", desc: "Native rainforest agroforestry" },
            { icon: Wind, title: "Slow Maturation", desc: "Cool misty highland ripening" },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="p-5 rounded-xl bg-[#24160E] border border-[#4A3022] text-center space-y-2"
              >
                <Icon className="w-5 h-5 text-[#C28B5E] mx-auto" />
                <h2 className="font-display text-xl text-[#F2E8D7]">{p.title}</h2>
                <p className="text-xs text-[#C7B2A1] font-light">{p.desc}</p>
              </div>
            );
          })}
        </div>

        {/* 3 Regions */}
        <div className="space-y-10 mb-16">
          {regions.map((reg, idx) => (
            <div
              key={reg.name}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-8"
            >
              <div
                className={`lg:col-span-6 relative aspect-[4/3] rounded-xl overflow-hidden border border-[#4A3022] ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image src={reg.image} alt={reg.name} fill sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
                <span className="absolute top-3 left-3 bg-[#A96C40] text-[#FAF4E8] text-[10.5px] uppercase tracking-[0.14em] px-2.5 py-1 rounded font-semibold">
                  {reg.badge}
                </span>
              </div>

              <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#C28B5E] font-semibold block">
                  {reg.elevation}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl text-[#F2E8D7]">{reg.name}</h2>
                <p className="text-sm text-[#C7B2A1] font-light leading-relaxed">{reg.description}</p>
                <dl className="p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022] space-y-2 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#C7B2A1]">Soil</dt>
                    <dd className="text-[#F2E8D7] font-medium text-right">{reg.soil}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#C7B2A1]">Varietals</dt>
                    <dd className="text-[#F2E8D7] font-medium text-right">{reg.varietals}</dd>
                  </div>
                </dl>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-6">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg shadow-copper"
          >
            <span>Shop Estate Coffees</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
