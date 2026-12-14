import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { POPULAR_PRODUCTS } from "@/data/products";

export const metadata = {
  title: "South Indian Filter Coffee Brew Guide",
  description:
    "Learn how to prepare authentic South Indian filter coffee: coffee-to-water ratio, slow brass filter decoction, milk frothing, and recommended KAVERO roasts.",
};

export default function BrewGuidePage() {
  const steps = [
    {
      num: "01",
      title: "Measure & Bed the Coffee",
      instruction:
        "Add 2.5 rounded tablespoons (20–22 g) of freshly ground KAVERO Original Filter Coffee or Bold Roast into the upper chamber of a traditional brass filter. Place the pressing disc gently on top—level the bed without packing it tightly.",
      tip: "An 80:20 or 70:30 coffee-chicory blend creates the classic viscous decoction body.",
    },
    {
      num: "02",
      title: "The Water Saturation Pour",
      instruction:
        "Bring 100–120 ml of fresh filtered water to a boil, rest 30 seconds (93–95°C), and pour slowly in concentric circles over the pressing disc. Close the lid immediately to seal in volatile coffee aromatics.",
      tip: "Always pour over the umbrella disc to prevent channeling through the coffee grounds.",
    },
    {
      num: "03",
      title: "12-Minute Slow Decoction",
      instruction:
        "Allow gravity to extract the coffee drop by drop over 10–15 minutes into the lower chamber. This thick, obsidian-dark first decoction holds the richest caramel sweetness and natural crema.",
      tip: "Avoid boiling the decoction directly on a stove; gentle hot milk warms it without scorching.",
    },
    {
      num: "04",
      title: "Milk Preparation & Aerating Froth (Attu)",
      instruction:
        "Simmer fresh whole milk until steaming and silky. Combine 35 ml first decoction with 70–80 ml hot milk and jaggery or sugar in a brass tumbler and dabarah. Pour smoothly back and forth in long arcs to build micro-froth.",
      tip: "Aeration cools the coffee to an ideal sipping temperature around 65°C while lifting its aroma.",
    },
  ];

  const recommended = POPULAR_PRODUCTS.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 kavero-page-enter kavero-container py-12 sm:py-16">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <span className="font-script text-[#C28B5E] text-3xl sm:text-4xl block leading-none select-none">
            Centuries of Craft
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl text-[#F2E8D7]">
            The South Indian <em className="italic font-normal text-[#C28B5E]">Brew Guide</em>
          </h1>
          <p className="text-sm sm:text-[15px] text-[#C7B2A1] font-light leading-relaxed">
            Master the coffee-to-water ratio, slow brass filter decoction, and creamy milk aeration
            behind Karnataka&apos;s iconic morning cup.
          </p>
        </div>

        {/* Hero Brass Tumbler Feature */}
        <div className="relative w-full aspect-[21/9] min-h-[240px] max-h-[420px] rounded-2xl overflow-hidden border border-[#4A3022] bg-[#150C07] mb-12 shadow-luxury select-none">
          <Image
            src="/images/hero-coffee-tumbler.png"
            alt="Traditional South Indian Brass Filter Coffee Tumbler and Dabarah"
            fill
            priority
            sizes="100vw"
            draggable={false}
            className="object-cover object-center kavero-nondraggable-image"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E120B]/90 via-[#1E120B]/30 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#C28B5E] font-semibold block">
                Golden Decoction Ratio
              </span>
              <h2 className="font-display text-2xl sm:text-3xl text-[#FAF4E8]">
                20 g Coffee · 100 ml Water · 1:2 Decoction to Milk
              </h2>
            </div>
            <Link
              href="/shop/original-filter-coffee"
              className="bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-lg inline-flex items-center gap-2 shrink-0"
            >
              <span>Shop Original Filter</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Ratio Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
          {[
            { label: "Coffee Dose", val: "20 g", note: "2.5 rounded tbsp fine filter grind" },
            { label: "Water Temperature", val: "95°C", note: "100 ml boiled water rested 30 sec" },
            { label: "Decoction : Milk", val: "1 : 2", note: "35 ml first decoction to 75 ml hot milk" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-[#24160E] border border-[#4A3022] p-5 text-center space-y-1"
            >
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#C28B5E] font-semibold block">
                {stat.label}
              </span>
              <p className="font-display text-3xl text-[#F2E8D7]">{stat.val}</p>
              <p className="text-xs text-[#C7B2A1] font-light">{stat.note}</p>
            </div>
          ))}
        </div>

        {/* 4 Steps */}
        <div className="max-w-4xl mx-auto space-y-5 mb-16">
          {steps.map((st) => (
            <article
              key={st.num}
              className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start"
            >
              <div className="w-12 h-12 rounded-xl bg-[#2A1A12] border border-[#A96C40]/60 flex items-center justify-center font-display text-2xl text-[#C28B5E] shrink-0">
                {st.num}
              </div>
              <div className="space-y-2.5 flex-1">
                <h2 className="font-display text-2xl sm:text-3xl text-[#F2E8D7]">{st.title}</h2>
                <p className="text-sm text-[#C7B2A1] font-light leading-relaxed">{st.instruction}</p>
                <div className="p-3 rounded-lg bg-[#1E120B] border border-[#4A3022]/70 text-xs text-[#E6D9C3] flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#C28B5E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#C28B5E]">Tip:</strong> {st.tip}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Recommended Coffees Linked Directly */}
        <section className="pt-12 border-t border-[#4A3022]/70">
          <div className="text-center space-y-2 mb-10">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C28B5E] font-semibold block">
              Recommended For This Brew
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#F2E8D7]">
              Choose Your KAVERO Roast
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommended.map((p) => (
              <Link
                key={p.id}
                href={`/shop/${p.slug}`}
                className="group rounded-xl bg-[#2A1A12] border border-[#4A3022] hover:border-[#C28B5E] p-4 flex items-center gap-4 transition-colors"
              >
                <div className="relative w-20 aspect-[3/4] rounded-lg bg-[#E5D7C5] overflow-hidden shrink-0">
                  <Image src={p.image} alt={p.alt} fill sizes="80px" className="object-cover" />
                </div>
                <div className="space-y-1 min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#C28B5E] block">
                    {p.roastLevel} Roast
                  </span>
                  <h3 className="font-display text-xl text-[#F2E8D7] group-hover:text-[#C28B5E] transition-colors truncate">
                    {p.name}
                  </h3>
                  <p className="text-xs text-[#C7B2A1] font-light line-clamp-2">{p.recommendedBrew}</p>
                  <span className="text-xs font-semibold text-[#F2E8D7] block pt-1">
                    ₹{p.price} · View →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
