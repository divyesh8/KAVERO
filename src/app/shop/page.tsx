"use client";

import { useMemo, Suspense, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, ArrowUpDown, RotateCcw, Sparkles } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/ui/ProductCard";
import { POPULAR_PRODUCTS } from "@/data/products";

const CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "filter-coffee", label: "Filter Coffee" },
  { id: "pure-coffee", label: "Pure Coffee" },
  { id: "dark-roast", label: "Dark Roast" },
  { id: "gift-packs", label: "Gift Packs" },
] as const;

const ROASTS = [
  { id: "all", label: "All Roasts" },
  { id: "Light", label: "Light" },
  { id: "Medium", label: "Medium" },
  { id: "Dark", label: "Dark" },
] as const;

const COFFEE_TYPES = [
  { id: "all", label: "All Coffee Types" },
  { id: "with-chicory", label: "With Chicory" },
  { id: "pure-coffee", label: "100% Pure Coffee" },
] as const;

const PRICE_RANGES = [
  { id: "all", label: "All Prices" },
  { id: "under-200", label: "Under ₹200" },
  { id: "200-500", label: "₹200 – ₹500" },
  { id: "above-500", label: "Above ₹500" },
] as const;

const SORT_OPTIONS = [
  { id: "featured", label: "Featured" },
  { id: "best-selling", label: "Best Selling" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "newest", label: "Newest" },
] as const;

function ShopContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const category = searchParams.get("category") || "all";
  const roast = searchParams.get("roast") || "all";
  const coffeeType = searchParams.get("type") || "all";
  const priceRange = searchParams.get("price") || "all";
  const inStockOnly = searchParams.get("inStock") === "true";
  const sortBy = searchParams.get("sort") || "featured";
  const searchQuery = searchParams.get("q") || "";

  const updateQuery = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, val] of Object.entries(updates)) {
        if (!val || val === "all" || val === "false") {
          params.delete(key);
        } else {
          params.set(key, val);
        }
      }
      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const clearAllFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  const hasActiveFilters =
    category !== "all" ||
    roast !== "all" ||
    coffeeType !== "all" ||
    priceRange !== "all" ||
    inStockOnly ||
    Boolean(searchQuery.trim());

  const filteredProducts = useMemo(() => {
    return POPULAR_PRODUCTS.filter((product) => {
      if (category !== "all" && product.filterCategory !== category) {
        return false;
      }

      if (roast !== "all") {
        if (roast === "Light" && product.roastFilterGroup !== "Light") return false;
        if (roast === "Medium" && product.roastFilterGroup !== "Medium") return false;
        if (roast === "Dark" && product.roastLevel !== "Dark") return false;
      }

      if (coffeeType !== "all" && product.coffeeType !== coffeeType) {
        return false;
      }

      if (priceRange === "under-200" && product.price >= 200) return false;
      if (priceRange === "200-500" && (product.price < 200 || product.price > 500)) return false;
      if (priceRange === "above-500" && product.price <= 500) return false;

      if (inStockOnly && !product.inStock) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          product.name.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          product.roastLevel.toLowerCase().includes(q) ||
          product.coffeeTypeLabel.toLowerCase().includes(q) ||
          product.categoryLabel.toLowerCase().includes(q) ||
          product.origin.toLowerCase().includes(q) ||
          product.tastingNotes.some((n) => n.toLowerCase().includes(q));
        if (!matches) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "best-selling") return a.bestsellerRank - b.bestsellerRank;
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "newest") return b.releaseOrder - a.releaseOrder;
      return 0;
    });
  }, [category, roast, coffeeType, priceRange, inStockOnly, searchQuery, sortBy]);

  return (
    <div className="kavero-container py-12 sm:py-16">
      {/* Shop Header */}
      <div className="max-w-2xl mb-10 space-y-3">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#C28B5E] font-semibold block">
          Small-Batch Roastery
        </span>
        <h1 className="font-display font-medium text-4xl sm:text-5xl lg:text-[54px] text-[#F2E8D7] leading-[1.04] tracking-[-0.015em]">
          Shop KAVERO <em className="italic font-normal text-[#C28B5E]">Coffee</em>
        </h1>
        <p className="text-sm sm:text-[15px] text-[#C7B2A1] font-light leading-relaxed">
          Explore our collection of small-batch specialty coffees from Karnataka—harvested from
          shade-grown estates in Chikmagalur and Coorg.
        </p>
      </div>

      {/* Category Pills Row */}
      <div className="flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#4A3022]/60 mb-6">
        {CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateQuery({ category: cat.id })}
              className={`px-4 py-2 rounded-lg text-xs font-medium tracking-[0.06em] uppercase transition-colors cursor-pointer border ${
                active
                  ? "bg-[#A96C40] border-[#C28B5E] text-[#FAF4E8]"
                  : "bg-[#2A1A12] border-[#4A3022] text-[#C7B2A1] hover:text-[#F2E8D7] hover:border-[#C28B5E]/60"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Filter & Sort Bar */}
      <div className="rounded-xl bg-[#24160E] border border-[#4A3022]/80 p-4 sm:p-5 mb-10 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
          {/* Search Input */}
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-[#C28B5E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => updateQuery({ q: e.target.value })}
              placeholder="Search name, roast, tasting notes..."
              aria-label="Search coffees"
              className="w-full h-10 bg-[#1E120B] border border-[#4A3022] rounded-lg pl-10 pr-3 text-xs sm:text-sm text-[#F2E8D7] placeholder:text-[#C7B2A1]/55 focus:outline-none focus:border-[#C28B5E]"
            />
          </div>

          {/* Filters */}
          <div className="md:col-span-8 flex flex-wrap items-center gap-2.5 lg:justify-end">
            {/* Roast Level */}
            <div className="flex items-center gap-1.5 bg-[#1E120B] border border-[#4A3022] rounded-lg px-3 h-10">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C28B5E] shrink-0" />
              <select
                value={roast}
                onChange={(e) => updateQuery({ roast: e.target.value })}
                aria-label="Filter by roast level"
                className="bg-transparent text-xs text-[#F2E8D7] focus:outline-none cursor-pointer"
              >
                {ROASTS.map((r) => (
                  <option key={r.id} value={r.id} className="bg-[#1E120B] text-[#F2E8D7]">
                    Roast: {r.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Coffee Type */}
            <div className="flex items-center bg-[#1E120B] border border-[#4A3022] rounded-lg px-3 h-10">
              <select
                value={coffeeType}
                onChange={(e) => updateQuery({ type: e.target.value })}
                aria-label="Filter by coffee type"
                className="bg-transparent text-xs text-[#F2E8D7] focus:outline-none cursor-pointer"
              >
                {COFFEE_TYPES.map((t) => (
                  <option key={t.id} value={t.id} className="bg-[#1E120B] text-[#F2E8D7]">
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="flex items-center bg-[#1E120B] border border-[#4A3022] rounded-lg px-3 h-10">
              <select
                value={priceRange}
                onChange={(e) => updateQuery({ price: e.target.value })}
                aria-label="Filter by price range"
                className="bg-transparent text-xs text-[#F2E8D7] focus:outline-none cursor-pointer"
              >
                {PRICE_RANGES.map((p) => (
                  <option key={p.id} value={p.id} className="bg-[#1E120B] text-[#F2E8D7]">
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Availability */}
            <label className="inline-flex items-center gap-2 bg-[#1E120B] border border-[#4A3022] rounded-lg px-3 h-10 text-xs text-[#F2E8D7] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => updateQuery({ inStock: e.target.checked ? "true" : null })}
                className="accent-[#A96C40] rounded cursor-pointer"
              />
              <span>In Stock</span>
            </label>

            {/* Sort */}
            <div className="flex items-center gap-1.5 bg-[#1E120B] border border-[#4A3022] rounded-lg px-3 h-10">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#C28B5E] shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => updateQuery({ sort: e.target.value })}
                aria-label="Sort products"
                className="bg-transparent text-xs text-[#F2E8D7] focus:outline-none cursor-pointer"
              >
                {SORT_OPTIONS.map((s) => (
                  <option key={s.id} value={s.id} className="bg-[#1E120B] text-[#F2E8D7]">
                    Sort: {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count + Clear All */}
        <div className="pt-3 border-t border-[#4A3022]/45 flex flex-wrap items-center justify-between gap-3 text-xs text-[#C7B2A1]">
          <span>
            Showing <strong className="text-[#F2E8D7]">{filteredProducts.length}</strong> of{" "}
            {POPULAR_PRODUCTS.length} coffees
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1.5 text-[#C28B5E] hover:text-[#F2E8D7] font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear All Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] py-20 px-6 text-center max-w-lg mx-auto space-y-4">
          <h2 className="font-display text-3xl text-[#F2E8D7]">
            No coffees match those filters
          </h2>
          <p className="text-xs sm:text-sm text-[#C7B2A1] font-light leading-relaxed">
            Our current Karnataka harvest features Medium, Medium-Dark, and Dark small-batch roasts.
            Clear your filters to browse the complete lineup.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="inline-flex items-center gap-2 bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} priority={idx < 4} />
          ))}
        </div>
      )}

      {/* Coffee Finder Assistance Strip */}
      <div className="mt-16 rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#C28B5E] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Need Help Choosing?
          </span>
          <h2 className="font-display text-2xl sm:text-3xl text-[#F2E8D7]">
            Try the KAVERO Coffee Match Quiz
          </h2>
          <p className="text-xs sm:text-sm text-[#C7B2A1] font-light max-w-lg">
            Tell us your brewing style, preferred strength, and chicory preference for an instant
            roastery recommendation.
          </p>
        </div>

        <Link
          href="/coffee-finder"
          className="bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3.5 rounded-lg transition-colors shrink-0"
        >
          Find My Coffee →
        </Link>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1 kavero-page-enter">
        <Suspense
          fallback={
            <div className="py-24 text-center text-xs uppercase tracking-[0.18em] text-[#C7B2A1]">
              Loading Karnataka estate coffees…
            </div>
          }
        >
          <ShopContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
