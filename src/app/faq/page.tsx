import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about KAVERO South Indian filter coffee, chicory ratios, brass filter brewing, freshness, and pan-India shipping.",
};

export default function FAQPage() {
  const faqs = [
    {
      q: "What makes KAVERO coffee different from commercial filter coffee?",
      a: "KAVERO is sourced directly from single-estate shade-grown farms in Chikmagalur and Coorg. We drum-roast handpicked cherries in small batches with zero artificial flavorings.",
    },
    {
      q: "Which blend ratio should I choose?",
      a: "Pick Original Filter Coffee (80:20) for classic balanced South Indian filter coffee with milk, Bold Roast (70:30) for intense dark chocolate strength, or Estate Blend (100% pure Arabica, zero chicory) for black coffee, pour-over, or French Press.",
    },
    {
      q: "How fresh is my coffee when it arrives?",
      a: "We roast weekly in micro-batches at our Karnataka roastery and pack in multi-barrier pouches with one-way degassing valves so peak aroma arrives intact.",
    },
    {
      q: "What are your shipping timelines across India?",
      a: "Orders above ₹499 ship free across India (₹60 flat rate under ₹499). Karnataka orders typically arrive in 1–2 business days; metros in 2–4 days; other zones in 3–5 days.",
    },
    {
      q: "Can I use KAVERO coffee in a French Press, Moka Pot, or Pour-Over?",
      a: "Yes. Select Traditional Filter Grind for brass filters, Medium Grind for French Press/Moka Pot/Pour-Over, or Whole Bean to grind fresh at home.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 kavero-page-enter max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 w-full">
        <div className="text-center space-y-2.5 mb-12">
          <span className="font-script text-[#C28B5E] text-3xl block leading-none select-none">
            Help &amp; Guidance
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7]">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="space-y-4 mb-12">
          {faqs.map((faq, idx) => (
            <article
              key={idx}
              className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 space-y-2"
            >
              <h2 className="font-display text-2xl text-[#F2E8D7]">{faq.q}</h2>
              <p className="text-sm text-[#C7B2A1] font-light leading-relaxed">{faq.a}</p>
            </article>
          ))}
        </div>

        <div className="rounded-2xl bg-[#2A1A12] border border-[#4A3022] p-8 text-center space-y-3">
          <h2 className="font-display text-3xl text-[#F2E8D7]">Still have a question?</h2>
          <p className="text-xs sm:text-sm text-[#C7B2A1] font-light">
            Our Karnataka roastery concierge is happy to help with grind selection or orders.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-lg"
            >
              <span>Contact Concierge</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
