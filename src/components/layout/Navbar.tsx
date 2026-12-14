"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { KaveroLogo } from "@/components/ui/KaveroLogo";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { getAllProducts, Product } from "@/data/products";

/**
 * Premium 3-column mathematically centered KAVERO retail header.
 * - Balanced grid-cols-[1fr_auto_1fr] keeps the botanical KAVERO logo strictly centered.
 * - Full keyboard & hover accessible Shop Mega Menu with product thumbnails.
 * - Expandable search filtering by name, roast level, tasting notes, and coffee type.
 * - Functional Account, Wishlist (persisted), Cart, and touch-friendly Mobile Drawer.
 */
export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, toggleDrawer: toggleCart } = useCart();
  const { totalWishlisted, toggleDrawer: toggleWishlist } = useWishlist();

  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const megaContainerRef = useRef<HTMLDivElement>(null);
  const hoverCloseTimer = useRef<number | null>(null);

  const allProducts = getAllProducts();
  const giftPack = allProducts.find((p) => p.id === "kavero-gift-pack") || allProducts[0];

  // Live search by name, roast level, tasting notes, coffee type, description
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    setSearchResults(
      allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.roastLevel.toLowerCase().includes(q) ||
          p.coffeeTypeLabel.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tastingNotes.some((note) => note.toLowerCase().includes(q))
      )
    );
  }, [searchQuery, allProducts]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openMegaMenu = () => {
    if (hoverCloseTimer.current) {
      window.clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
    setMegaOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    hoverCloseTimer.current = window.setTimeout(() => {
      setMegaOpen(false);
    }, 160);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchOpen(false);
    setSearchQuery("");
  };

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || (href === "/shop" && pathname.startsWith("/shop"));

  const desktopLinkCls = (href: string) =>
    `kavero-link inline-flex items-center gap-1 text-[12px] font-medium tracking-[0.06em] uppercase transition-colors duration-200 whitespace-nowrap py-1 ${
      isActive(href) ? "text-[#C28B5E]" : "text-[#F2E8D7]/90 hover:text-[#C28B5E]"
    }`;

  return (
    <header
      ref={megaContainerRef}
      onMouseLeave={scheduleCloseMegaMenu}
      className="sticky top-0 z-40 w-full bg-[#1E120B]/95 backdrop-blur-md border-b border-[#4A3022]/65"
    >
      <div className="kavero-container h-16 sm:h-[74px] lg:h-20 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
        {/* LEFT COLUMN (1fr): Primary Navigation (Desktop) / Hamburger (Mobile & Tablet) */}
        <div className="flex items-center justify-start gap-4 xl:gap-6 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2 -ml-2 text-[#F2E8D7] hover:text-[#C28B5E] transition-colors rounded-md cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav aria-label="Primary Navigation Left" className="hidden lg:flex items-center gap-5 xl:gap-7">
            <Link href="/" className={desktopLinkCls("/")}>
              Home
            </Link>

            {/* Shop Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={openMegaMenu}
            >
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() => setMegaOpen((prev) => !prev)}
                className={`${desktopLinkCls("/shop")} cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C28B5E]`}
              >
                <span>Shop</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#C28B5E] transition-transform duration-200 ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            <Link href="/our-story" className={desktopLinkCls("/our-story")}>
              Our Story
            </Link>

            <Link href="/our-estates" className={desktopLinkCls("/our-estates")}>
              Our Estates
            </Link>
          </nav>
        </div>

        {/* CENTRE COLUMN (auto): Mathematically Centered KAVERO Botanical Logo */}
        <div className="flex items-center justify-center shrink-0">
          <KaveroLogo size="md" priority />
        </div>

        {/* RIGHT COLUMN (1fr): Discovery Links + Commerce Utilities */}
        <div className="flex items-center justify-end gap-0.5 sm:gap-3.5 xl:gap-5 min-w-0">
          <nav
            aria-label="Primary Navigation Right"
            className="hidden lg:flex items-center gap-5 xl:gap-6 mr-1"
          >
            <Link href="/brew-guide" className={desktopLinkCls("/brew-guide")}>
              Brew Guide
            </Link>
            <Link href="/coffee-finder" className={desktopLinkCls("/coffee-finder")}>
              Coffee Finder
            </Link>
          </nav>

          <span
            className="hidden lg:block w-px h-4 bg-[#4A3022]"
            aria-hidden="true"
          />

          {/* Search Toggle */}
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setMegaOpen(false);
            }}
            aria-label={searchOpen ? "Close product search" : "Open product search"}
            className="p-1.5 sm:p-2 text-[#F2E8D7]/90 hover:text-[#C28B5E] transition-colors rounded-md cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C28B5E]"
          >
            <Search className="w-[18px] h-[18px] stroke-[1.75]" />
          </button>

          {/* Account / Orders */}
          <Link
            href="/account"
            aria-label="Account and Order Tracking"
            className="hidden sm:inline-flex p-2 text-[#F2E8D7]/90 hover:text-[#C28B5E] transition-colors rounded-md focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C28B5E]"
          >
            <User className="w-[18px] h-[18px] stroke-[1.75]" />
          </Link>

          {/* Wishlist Drawer Trigger */}
          <button
            type="button"
            onClick={toggleWishlist}
            aria-label={`Open wishlist with ${totalWishlisted} saved items`}
            className="relative p-1.5 sm:p-2 text-[#F2E8D7]/90 hover:text-[#C28B5E] transition-colors rounded-md cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C28B5E]"
          >
            <Heart className="w-[18px] h-[18px] stroke-[1.75]" />
            {totalWishlisted > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#294736] text-[#FAF4E8] text-[9px] font-bold flex items-center justify-center ring-1 ring-[#1E120B]">
                {totalWishlisted}
              </span>
            )}
          </button>

          {/* Shopping Cart Drawer Trigger */}
          <button
            type="button"
            onClick={toggleCart}
            aria-label={`Open shopping cart with ${totalItems} items`}
            className="relative p-1.5 sm:p-2 text-[#F2E8D7]/90 hover:text-[#C28B5E] transition-colors rounded-md cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C28B5E]"
          >
            <ShoppingBag className="w-[18px] h-[18px] stroke-[1.75]" />
            <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#A96C40] text-[#FAF4E8] text-[9px] font-bold flex items-center justify-center ring-1 ring-[#1E120B]">
              {totalItems}
            </span>
          </button>
        </div>
      </div>

      {/* REFINED RETAIL SHOP MEGA MENU (Desktop) */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={openMegaMenu}
            onMouseLeave={scheduleCloseMegaMenu}
            className="hidden lg:block absolute inset-x-0 top-full bg-[#24160E] border-b border-[#4A3022] shadow-luxury z-50"
          >
            <div className="kavero-container py-8 grid grid-cols-12 gap-8">
              {/* Col 1: Shop By Category with Thumbnails */}
              <div className="col-span-5 space-y-4">
                <div className="flex items-center justify-between border-b border-[#4A3022]/60 pb-2.5">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#C28B5E] font-semibold">
                    Shop By Category
                  </span>
                  <Link
                    href="/shop"
                    onClick={() => setMegaOpen(false)}
                    className="text-[11px] text-[#C7B2A1] hover:text-[#F2E8D7] transition-colors"
                  >
                    All Coffees →
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {allProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={`/shop/${product.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-[#2A1A12] border border-transparent hover:border-[#4A3022] transition-colors group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="relative w-11 h-14 rounded-md bg-[#E5D7C5] overflow-hidden shrink-0">
                          <Image
                            src={product.image}
                            alt={product.alt}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display text-lg font-medium text-[#F2E8D7] group-hover:text-[#C28B5E] transition-colors truncate">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-[#C7B2A1] truncate">
                            {product.categoryLabel} · {product.roastLevel} Roast
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#C28B5E] shrink-0 pl-2">
                        ₹{product.price}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Col 2: Discover */}
              <div className="col-span-3 space-y-4 border-l border-[#4A3022]/50 pl-7">
                <span className="block text-[11px] uppercase tracking-[0.2em] text-[#C28B5E] font-semibold border-b border-[#4A3022]/60 pb-2.5">
                  Discover
                </span>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link
                      href="/shop?sort=best-selling"
                      onClick={() => setMegaOpen(false)}
                      className="text-[#F2E8D7]/90 hover:text-[#C28B5E] transition-colors flex items-center justify-between"
                    >
                      <span>Best Sellers</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/shop?sort=newest"
                      onClick={() => setMegaOpen(false)}
                      className="text-[#F2E8D7]/90 hover:text-[#C28B5E] transition-colors flex items-center justify-between"
                    >
                      <span>New Arrivals</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/coffee-finder"
                      onClick={() => setMegaOpen(false)}
                      className="text-[#C28B5E] hover:text-[#F2E8D7] transition-colors flex items-center justify-between font-medium"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Coffee Match Quiz</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/brew-guide"
                      onClick={() => setMegaOpen(false)}
                      className="text-[#F2E8D7]/90 hover:text-[#C28B5E] transition-colors flex items-center justify-between"
                    >
                      <span>Brew Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/shop?category=gift-packs"
                      onClick={() => setMegaOpen(false)}
                      className="text-[#F2E8D7]/90 hover:text-[#C28B5E] transition-colors flex items-center justify-between"
                    >
                      <span>Gift Packs</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 3: Featured Estate Gift Highlight */}
              <div className="col-span-4 border-l border-[#4A3022]/50 pl-7">
                <Link
                  href={`/shop/${giftPack.slug}`}
                  onClick={() => setMegaOpen(false)}
                  className="group block rounded-xl bg-[#2A1A12] border border-[#4A3022] hover:border-[#A96C40] overflow-hidden transition-colors"
                >
                  <div className="grid grid-cols-12 items-center">
                    <div className="col-span-5 relative aspect-[3/4] bg-[#E5D7C5]">
                      <Image
                        src={giftPack.image}
                        alt={giftPack.alt}
                        fill
                        sizes="180px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="col-span-7 p-5 space-y-2.5">
                      <span className="inline-block text-[10px] uppercase tracking-[0.18em] text-[#C28B5E] bg-[#294736]/40 border border-[#294736] px-2 py-0.5 rounded">
                        Estate Trio
                      </span>
                      <h3 className="font-display text-2xl text-[#F2E8D7] leading-tight">
                        {giftPack.name}
                      </h3>
                      <p className="text-xs text-[#C7B2A1] font-light leading-relaxed line-clamp-2">
                        All three signature Karnataka roasts boxed in forest green &amp; gold.
                      </p>
                      <div className="pt-1 flex items-center justify-between">
                        <span className="text-sm font-semibold text-[#F2E8D7]">
                          ₹{giftPack.price}
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.12em] text-[#C28B5E] group-hover:translate-x-0.5 transition-transform">
                          Shop →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EXPANDABLE LIVE PRODUCT SEARCH */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#4A3022]/60 bg-[#24160E]"
          >
            <div className="kavero-container py-4">
              <div className="max-w-2xl mx-auto">
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
                  <Search className="w-4 h-4 text-[#C28B5E] shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by coffee name, roast level, tasting notes, chicory or pure..."
                    className="w-full bg-transparent text-sm text-[#F2E8D7] placeholder:text-[#C7B2A1]/60 focus:outline-none py-1.5"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="text-xs text-[#C7B2A1] hover:text-[#F2E8D7] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="submit"
                    className="bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.1em] px-4 py-2 rounded-md shrink-0 cursor-pointer"
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                    className="p-1 text-[#C7B2A1] hover:text-[#F2E8D7] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </form>

                {searchQuery.trim() && (
                  <div className="mt-3 pt-3 border-t border-[#4A3022]/50">
                    {searchResults.length === 0 ? (
                      <p className="text-xs text-[#C7B2A1] py-2">
                        No coffees matched &ldquo;{searchQuery}&rdquo;. Try searching for{" "}
                        <button
                          type="button"
                          onClick={() => setSearchQuery("Bold")}
                          className="text-[#C28B5E] underline cursor-pointer"
                        >
                          Bold
                        </button>
                        ,{" "}
                        <button
                          type="button"
                          onClick={() => setSearchQuery("Pure")}
                          className="text-[#C28B5E] underline cursor-pointer"
                        >
                          Pure
                        </button>
                        , or{" "}
                        <button
                          type="button"
                          onClick={() => setSearchQuery("Cocoa")}
                          className="text-[#C28B5E] underline cursor-pointer"
                        >
                          Cocoa
                        </button>
                        .
                      </p>
                    ) : (
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {searchResults.map((product) => (
                          <Link
                            key={product.id}
                            href={`/shop/${product.slug}`}
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchQuery("");
                            }}
                            className="flex items-center justify-between p-2.5 rounded-lg bg-[#2A1A12] hover:bg-[#322016] border border-[#4A3022]/70 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <div className="relative w-10 h-12 rounded bg-[#E5D7C5] overflow-hidden shrink-0">
                                <Image
                                  src={product.image}
                                  alt={product.alt}
                                  fill
                                  sizes="40px"
                                  className="object-cover"
                                />
                              </div>
                              <div>
                                <div className="font-display text-lg text-[#F2E8D7] leading-tight">
                                  {product.name}
                                </div>
                                <div className="text-[11px] text-[#C7B2A1]">
                                  {product.roastLevel} Roast · {product.coffeeTypeLabel} · {product.weight}
                                </div>
                              </div>
                            </div>
                            <span className="text-sm font-semibold text-[#C28B5E]">
                              ₹{product.price}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE & TABLET DRAWER NAVIGATION */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#24160E] border-t border-[#4A3022]"
          >
            <div className="kavero-container py-6 space-y-6 max-h-[80vh] overflow-y-auto">
              {/* Shop & Categories */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#C28B5E] font-semibold">
                    Shop Coffees
                  </span>
                  <Link
                    href="/shop"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs text-[#F2E8D7] underline underline-offset-4"
                  >
                    View All
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { label: "Filter Coffee", href: "/shop?category=filter-coffee" },
                    { label: "Pure Coffee", href: "/shop?category=pure-coffee" },
                    { label: "Dark Roast", href: "/shop?category=dark-roast" },
                    { label: "Gift Packs", href: "/shop?category=gift-packs" },
                  ].map((cat) => (
                    <Link
                      key={cat.label}
                      href={cat.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3.5 py-2.5 rounded-lg bg-[#2A1A12] border border-[#4A3022] text-xs font-medium text-[#F2E8D7] hover:border-[#C28B5E] transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Main Routes */}
              <nav aria-label="Mobile Navigation" className="divide-y divide-[#4A3022]/50 border-y border-[#4A3022]/50">
                {[
                  { label: "Home", href: "/" },
                  { label: "Shop All Coffees", href: "/shop" },
                  { label: "Our Story", href: "/our-story" },
                  { label: "Our Estates", href: "/our-estates" },
                  { label: "Brew Guide", href: "/brew-guide" },
                  { label: "Coffee Finder", href: "/coffee-finder" },
                  { label: "Order Tracking & Account", href: "/account" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3.5 flex items-center justify-between font-display text-xl text-[#F2E8D7] hover:text-[#C28B5E] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#C28B5E]/70" />
                  </Link>
                ))}
              </nav>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    toggleWishlist();
                  }}
                  className="py-3 px-4 rounded-lg bg-[#2A1A12] border border-[#4A3022] text-xs font-medium text-[#F2E8D7] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Heart className="w-4 h-4 text-[#C28B5E]" />
                  <span>Wishlist ({totalWishlisted})</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    toggleCart();
                  }}
                  className="py-3 px-4 rounded-lg bg-[#A96C40] text-xs font-semibold text-[#FAF4E8] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Cart ({totalItems})</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
