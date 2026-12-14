"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShoppingBag,
  Check,
  Heart,
  Plus,
  Minus,
  Maximize2,
  X,
  ChevronRight,
  ArrowRight,
  Truck,
  ShieldCheck,
  MapPin,
  Loader2,
} from "lucide-react";
import { Product, ProductVariant, GrindOptionId, getDiscountPercent } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { ProductCard } from "@/components/ui/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

const ALL_GRINDS: { id: GrindOptionId; label: string; desc: string }[] = [
  { id: "fine-filter", label: "Traditional Filter Grind", desc: "Calibrated for brass filter decoction" },
  { id: "whole-beans", label: "Whole Bean", desc: "Grind fresh right before brewing" },
  { id: "medium-press", label: "Medium Grind", desc: "Pour-over, French Press & Moka Pot" },
];

type DetailTab = "description" | "tasting" | "origin" | "roast" | "brewing" | "shipping";

export function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const { isWishlisted, toggleItem } = useWishlist();

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [selectedGrind, setSelectedGrind] = useState<GrindOptionId>(
    product.supportedGrinds[0] || "fine-filter"
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product.image);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailTab>("description");

  // Real PIN code serviceability checker backed by /api/checkout/pincode
  const [pinInput, setPinInput] = useState("");
  const [pinState, setPinState] = useState<"idle" | "loading" | "valid" | "invalid">("idle");
  const [pinResult, setPinResult] = useState("");

  const saved = isWishlisted(product.id);
  const validGrinds = ALL_GRINDS.filter((g) => product.supportedGrinds.includes(g.id));
  const scaledCompareAt = product.compareAtPrice
    ? Math.round(product.compareAtPrice * (selectedVariant.price / product.price))
    : undefined;
  const discountPct = getDiscountPercent(product, selectedVariant.price);

  const handleAddToCart = () => {
    addItem(product, {
      variant: selectedVariant,
      quantity,
      grind: selectedGrind,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, {
      variant: selectedVariant,
      quantity,
      grind: selectedGrind,
    });
    router.push("/checkout");
  };

  const checkPinCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pinInput.replace(/\D/g, "");
    if (cleaned.length !== 6) {
      setPinState("invalid");
      setPinResult("Please enter a valid 6-digit Indian PIN code.");
      return;
    }

    setPinState("loading");
    setPinResult("");
    try {
      const res = await fetch(`/api/checkout/pincode?pincode=${cleaned}`);
      const data = await res.json();
      if (res.ok && data.valid) {
        setPinState("valid");
        setPinResult(`Deliverable to ${data.city}, ${data.state} · Estimated ${data.estimatedDays}`);
      } else {
        setPinState("invalid");
        setPinResult(data.message || "Unable to verify PIN code.");
      }
    } catch {
      setPinState("invalid");
      setPinResult("Network error checking PIN code.");
    }
  };

  const tabs: { id: DetailTab; label: string }[] = [
    { id: "description", label: "Description" },
    { id: "tasting", label: "Tasting Notes" },
    { id: "origin", label: "Origin & Estate" },
    { id: "roast", label: "Roast Profile" },
    { id: "brewing", label: "Brewing Guide" },
    { id: "shipping", label: "Shipping & Returns" },
  ];

  return (
    <div className="kavero-container py-8 sm:py-12 lg:py-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-[#C7B2A1] mb-8"
      >
        <Link href="/" className="hover:text-[#F2E8D7] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#4A3022]" />
        <Link href="/shop" className="hover:text-[#F2E8D7] transition-colors">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#4A3022]" />
        <span className="text-[#C28B5E] font-medium">{product.name}</span>
      </nav>

      {/* Main Two-Column Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* LEFT COLUMN: Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative w-full aspect-[4/5] max-h-[620px] rounded-2xl bg-[#E5D7C5] border border-[#4A3022] overflow-hidden group select-none shadow-luxury">
            <Image
              src={activeImage}
              alt={product.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              draggable={false}
              className="object-cover object-center transition-transform duration-500 ease-editorial group-hover:scale-[1.03] kavero-nondraggable-image"
            />

            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              aria-label="Zoom product photograph"
              className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#1E120B]/85 border border-[#4A3022] text-[#F2E8D7] hover:border-[#C28B5E] hover:text-[#C28B5E] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            <div className="absolute bottom-4 left-4 bg-[#1E120B]/90 border border-[#4A3022] px-3 py-1.5 rounded-lg flex items-center gap-2 text-xs text-[#F2E8D7]">
              <span className="text-[#C7B2A1]">Roast</span>
              <span className="font-semibold text-[#C28B5E]">{product.roastLevel}</span>
              <span className="flex items-center gap-1 pl-1">
                {[1, 2, 3, 4, 5].map((dot) => (
                  <span
                    key={dot}
                    className={`w-1.5 h-1.5 rounded-full ${
                      dot <= product.intensity ? "bg-[#C28B5E]" : "bg-[#4A3022]"
                    }`}
                  />
                ))}
              </span>
            </div>
          </div>

          {/* Gallery Thumbnails */}
          <div className="grid grid-cols-3 gap-3">
            {product.gallery.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(img)}
                aria-label={`View image ${idx + 1} of ${product.name}`}
                className={`relative aspect-[4/3] rounded-xl overflow-hidden bg-[#E5D7C5] border transition-all cursor-pointer ${
                  activeImage === img
                    ? "border-[#C28B5E] ring-2 ring-[#A96C40]/45"
                    : "border-[#4A3022] opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} angle ${idx + 1}`}
                  fill
                  sizes="180px"
                  draggable={false}
                  className="object-cover kavero-nondraggable-image"
                />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Details & Purchase Interface */}
        <div className="lg:col-span-6 space-y-6">
          {/* Header Block */}
          <div className="space-y-3 pb-6 border-b border-[#4A3022]/70">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="uppercase tracking-[0.16em] text-[#C28B5E] font-semibold">
                {product.categoryLabel}
              </span>
              <span className="text-[#4A3022]">•</span>
              <span className="text-[#C7B2A1]">{product.origin}</span>
              <span className="text-[#4A3022]">•</span>
              <span className="text-[#3E6B51] font-medium">In Stock</span>
            </div>

            <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7] leading-[1.04]">
              {product.name}
            </h1>

            <p className="text-sm text-[#C28B5E] font-medium">{product.subtitle}</p>

            {/* Price & Genuine Savings */}
            <div className="flex flex-wrap items-baseline gap-3 pt-1">
              <span className="text-3xl sm:text-4xl font-semibold text-[#F2E8D7]">
                ₹{selectedVariant.price}
              </span>
              {scaledCompareAt && scaledCompareAt > selectedVariant.price && (
                <span className="text-base text-[#C7B2A1]/60 line-through">₹{scaledCompareAt}</span>
              )}
              {discountPct && (
                <span className="text-xs font-semibold uppercase tracking-[0.08em] px-2.5 py-1 rounded bg-[#294736] text-[#FAF4E8]">
                  Save {discountPct}%
                </span>
              )}
              <span className="text-xs text-[#C7B2A1]">Inclusive of GST ({selectedVariant.weight})</span>
            </div>

            <p className="text-sm text-[#C7B2A1] font-light leading-relaxed pt-1">
              {product.description}
            </p>
          </div>

          {/* Tasting Notes */}
          <div className="space-y-2.5">
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#C7B2A1] font-semibold block">
              Tasting Notes
            </span>
            <div className="flex flex-wrap gap-2">
              {product.tastingNotes.map((note) => (
                <span
                  key={note}
                  className="px-3 py-1.5 rounded-lg bg-[#2A1A12] border border-[#4A3022] text-xs text-[#F2E8D7]"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Weight Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.16em] text-[#C7B2A1] font-semibold">
                Select Weight
              </span>
              <span className="text-[#C28B5E] font-mono text-[11px]">{selectedVariant.sku}</span>
            </div>
            <div className={`grid gap-3 ${product.variants.length === 1 ? "grid-cols-1 max-w-[200px]" : "grid-cols-3"}`}>
              {product.variants.map((variant) => {
                const active = selectedVariant.id === variant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`py-3 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                      active
                        ? "bg-[#A96C40]/20 border-[#C28B5E] text-[#F2E8D7] ring-1 ring-[#C28B5E]"
                        : "bg-[#2A1A12] border-[#4A3022] text-[#C7B2A1] hover:border-[#C28B5E]/60 hover:text-[#F2E8D7]"
                    }`}
                  >
                    <div className="text-xs font-semibold">{variant.weight}</div>
                    <div className="text-xs text-[#C28B5E] mt-0.5">₹{variant.price}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grind Selector */}
          <div className="space-y-2.5">
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#C7B2A1] font-semibold block">
              Select Grind
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {validGrinds.map((g) => {
                const active = selectedGrind === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGrind(g.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? "bg-[#A96C40]/18 border-[#C28B5E] text-[#F2E8D7]"
                        : "bg-[#2A1A12] border-[#4A3022] text-[#C7B2A1] hover:border-[#C28B5E]/60"
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#F2E8D7]">{g.label}</div>
                    <div className="text-[11px] text-[#C7B2A1] font-light mt-0.5">{g.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Add to Cart + Wishlist + Buy Now */}
          <div className="space-y-3 pt-2">
            <div className="flex items-stretch gap-3">
              {/* Quantity */}
              <div className="flex items-center rounded-xl border border-[#4A3022] bg-[#2A1A12] h-12 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full flex items-center justify-center text-[#C7B2A1] hover:text-[#F2E8D7] hover:bg-[#352218] transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-semibold text-[#F2E8D7]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-full flex items-center justify-center text-[#C7B2A1] hover:text-[#F2E8D7] hover:bg-[#352218] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Prominent Add to Cart CTA */}
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 h-12 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] transition-all flex items-center justify-center gap-2 shadow-copper cursor-pointer ${
                  added
                    ? "bg-[#294736] text-[#FAF4E8] border border-[#3E6B51]"
                    : "bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8]"
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.2]" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart · ₹{selectedVariant.price * quantity}</span>
                  </>
                )}
              </button>

              {/* Wishlist Toggle */}
              <button
                type="button"
                onClick={() => toggleItem(product.id)}
                aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
                aria-pressed={saved}
                className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  saved
                    ? "bg-[#294736] border-[#3E6B51] text-[#FAF4E8]"
                    : "bg-[#2A1A12] border-[#4A3022] text-[#F2E8D7] hover:border-[#C28B5E]"
                }`}
              >
                <Heart className={`w-4.5 h-4.5 ${saved ? "fill-current" : ""}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full h-11 rounded-xl bg-[#2A1A12] hover:bg-[#352218] border border-[#C28B5E]/60 text-[#F2E8D7] text-xs font-semibold uppercase tracking-[0.12em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Buy Now</span>
              <ArrowRight className="w-4 h-4 text-[#C28B5E]" />
            </button>
          </div>

          {/* Delivery PIN Code Checker */}
          <div className="rounded-xl bg-[#24160E] border border-[#4A3022] p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#F2E8D7]">
                <MapPin className="w-3.5 h-3.5 text-[#C28B5E]" />
                Check Delivery Timeline
              </span>
              <span className="text-[11px] text-[#C7B2A1]">Free shipping above ₹499</span>
            </div>

            <form onSubmit={checkPinCode} className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter 6-digit PIN code (e.g. 560001)"
                aria-label="Delivery PIN code"
                className="flex-1 h-10 rounded-lg bg-[#1E120B] border border-[#4A3022] px-3 text-xs text-[#F2E8D7] placeholder:text-[#C7B2A1]/50 focus:outline-none focus:border-[#C28B5E]"
              />
              <button
                type="submit"
                disabled={pinState === "loading"}
                className="h-10 px-4 rounded-lg bg-[#2A1A12] hover:bg-[#A96C40] border border-[#4A3022] hover:border-[#A96C40] text-xs font-semibold text-[#F2E8D7] transition-colors cursor-pointer shrink-0"
              >
                {pinState === "loading" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Check"}
              </button>
            </form>

            {pinResult && (
              <p
                className={`text-xs ${
                  pinState === "valid" ? "text-[#78B38F]" : "text-[#D97A6C]"
                }`}
              >
                {pinResult}
              </p>
            )}

            <div className="pt-2 border-t border-[#4A3022]/50 grid grid-cols-2 gap-2 text-[11px] text-[#C7B2A1]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#C28B5E] shrink-0" />
                Dispatched within 24 hrs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3E6B51] shrink-0" />
                Single-Estate Authentic
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabbed Additional Product Information */}
      <section className="mt-16 sm:mt-20 pt-10 border-t border-[#4A3022]/70">
        <div
          role="tablist"
          aria-label="Product Information Tabs"
          className="flex flex-wrap gap-2 border-b border-[#4A3022]/70 pb-4 mb-8"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#A96C40] text-[#FAF4E8]"
                  : "bg-[#24160E] text-[#C7B2A1] hover:text-[#F2E8D7] border border-[#4A3022]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-8 text-sm text-[#C7B2A1] leading-relaxed font-light">
          {activeTab === "description" && (
            <div className="space-y-4 max-w-3xl">
              <h2 className="font-display text-3xl text-[#F2E8D7] font-medium">
                The Heritage Behind {product.name}
              </h2>
              <p>{product.longDescription}</p>
              <p className="text-xs text-[#C28B5E]">
                Composition: {product.composition} · Ingredients: {product.ingredients}
              </p>
            </div>
          )}

          {activeTab === "tasting" && (
            <div className="space-y-5 max-w-3xl">
              <h2 className="font-display text-3xl text-[#F2E8D7] font-medium">
                Flavour &amp; Aroma Profile
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {product.tastingNotes.map((note) => (
                  <div
                    key={note}
                    className="p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022] text-center"
                  >
                    <span className="font-display text-lg text-[#F2E8D7] block">{note}</span>
                  </div>
                ))}
              </div>
              <p>{product.description}</p>
            </div>
          )}

          {activeTab === "origin" && (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
              <div className="p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022]">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[#C28B5E]">Region</dt>
                <dd className="text-base text-[#F2E8D7] mt-1 font-normal">{product.origin}</dd>
              </div>
              <div className="p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022]">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[#C28B5E]">Elevation</dt>
                <dd className="text-base text-[#F2E8D7] mt-1 font-normal">{product.elevation}</dd>
              </div>
              <div className="p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022] sm:col-span-2">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[#C28B5E]">Processing Method</dt>
                <dd className="text-base text-[#F2E8D7] mt-1 font-normal">{product.process}</dd>
              </div>
            </dl>
          )}

          {activeTab === "roast" && (
            <div className="space-y-5 max-w-2xl">
              <h2 className="font-display text-3xl text-[#F2E8D7] font-medium">
                {product.roastLevel} Drum Roast
              </h2>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-[#C7B2A1]">
                  <span>Roast Intensity</span>
                  <span className="text-[#C28B5E] font-semibold">{product.intensity} / 5</span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`h-2 rounded-full ${
                        level <= product.intensity ? "bg-[#A96C40]" : "bg-[#1E120B] border border-[#4A3022]"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p>
                Coffee type: <strong className="text-[#F2E8D7] font-medium">{product.coffeeTypeLabel}</strong>. Slow
                drum-roasted in small weekly batches at our Karnataka roastery to develop balanced
                sweetness without burnt bitterness.
              </p>
            </div>
          )}

          {activeTab === "brewing" && (
            <div className="space-y-5 max-w-3xl">
              <h2 className="font-display text-3xl text-[#F2E8D7] font-medium">
                Recommended Brewing
              </h2>
              <p>
                Best enjoyed via:{" "}
                <strong className="text-[#F2E8D7] font-medium">{product.recommendedBrew}</strong>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022]">
                  <span className="text-[#C28B5E] font-semibold block mb-1">1. Dose (20 g)</span>
                  Add 2.5 tbsp coffee powder into the upper filter chamber and level gently.
                </div>
                <div className="p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022]">
                  <span className="text-[#C28B5E] font-semibold block mb-1">2. Water (100 ml)</span>
                  Pour freshly boiled water (93–95°C) over the disc and cover to percolate 12 mins.
                </div>
                <div className="p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022]">
                  <span className="text-[#C28B5E] font-semibold block mb-1">3. Serve (1 : 2)</span>
                  Blend 1 part thick first decoction with 2 parts hot frothed milk and jaggery.
                </div>
              </div>
              <Link
                href="/brew-guide"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C28B5E] hover:underline"
              >
                Read our complete South Indian Brew Guide →
              </Link>
            </div>
          )}

          {activeTab === "shipping" && (
            <div className="space-y-3 max-w-3xl">
              <h2 className="font-display text-3xl text-[#F2E8D7] font-medium">
                Shipping &amp; Freshness Guarantee
              </h2>
              <p>
                Complimentary pan-India shipping on orders above ₹499 (₹60 flat rate below ₹499).
                Orders placed before 1:00 PM IST dispatch the same business day in one-way aroma-valve
                barrier pouches.
              </p>
              <p>
                Transit estimates: 1–2 business days in Karnataka, 2–4 days in major metros, 3–5 days
                across India. Damaged or unsealed parcels are replaced immediately at zero cost.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 sm:mt-20 pt-12 border-t border-[#4A3022]/70">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#C28B5E] font-semibold block">
                More From Karnataka
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#F2E8D7] mt-1">
                You May Also Enjoy
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C28B5E] hover:text-[#F2E8D7]"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Portaled Zoom Lightbox */}
      {isZoomOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            onClick={() => setIsZoomOpen(false)}
            className="fixed inset-0 z-[90] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged product image"
          >
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              aria-label="Close enlarged preview"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#1E120B] border border-[#4A3022] text-[#F2E8D7] hover:border-[#C28B5E] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl aspect-[3/4] max-h-[86vh] rounded-xl overflow-hidden bg-[#E5D7C5]"
            >
              <Image
                src={activeImage}
                alt={product.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover"
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
