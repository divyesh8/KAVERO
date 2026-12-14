import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollReveal } from "@/components/kavero-motion/ScrollReveal";

export const metadata = {
  title: "Our Story — Heritage & Direct Farmer Trade",
  description:
    "Discover KAVERO Coffee's story: shade-grown Karnataka estate cultivation, direct grower partnerships, and South Indian filter coffee craftsmanship.",
};

export default function OurStoryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 kavero-page-enter kavero-container py-12 sm:py-16">
        <ScrollReveal immediate className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="font-script text-[#C28B5E] text-3xl sm:text-4xl block leading-none select-none">
            From Our Estate. To Your Everyday.
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl text-[#F2E8D7]">
            The Story of <em className="italic font-normal text-[#C28B5E]">KAVERO</em>
          </h1>
          <p className="text-sm sm:text-base text-[#C7B2A1] font-light leading-relaxed">
            Born from a conviction that India&apos;s finest shade-grown coffees belong in every
            morning cup—crafted with the growers who have tended Karnataka&apos;s highlands for
            generations.
          </p>
        </ScrollReveal>

        {/* Chapter I */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20">
          <div className="lg:col-span-6">
            <ScrollReveal variant="photo">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#4A3022] bg-[#24160E] shadow-luxury select-none">
                <Image
                  src="/images/origin-harvest-highres.jpg"
                  alt="Selective hand harvesting of ripe red coffee cherries in Chikmagalur"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 620px"
                  draggable={false}
                  className="object-cover kavero-nondraggable-image"
                />
                <span className="absolute bottom-4 left-4 text-[11px] uppercase tracking-[0.16em] text-[#C28B5E] bg-[#1E120B]/90 px-3 py-1 rounded border border-[#4A3022]">
                  Western Ghats · Selective Hand Harvest
                </span>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C28B5E] font-semibold block">
              Chapter I · Cradle of Indian Coffee
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#F2E8D7]">
              Centuries of Soil, Mist, and Mountain Rainforest
            </h2>
            <p className="text-sm text-[#C7B2A1] leading-relaxed font-light">
              In the 17th century, Baba Budan brought seven coffee beans to the Chandragiri hills of
              Chikmagalur, igniting India&apos;s storied coffee heritage. KAVERO honors that unbroken
              lineage.
            </p>
            <p className="text-sm text-[#C7B2A1] leading-relaxed font-light">
              Our coffee thrives beneath natural canopies of silver oak, rosewood, and cardamom at
              3,600–4,600 feet—yielding dense, aromatic cherries with natural honeyed sweetness and
              low bitterness.
            </p>
          </div>
        </div>

        {/* Chapter II: Direct Farmer Pillars */}
        <section className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-8 sm:p-12 mb-20">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-10">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C28B5E] font-semibold block">
              Chapter II · Ethical Direct Trade
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#F2E8D7]">
              Farmer-Owned &amp; Community Sustained
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "Direct Estate Sourcing",
                body: "We buy directly from family-owned estate lots in Chikmagalur and Coorg, removing commodity broker markups.",
              },
              {
                num: "02",
                title: "Fair Grower Premiums",
                body: "Partner farmers receive transparent premiums reinvested into shade conservation and regenerative soil care.",
              },
              {
                num: "03",
                title: "Origin Drum Roasting",
                body: "Beans are slow drum-roasted and aroma-sealed near the estates so peak freshness reaches your kitchen.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="p-6 rounded-xl bg-[#2A1A12] border border-[#4A3022] space-y-2"
              >
                <span className="font-display text-3xl text-[#C28B5E] block">{item.num}</span>
                <h3 className="font-display text-2xl text-[#F2E8D7]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#C7B2A1] font-light leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Chapter III */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          <div className="lg:col-span-6 space-y-4 order-2 lg:order-1">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C28B5E] font-semibold block">
              Chapter III · The Decoction Soul
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#F2E8D7]">
              Preserving the Brass Tumbler Ritual
            </h2>
            <p className="text-sm text-[#C7B2A1] leading-relaxed font-light">
              Our roasters calibrate every batch for thick, aromatic first decoctions—whether you
              prefer classic 80:20 Original Filter Coffee, smoky 70:30 Bold Roast, or 100% pure
              Estate Blend Arabica.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-lg inline-flex items-center gap-2 shadow-copper"
              >
                <span>Shop Coffees</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/brew-guide"
                className="border border-[#4A3022] hover:border-[#C28B5E] text-xs font-semibold uppercase tracking-[0.12em] text-[#F2E8D7] px-6 py-3 rounded-lg inline-flex items-center gap-2"
              >
                <span>Read Brew Guide</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <ScrollReveal variant="photo">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#4A3022] bg-[#24160E] shadow-luxury select-none">
                <Image
                  src="/images/about-kavero-estate.png"
                  alt="KAVERO filter coffee pouch with coffee beans and cherries against Karnataka misty hills"
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  draggable={false}
                  className="object-cover kavero-nondraggable-image"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
