"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export function WishlistDrawer() {
  const { items, totalWishlisted, removeItem, isDrawerOpen, closeDrawer } = useWishlist();
  const { addItem } = useCart();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDrawerOpen) closeDrawer();
    };
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Your KAVERO Wishlist"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px] cursor-pointer"
          />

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
                    <Heart className="w-4 h-4 stroke-[1.8]" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-medium text-[#F2E8D7] leading-none">
                      Saved Coffees
                    </h2>
                    <span className="text-[11px] text-[#C7B2A1] block mt-1">
                      {totalWishlisted} {totalWishlisted === 1 ? "item" : "items"} saved
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close wishlist"
                  className="w-8 h-8 rounded-lg border border-[#4A3022] text-[#C7B2A1] hover:text-[#F2E8D7] hover:border-[#C28B5E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-[#4A3022]/45">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                    <div className="w-14 h-14 rounded-xl bg-[#2A1A12] border border-[#4A3022] flex items-center justify-center text-[#C28B5E]">
                      <Heart className="w-6 h-6 stroke-[1.5]" />
                    </div>
                    <div className="space-y-1.5 max-w-xs">
                      <h3 className="font-display text-2xl text-[#F2E8D7]">No saved coffees yet</h3>
                      <p className="text-xs text-[#C7B2A1] font-light leading-relaxed">
                        Save your favourite Karnataka roasts here to easily add them to your morning
                        order later.
                      </p>
                    </div>
                    <Link
                      href="/shop"
                      onClick={closeDrawer}
                      className="inline-flex items-center gap-2 bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-5 py-3 rounded-lg transition-colors"
                    >
                      <span>Explore Coffees</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  items.map((product) => (
                    <div key={product.id} className="py-4 first:pt-0 flex gap-4">
                      <Link
                        href={`/shop/${product.slug}`}
                        onClick={closeDrawer}
                        className="relative w-20 aspect-[3/4] rounded-lg bg-[#E5D7C5] overflow-hidden shrink-0 select-none"
                      >
                        <Image
                          src={product.image}
                          alt={product.alt}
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
                              href={`/shop/${product.slug}`}
                              onClick={closeDrawer}
                              className="font-display text-xl font-medium text-[#F2E8D7] hover:text-[#C28B5E] transition-colors leading-tight"
                            >
                              {product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem(product.id)}
                              aria-label={`Remove ${product.name} from wishlist`}
                              className="text-[#C7B2A1]/70 hover:text-[#9E463B] transition-colors p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#C7B2A1] mt-1">
                            {product.roastLevel} Roast · {product.weight}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3">
                          <span className="text-sm font-semibold text-[#F2E8D7]">
                            ₹{product.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              addItem(product, { quantity: 1 });
                              closeDrawer();
                            }}
                            className="inline-flex items-center gap-1.5 bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-[11px] font-semibold uppercase tracking-[0.08em] px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                          >
                            <ShoppingBag className="w-3 h-3" />
                            <span>Add to Cart</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="px-6 py-4 border-t border-[#4A3022]/70 bg-[#24160E]">
                  <Link
                    href="/wishlist"
                    onClick={closeDrawer}
                    className="w-full border border-[#4A3022] hover:border-[#C28B5E] text-[#F2E8D7] text-xs uppercase tracking-[0.14em] py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <span>View Full Wishlist</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
