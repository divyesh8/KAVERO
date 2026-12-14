"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Check, Heart, ArrowRight } from "lucide-react";
import { Product, getDiscountPercent } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  priority?: boolean;
}

/**
 * Rich Chocolate (#2A1A12) elevated specialty coffee card with warm neutral studio photo frame,
 * roast intensity scale, wishlist toggle, tasting notes, price/discount, and quick add-to-cart.
 */
export function ProductCard({ product, onAddToCart, priority = false }: ProductCardProps) {
  const { addItem } = useCart();
  const { isWishlisted, toggleItem } = useWishlist();
  const [added, setAdded] = useState(false);

  const saved = isWishlisted(product.id);
  const discount = getDiscountPercent(product);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, {
      quantity: 1,
      grind: product.supportedGrinds[0] || "fine-filter",
    });
    if (onAddToCart) {
      onAddToCart(product);
    }
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product.id);
  };

  return (
    <article className="group h-full flex flex-col rounded-xl bg-[#2A1A12] border border-[#4A3022]/80 hover:border-[#A96C40] transition-all duration-300 ease-editorial overflow-hidden shadow-subtle hover:shadow-warm">
      {/* Studio Product Photography Frame */}
      <div className="relative w-full aspect-[4/5] bg-[#E5D7C5] overflow-hidden select-none">
        <Link
          href={`/shop/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="block w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C28B5E]"
        >
          <Image
            src={product.image}
            alt={product.alt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            className="object-cover object-center transition-transform duration-500 ease-editorial group-hover:scale-[1.04] kavero-nondraggable-image"
          />
        </Link>

        {/* Top-Left Category & Genuine Discount Badge */}
        <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5 pointer-events-none">
          <span className="px-2.5 py-1 rounded-md bg-[#1E120B]/88 text-[#F2E8D7] text-[10px] font-medium uppercase tracking-[0.12em] border border-[#4A3022]/80">
            {product.roastLevel}
          </span>
          {discount && (
            <span className="px-2 py-1 rounded-md bg-[#294736] text-[#FAF4E8] text-[10px] font-semibold uppercase tracking-[0.08em]">
              Save {discount}%
            </span>
          )}
        </div>

        {/* Top-Right Functional Wishlist Toggle */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer border ${
            saved
              ? "bg-[#A96C40] border-[#C28B5E] text-[#FAF4E8]"
              : "bg-[#1E120B]/80 border-[#4A3022] text-[#F2E8D7] hover:bg-[#1E120B] hover:border-[#C28B5E]"
          }`}
        >
          <Heart className={`w-4 h-4 stroke-[1.8] ${saved ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Product Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Roast Scale & Category Label */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#C28B5E] font-medium">
            {product.categoryLabel}
          </span>
          <div
            className="flex items-center gap-1"
            aria-label={`Roast intensity ${product.intensity} out of 5`}
            title={`Roast intensity ${product.intensity}/5`}
          >
            {[1, 2, 3, 4, 5].map((dot) => (
              <span
                key={dot}
                className={`w-1.5 h-1.5 rounded-full ${
                  dot <= product.intensity ? "bg-[#C28B5E]" : "bg-[#4A3022]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Title */}
        <Link href={`/shop/${product.slug}`} className="focus:outline-none">
          <h3 className="font-display text-[22px] sm:text-2xl font-medium text-[#F2E8D7] leading-tight group-hover:text-[#C28B5E] transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Short Flavour Description */}
        <p className="mt-1.5 text-xs text-[#C7B2A1] font-light leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* Tasting Notes Chips */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.tastingNotes.slice(0, 2).map((note) => (
            <span
              key={note}
              className="text-[10.5px] text-[#E6D9C3] bg-[#1E120B]/75 border border-[#4A3022]/75 px-2 py-0.5 rounded"
            >
              {note}
            </span>
          ))}
        </div>

        {/* Price & Actions Footer */}
        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between gap-2 pb-3.5 border-b border-[#4A3022]/55">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-semibold text-[#F2E8D7]">₹{product.price}</span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-xs text-[#C7B2A1]/60 line-through">
                  ₹{product.compareAtPrice}
                </span>
              )}
            </div>
            <span className="text-[11px] text-[#C7B2A1]">{product.weight}</span>
          </div>

          <div className="pt-3.5 flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleQuickAdd}
              aria-label={`Quick add ${product.name} to cart`}
              className={`flex-1 h-10 px-3 rounded-lg text-xs font-semibold uppercase tracking-[0.1em] transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                added
                  ? "bg-[#294736] text-[#FAF4E8] border border-[#3E6B51]"
                  : "bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8]"
              }`}
            >
              {added ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.2]" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5 stroke-[1.8]" />
                  <span>Quick Add</span>
                </>
              )}
            </button>

            <Link
              href={`/shop/${product.slug}`}
              aria-label={`View details for ${product.name}`}
              className="h-10 px-3 rounded-lg border border-[#4A3022] hover:border-[#C28B5E] text-[#F2E8D7] hover:text-[#C28B5E] text-xs font-medium inline-flex items-center justify-center gap-1 transition-colors shrink-0"
            >
              <span>View</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
