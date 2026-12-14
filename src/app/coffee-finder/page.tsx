"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight, RotateCcw, Check, ShoppingBag, ChevronLeft } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { POPULAR_PRODUCTS, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface QuizAnswers {
  milkOrBlack: string;
  strength: string;
  chicory: string;
  brewMethod: string;
  taste: string;
}

const QUESTIONS: {
  key: keyof QuizAnswers;
  title: string;
  options: { value: string; label: string; desc: string }[];
}[] = [
  {
    key: "milkOrBlack",
    title: "How do you usually enjoy your cup?",
    options: [
      { value: "milk", label: "With Hot Frothed Milk", desc: "Classic creamy South Indian filter coffee or latte." },
      { value: "black", label: "Black / No Milk", desc: "Clean, aromatic pour-over, press, or black decoction." },
      { value: "both", label: "Both — Depends on the Day", desc: "Versatile balance across milk and black brews." },
    ],
  },
  {
    key: "strength",
    title: "What roast strength do you prefer?",
    options: [
      { value: "balanced", label: "Smooth & Balanced", desc: "Medium body with gentle honeyed sweetness." },
      { value: "rich", label: "Rich & Traditional", desc: "Full-bodied, velvety crema with everyday warmth." },
      { value: "intense", label: "Bold & Intense", desc: "Dark, smoky roast that cuts fiercely through milk." },
    ],
  },
  {
    key: "chicory",
    title: "What is your chicory preference?",
    options: [
      { value: "classic-20", label: "Classic 80:20 Blend", desc: "20% roasted chicory for authentic body and aroma." },
      { value: "strong-30", label: "Strong 70:30 Blend", desc: "30% toasted chicory for thick, syrupy decoction." },
      { value: "none", label: "100% Pure Coffee (No Chicory)", desc: "Pure single-estate Karnataka Arabica beans." },
    ],
  },
  {
    key: "brewMethod",
    title: "Which brewing method do you use?",
    options: [
      { value: "brass-filter", label: "Traditional Brass Filter", desc: "Classic South Indian slow percolation filter." },
      { value: "moka-espresso", label: "Moka Pot / Espresso", desc: "Concentrated stovetop or espresso extraction." },
      { value: "pour-press", label: "Pour-Over / French Press / Aeropress", desc: "Clean immersion or drip brewing." },
    ],
  },
  {
    key: "taste",
    title: "Which flavour profile appeals most?",
    options: [
      { value: "caramel", label: "Dark Cocoa & Caramelized Jaggery", desc: "Warm, comforting hotel-style South Indian finish." },
      { value: "smoky", label: "85% Dark Chocolate & Toasted Oak", desc: "Deep, smoky dark-roast intensity." },
      { value: "floral", label: "Wild Honey, Jasmine & Citrus", desc: "Bright, aromatic single-estate purity." },
      { value: "trio", label: "I Want to Taste All Three / Gifting", desc: "Explore the complete Karnataka trilogy." },
    ],
  },
];

export default function CoffeeFinderPage() {
  const { addItem } = useCart();

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({
    milkOrBlack: "",
    strength: "",
    chicory: "",
    brewMethod: "",
    taste: "",
  });
  const [added, setAdded] = useState(false);

  const getRecommendation = (): { product: Product; reason: string } => {
    if (answers.taste === "trio") {
      const gift = POPULAR_PRODUCTS.find((p) => p.id === "kavero-gift-pack")!;
      return {
        product: gift,
        reason:
          "The KAVERO Gift Pack brings together all three Karnataka signatures (Original Filter Coffee, Estate Blend, and Bold Roast) in one presentation box so you can experience every roast.",
      };
    }

    if (
      answers.chicory === "none" ||
      answers.milkOrBlack === "black" ||
      answers.taste === "floral" ||
      answers.brewMethod === "pour-press"
    ) {
      const estate = POPULAR_PRODUCTS.find((p) => p.id === "estate-blend")!;
      return {
        product: estate,
        reason:
          "Estate Blend is 100% pure single-estate Karnataka Arabica with zero chicory. Medium roasted for wild honey sweetness, jasmine aromatics, and clean clarity.",
      };
    }

    if (
      answers.strength === "intense" ||
      answers.chicory === "strong-30" ||
      answers.taste === "smoky" ||
      answers.brewMethod === "moka-espresso"
    ) {
      const bold = POPULAR_PRODUCTS.find((p) => p.id === "bold-roast")!;
      return {
        product: bold,
        reason:
          "Bold Roast (70:30) is slow drum-roasted dark to deliver bittersweet 85% dark chocolate richness and heavy syrupy body that shines through hot milk or espresso.",
      };
    }

    const original = POPULAR_PRODUCTS.find((p) => p.id === "original-filter-coffee")!;
    return {
      product: original,
      reason:
        "Original Filter Coffee (80:20) is our heritage Chikmagalur decoction blend—balanced, aromatic, and calibrated for creamy traditional brass filter coffee.",
    };
  };

  const handleSelect = (key: keyof QuizAnswers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStep((s) => s + 1);
  };

  const resetQuiz = () => {
    setAnswers({ milkOrBlack: "", strength: "", chicory: "", brewMethod: "", taste: "" });
    setStep(0);
    setAdded(false);
  };

  const isComplete = step >= QUESTIONS.length;
  const currentQuestion = QUESTIONS[step];
  const recommendation = isComplete ? getRecommendation() : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 kavero-page-enter max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 w-full">
        <div className="text-center space-y-3 mb-12">
          <span className="font-script text-[#C28B5E] text-3xl sm:text-4xl block leading-none select-none">
            Tailored To Your Palate
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7]">
            Find Your Ideal <em className="italic font-normal text-[#C28B5E]">Coffee Match</em>
          </h1>
          <p className="text-xs sm:text-sm text-[#C7B2A1] font-light max-w-lg mx-auto">
            Answer five quick questions about your milk preference, roast strength, chicory ratio,
            brewing method, and flavour profile.
          </p>
        </div>

        {!isComplete && currentQuestion ? (
          <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-10 shadow-luxury space-y-8">
            {/* Progress */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-[#C7B2A1]">
                <span className="uppercase tracking-[0.14em] text-[#C28B5E] font-semibold">
                  Question {step + 1} of {QUESTIONS.length}
                </span>
                <span>{Math.round(((step + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#1E120B] rounded-full overflow-hidden border border-[#4A3022]">
                <div
                  className="h-full bg-[#A96C40] transition-all duration-300 ease-editorial"
                  style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl text-[#F2E8D7] text-center">
                {currentQuestion.title}
              </h2>

              <div
                className={`grid grid-cols-1 gap-4 ${
                  currentQuestion.options.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-3"
                }`}
              >
                {currentQuestion.options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelect(currentQuestion.key, opt.value)}
                    className="p-5 sm:p-6 rounded-xl bg-[#2A1A12] border border-[#4A3022] hover:border-[#C28B5E] hover:bg-[#322016] transition-all text-left space-y-2 cursor-pointer group"
                  >
                    <span className="font-display text-2xl text-[#F2E8D7] group-hover:text-[#C28B5E] transition-colors block leading-tight">
                      {opt.label}
                    </span>
                    <span className="text-xs text-[#C7B2A1] font-light block leading-relaxed">
                      {opt.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {step > 0 && (
              <div className="pt-2 border-t border-[#4A3022]/60">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-1.5 text-xs text-[#C7B2A1] hover:text-[#F2E8D7] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous Question</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          recommendation && (
            <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-10 shadow-luxury space-y-8">
              <div className="text-center space-y-1.5 pb-5 border-b border-[#4A3022]">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#C28B5E] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Your Recommended Roast
                </span>
                <h2 className="font-display text-4xl text-[#F2E8D7]">
                  {recommendation.product.name}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5 relative aspect-[4/5] rounded-xl bg-[#E5D7C5] overflow-hidden border border-[#4A3022] select-none">
                  <Image
                    src={recommendation.product.image}
                    alt={recommendation.product.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 340px"
                    draggable={false}
                    className="object-cover kavero-nondraggable-image"
                  />
                </div>

                <div className="md:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded bg-[#2A1A12] border border-[#4A3022] text-[#C28B5E] font-medium">
                      {recommendation.product.roastLevel} Roast
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#294736]/50 border border-[#294736] text-[#F2E8D7]">
                      {recommendation.product.coffeeTypeLabel}
                    </span>
                  </div>

                  <p className="text-2xl font-semibold text-[#F2E8D7]">
                    ₹{recommendation.product.price}{" "}
                    <span className="text-xs text-[#C7B2A1] font-normal">
                      ({recommendation.product.weight})
                    </span>
                  </p>

                  <p className="text-sm text-[#C7B2A1] font-light leading-relaxed p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022]">
                    {recommendation.reason}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {recommendation.product.tastingNotes.map((note) => (
                      <span
                        key={note}
                        className="text-xs px-2.5 py-1 rounded bg-[#1E120B] border border-[#4A3022] text-[#E6D9C3]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        addItem(recommendation.product, { quantity: 1 });
                        setAdded(true);
                        window.setTimeout(() => setAdded(false), 1800);
                      }}
                      className="h-12 px-6 rounded-xl bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 shadow-copper cursor-pointer"
                    >
                      {added ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Cart</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Add to Cart · ₹{recommendation.product.price}</span>
                        </>
                      )}
                    </button>

                    <Link
                      href={`/shop/${recommendation.product.slug}`}
                      className="h-12 px-6 rounded-xl bg-[#2A1A12] hover:bg-[#322016] border border-[#4A3022] hover:border-[#C28B5E] text-xs font-semibold uppercase tracking-[0.12em] text-[#F2E8D7] inline-flex items-center justify-center gap-2"
                    >
                      <span>View Product</span>
                      <ArrowRight className="w-4 h-4 text-[#C28B5E]" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#4A3022]/60 flex justify-center">
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-1.5 text-xs text-[#C28B5E] hover:text-[#F2E8D7] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake Coffee Match Quiz</span>
                </button>
              </div>
            </div>
          )
        )}
      </main>

      <Footer />
    </div>
  );
}
