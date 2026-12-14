"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Trash2, Plus, Minus, ShoppingBag, ShieldCheck } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    subtotal,
    shippingFee,
    freeShippingThreshold,
    amountNeededForFreeShipping,
    freeShippingProgress,
    total,
  } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 kavero-page-enter kavero-container py-12 sm:py-16">
        <div className="text-center space-y-2 mb-12">
          <span className="font-script text-[#C28B5E] text-3xl block leading-none select-none">
            Fresh From Karnataka
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7]">
            Your Shopping Cart
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="max-w-md mx-auto text-center py-16 px-6 rounded-2xl bg-[#24160E] border border-[#4A3022] space-y-5 shadow-luxury">
            <div className="w-16 h-16 rounded-2xl bg-[#2A1A12] border border-[#4A3022] flex items-center justify-center text-[#C28B5E] mx-auto">
              <ShoppingBag className="w-8 h-8 stroke-[1.4]" />
            </div>
            <h2 className="font-display text-3xl text-[#F2E8D7]">Your cart is empty</h2>
            <p className="text-xs sm:text-sm text-[#C7B2A1] font-light leading-relaxed">
              Explore our single-estate Karnataka filter coffees and pure Arabica blends.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3.5 rounded-lg transition-colors shadow-copper"
            >
              <span>Shop Coffee</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              {/* Free Shipping Progress */}
              <div className="rounded-xl bg-[#24160E] border border-[#4A3022] p-5">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span>
                    {amountNeededForFreeShipping === 0 ? (
                      <span className="text-[#78B38F] font-medium">
                        You have unlocked FREE Pan-India Shipping!
                      </span>
                    ) : (
                      <span className="text-[#E6D9C3]">
                        Add <strong className="text-[#C28B5E]">₹{amountNeededForFreeShipping}</strong>{" "}
                        more for Free Shipping
                      </span>
                    )}
                  </span>
                  <span className="text-[#C7B2A1]">₹{freeShippingThreshold} threshold</span>
                </div>
                <div className="w-full h-2 bg-[#1E120B] rounded-full overflow-hidden border border-[#4A3022]">
                  <div
                    className="h-full bg-[#A96C40] rounded-full transition-all duration-500 ease-editorial"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Items */}
              <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] divide-y divide-[#4A3022]/60 overflow-hidden">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <Link
                        href={`/shop/${item.productId}`}
                        className="relative w-20 aspect-[3/4] rounded-lg bg-[#E5D7C5] overflow-hidden shrink-0"
                      >
                        <Image src={item.image} alt={item.alt} fill sizes="80px" className="object-cover" />
                      </Link>
                      <div className="space-y-1">
                        <Link
                          href={`/shop/${item.productId}`}
                          className="font-display text-2xl text-[#F2E8D7] hover:text-[#C28B5E] transition-colors block leading-tight"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#C7B2A1]">
                          {item.weight} · {item.grindLabel}
                        </p>
                        <p className="text-xs text-[#C28B5E]">₹{item.price} each</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 pt-2 sm:pt-0 border-t sm:border-0 border-[#4A3022]/50">
                      <div className="inline-flex items-center rounded-lg border border-[#4A3022] bg-[#1E120B] overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          type="button"
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#C7B2A1] hover:text-[#F2E8D7] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center text-xs font-semibold text-[#F2E8D7]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          type="button"
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#C7B2A1] hover:text-[#F2E8D7] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-semibold text-base text-[#F2E8D7] min-w-[70px] text-right">
                        ₹{item.price * item.quantity}
                      </span>

                      <button
                        onClick={() => removeItem(item.id)}
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        className="text-[#C7B2A1]/70 hover:text-[#D97A6C] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/shop" className="inline-block text-xs text-[#C28B5E] hover:underline">
                ← Continue Shopping
              </Link>
            </div>

            {/* Summary */}
            <aside className="lg:col-span-4 rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-7 space-y-5 shadow-warm">
              <h2 className="font-display text-3xl text-[#F2E8D7] pb-3 border-b border-[#4A3022]">
                Order Summary
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-[#C7B2A1]">
                  <span>Subtotal</span>
                  <span className="text-[#F2E8D7]">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-[#C7B2A1]">
                  <span>Shipping</span>
                  <span className={shippingFee === 0 ? "text-[#78B38F] font-semibold" : "text-[#F2E8D7]"}>
                    {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#4A3022] flex justify-between items-baseline">
                  <span className="font-display text-2xl text-[#F2E8D7]">Total</span>
                  <span className="text-xl font-semibold text-[#C28B5E]">₹{total}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full h-12 rounded-xl bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] flex items-center justify-center gap-2 shadow-copper"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="pt-3 border-t border-[#4A3022]/60 flex items-center gap-2 text-xs text-[#C7B2A1]">
                <ShieldCheck className="w-4 h-4 text-[#3E6B51] shrink-0" />
                <span>Freshly roasted in small batches from Karnataka estates</span>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
