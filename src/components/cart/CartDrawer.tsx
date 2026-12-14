"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/context/CartContext";

/**
 * Dark Espresso slide-over Shopping Cart Drawer with free-shipping progress bar,
 * weight/grind metadata, quantity controls, remove action, and empty state.
 */
export function CartDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    totalItems,
    subtotal,
    shippingFee,
    freeShippingThreshold,
    amountNeededForFreeShipping,
    freeShippingProgress,
    total,
    isDrawerOpen,
    closeDrawer,
  } = useCart();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDrawerOpen) {
        closeDrawer();
      }
    };

    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Your KAVERO Coffee Cart"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-black/75 backdrop-blur-[2px] cursor-pointer"
          />

          {/* Panel */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-8">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="w-screen max-w-md bg-[#1E120B] border-l border-[#4A3022] shadow-luxury flex flex-col justify-between text-[#F2E8D7]"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-[#4A3022]/70 bg-[#24160E] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#A96C40]/15 border border-[#A96C40]/40 flex items-center justify-center text-[#C28B5E]">
                    <ShoppingBag className="w-4 h-4 stroke-[1.8]" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-medium text-[#F2E8D7] leading-none">
                      Your Cart
                    </h2>
                    <span className="text-[11px] text-[#C7B2A1] block mt-1">
                      {totalItems} {totalItems === 1 ? "item" : "items"} selected
                    </span>
                  </div>
                </div>

                <button
                  onClick={closeDrawer}
                  type="button"
                  aria-label="Close cart"
                  className="w-8 h-8 rounded-lg border border-[#4A3022] text-[#C7B2A1] hover:text-[#F2E8D7] hover:border-[#C28B5E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Free Shipping Progress Bar */}
              <div className="px-6 py-3.5 bg-[#2A1A12] border-b border-[#4A3022]/60">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[#E6D9C3]">
                    {amountNeededForFreeShipping === 0 ? (
                      <span className="text-[#78B38F] font-medium">
                        Free Pan-India Shipping unlocked!
                      </span>
                    ) : (
                      <span>
                        Add <strong className="text-[#C28B5E]">₹{amountNeededForFreeShipping}</strong>{" "}
                        more for Free Shipping
                      </span>
                    )}
                  </span>
                  <span className="text-[10.5px] text-[#C7B2A1]">₹{freeShippingThreshold}</span>
                </div>
                <div className="w-full h-1.5 bg-[#1E120B] rounded-full overflow-hidden border border-[#4A3022]/60">
                  <div
                    className="h-full bg-[#A96C40] rounded-full transition-all duration-500 ease-editorial"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-[#4A3022]/45">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#2A1A12] border border-[#4A3022] flex items-center justify-center text-[#C28B5E]">
                      <ShoppingBag className="w-7 h-7 stroke-[1.4]" />
                    </div>
                    <div className="space-y-1.5 max-w-xs">
                      <h3 className="font-display text-2xl text-[#F2E8D7]">Your cart is empty</h3>
                      <p className="text-xs text-[#C7B2A1] font-light leading-relaxed">
                        Discover single-estate Karnataka filter coffee freshly drum-roasted in small
                        batches.
                      </p>
                    </div>
                    <Link
                      href="/shop"
                      onClick={closeDrawer}
                      className="inline-flex items-center gap-2 bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-lg transition-colors shadow-copper"
                    >
                      <span>Shop Coffee</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  items.map((item) => (
                    <div key={item.id} className="py-4 first:pt-0 flex gap-4">
                      <Link
                        href={`/shop/${item.productId}`}
                        onClick={closeDrawer}
                        className="relative w-20 aspect-[3/4] rounded-lg bg-[#E5D7C5] overflow-hidden shrink-0 select-none"
                      >
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="80px"
                          draggable={false}
                          className="object-cover kavero-nondraggable-image"
                        />
                      </Link>

                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/shop/${item.productId}`}
                              onClick={closeDrawer}
                              className="font-display text-xl font-medium text-[#F2E8D7] hover:text-[#C28B5E] leading-tight transition-colors"
                            >
                              {item.name}
                            </Link>
                            <button
                              onClick={() => removeItem(item.id)}
                              type="button"
                              aria-label={`Remove ${item.name} from cart`}
                              className="text-[#C7B2A1]/70 hover:text-[#D97A6C] transition-colors p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#C7B2A1] mt-1">
                            {item.weight} · {item.grindLabel}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3">
                          <div className="inline-flex items-center rounded-lg border border-[#4A3022] bg-[#24160E] overflow-hidden">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              type="button"
                              aria-label="Decrease quantity"
                              className="w-7 h-7 flex items-center justify-center text-[#C7B2A1] hover:text-[#F2E8D7] hover:bg-[#2A1A12] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-medium text-[#F2E8D7]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              type="button"
                              aria-label="Increase quantity"
                              className="w-7 h-7 flex items-center justify-center text-[#C7B2A1] hover:text-[#F2E8D7] hover:bg-[#2A1A12] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="text-sm font-semibold text-[#F2E8D7]">
                              ₹{item.price * item.quantity}
                            </span>
                            {item.quantity > 1 && (
                              <span className="block text-[10px] text-[#C7B2A1]">
                                ₹{item.price} each
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Summary */}
              {items.length > 0 && (
                <div className="px-6 py-5 border-t border-[#4A3022] bg-[#24160E] space-y-4">
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-[#C7B2A1]">
                      <span>Subtotal</span>
                      <span className="text-[#F2E8D7]">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-[#C7B2A1]">
                      <span>Pan-India Shipping</span>
                      <span className={shippingFee === 0 ? "text-[#78B38F] font-medium" : "text-[#F2E8D7]"}>
                        {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                      </span>
                    </div>
                    <div className="pt-2.5 border-t border-[#4A3022]/70 flex justify-between items-baseline">
                      <span className="font-display text-xl text-[#F2E8D7]">Total</span>
                      <span className="text-lg font-semibold text-[#C28B5E]">₹{total}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Link
                      href="/checkout"
                      onClick={closeDrawer}
                      className="w-full h-12 rounded-xl bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] transition-colors flex items-center justify-center gap-2 shadow-copper"
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <Link
                      href="/cart"
                      onClick={closeDrawer}
                      className="w-full h-10 rounded-xl bg-[#1E120B] hover:bg-[#2A1A12] border border-[#4A3022] text-xs font-medium text-[#C7B2A1] hover:text-[#F2E8D7] transition-colors flex items-center justify-center"
                    >
                      View Detailed Cart
                    </Link>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-[10.5px] text-[#C7B2A1]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#3E6B51]" />
                    <span>Roasted Fresh in Karnataka · Server-Verified Checkout</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
