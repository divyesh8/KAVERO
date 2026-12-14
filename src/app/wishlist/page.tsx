"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/ui/ProductCard";
import { useWishlist } from "@/context/WishlistContext";

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlist();

  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 kavero-page-enter kavero-container py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#4A3022]/60 mb-10">
          <div className="space-y-2">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C28B5E] font-semibold block">
              Saved Selection
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7]">
              Your Wishlist
            </h1>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="text-xs text-[#C7B2A1] hover:text-[#F2E8D7] underline underline-offset-4 cursor-pointer self-start sm:self-auto"
            >
              Clear Wishlist
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] py-16 px-6 text-center max-w-md mx-auto space-y-4">
            <div className="w-14 h-14 rounded-xl bg-[#2A1A12] border border-[#4A3022] flex items-center justify-center text-[#C28B5E] mx-auto">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="font-display text-3xl text-[#F2E8D7]">Your wishlist is empty</h2>
            <p className="text-xs sm:text-sm text-[#C7B2A1] font-light leading-relaxed">
              Tap the heart icon on any coffee to save it here for your next morning order.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-lg transition-colors"
              >
                <span>Browse Coffees</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
