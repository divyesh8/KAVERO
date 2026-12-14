"use client";

import { useState } from "react";
import Link from "next/link";
import { Package, Search, ArrowRight, Loader2, Heart } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Order } from "@/lib/commerce/store";
import { useWishlist } from "@/context/WishlistContext";

export default function AccountPage() {
  const { totalWishlisted } = useWishlist();
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(searchQuery.trim())}`);
      const data = await res.json();
      if (res.ok && data.success && data.order) {
        setOrders([data.order]);
      } else {
        setOrders([]);
        setError("No orders found matching this reference number or ID.");
      }
    } catch {
      setError("Network error looking up order records.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 kavero-page-enter max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 w-full">
        <div className="text-center space-y-2.5 mb-12">
          <span className="font-script text-[#C28B5E] text-3xl block leading-none select-none">
            Customer Portal
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7]">
            Account &amp; Order Tracking
          </h1>
          <p className="text-sm text-[#C7B2A1] font-light max-w-lg mx-auto">
            Look up any roastery order by reference number, or view your saved coffee wishlist.
          </p>
        </div>

        {/* Order Lookup */}
        <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-8 space-y-6 shadow-warm mb-10">
          <div className="flex items-center gap-3 pb-4 border-b border-[#4A3022]">
            <div className="w-10 h-10 rounded-xl bg-[#A96C40]/15 border border-[#A96C40]/40 flex items-center justify-center text-[#C28B5E]">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl text-[#F2E8D7]">Quick Order Lookup</h2>
              <p className="text-xs text-[#C7B2A1] font-light">
                No password required. Enter your Order Reference (e.g. KAV-123456-789).
              </p>
            </div>
          </div>

          <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#C28B5E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter Order Reference Number..."
                className="w-full h-11 rounded-lg bg-[#1E120B] border border-[#4A3022] pl-10 pr-4 text-sm text-[#F2E8D7] placeholder:text-[#C7B2A1]/45 focus:outline-none focus:border-[#C28B5E]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="h-11 px-6 rounded-lg bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Find Order</span>}
            </button>
          </form>

          {error && <p className="text-xs text-[#D97A6C]">{error}</p>}

          {searched && orders.length > 0 && (
            <div className="pt-4 border-t border-[#4A3022]/60 space-y-3">
              {orders.map((ord) => (
                <Link
                  key={ord.id}
                  href={`/order/${ord.id}`}
                  className="p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022] hover:border-[#C28B5E] flex items-center justify-between transition-colors group"
                >
                  <div className="space-y-1">
                    <span className="font-mono text-sm font-bold text-[#F2E8D7] group-hover:text-[#C28B5E] block">
                      {ord.orderNumber}
                    </span>
                    <span className="text-xs text-[#C7B2A1] block">
                      Placed {new Date(ord.createdAt).toLocaleDateString("en-IN")} · Total: ₹{ord.total}
                    </span>
                    <span className="text-xs text-[#78B38F] capitalize block">
                      Status: {ord.fulfillmentStatus} ({ord.estimatedDelivery})
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#C28B5E] group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Saved Wishlist & Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            href="/wishlist"
            className="p-6 rounded-2xl bg-[#24160E] border border-[#4A3022] hover:border-[#C28B5E] transition-colors space-y-2"
          >
            <Heart className="w-5 h-5 text-[#C28B5E]" />
            <h3 className="font-display text-2xl text-[#F2E8D7]">
              Saved Wishlist ({totalWishlisted})
            </h3>
            <p className="text-xs text-[#C7B2A1] font-light">
              Review your saved Karnataka coffees and move them to your cart.
            </p>
          </Link>

          <Link
            href="/order/track"
            className="p-6 rounded-2xl bg-[#24160E] border border-[#4A3022] hover:border-[#C28B5E] transition-colors space-y-2"
          >
            <Package className="w-5 h-5 text-[#C28B5E]" />
            <h3 className="font-display text-2xl text-[#F2E8D7]">Track Dispatch</h3>
            <p className="text-xs text-[#C7B2A1] font-light">
              Follow small-batch roasting, sealing, and pan-India courier milestones.
            </p>
          </Link>

          <Link
            href="/contact"
            className="p-6 rounded-2xl bg-[#24160E] border border-[#4A3022] hover:border-[#C28B5E] transition-colors space-y-2"
          >
            <ArrowRight className="w-5 h-5 text-[#C28B5E]" />
            <h3 className="font-display text-2xl text-[#F2E8D7]">Estate Concierge</h3>
            <p className="text-xs text-[#C7B2A1] font-light">
              Reach our Chikmagalur support team for grind or delivery assistance.
            </p>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
