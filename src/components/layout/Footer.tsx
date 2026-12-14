import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ShieldCheck } from "lucide-react";
import { KaveroLogo } from "@/components/ui/KaveroLogo";
import { BRAND } from "@/lib/brand";

/**
 * Deep Coffee Footer (#150C07) preserving KAVERO's botanical logo, complete navigation,
 * order tracking, estate contact info, policies, and Western Ghats mountain horizon.
 */
export function Footer() {
  return (
    <footer className="relative bg-[#150C07] border-t border-[#4A3022]/70 text-[#C7B2A1] pt-16 pb-0 overflow-hidden">
      <div className="kavero-container relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Col 1: Brand Identity */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <KaveroLogo size="md" />
            <p className="text-xs text-[#C7B2A1] font-light leading-relaxed max-w-xs">
              Authentic South Indian Filter Coffee rooted in Karnataka&apos;s coffee-growing
              heritage. From Our Estate. To Your Everyday.
            </p>
            <div className="inline-flex items-center gap-2 text-[11px] text-[#C28B5E] font-medium">
              <ShieldCheck className="w-4 h-4 text-[#3E6B51] shrink-0" />
              <span>Chikmagalur &amp; Coorg Single-Estate</span>
            </div>
          </div>

          {/* Col 2: Shop Coffees */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2E8D7]">
              Shop Coffees
            </h3>
            <ul className="space-y-2 text-xs font-light">
              {BRAND.footerLinks.shop.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-[#C28B5E] transition-colors block py-0.5">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/wishlist" className="hover:text-[#C28B5E] transition-colors block py-0.5">
                  Saved Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Heritage & Craft */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2E8D7]">
              Heritage &amp; Craft
            </h3>
            <ul className="space-y-2 text-xs font-light">
              {BRAND.footerLinks.learn.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-[#C28B5E] transition-colors block py-0.5">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Customer Support */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2E8D7]">
              Customer Support
            </h3>
            <ul className="space-y-2 text-xs font-light">
              {BRAND.footerLinks.support.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-[#C28B5E] transition-colors block py-0.5">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Estate Office & Social */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2E8D7]">
              Estate Office
            </h3>
            <div className="space-y-2.5 text-xs font-light">
              <a
                href={`tel:${BRAND.contact.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 hover:text-[#C28B5E] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C28B5E] shrink-0" />
                <span>{BRAND.contact.phone}</span>
              </a>
              <a
                href={`mailto:${BRAND.contact.email}`}
                className="flex items-center gap-2 hover:text-[#C28B5E] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#C28B5E] shrink-0" />
                <span>{BRAND.contact.email}</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C28B5E] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{BRAND.contact.address}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.14em] text-[#C7B2A1]">
              <a href={BRAND.social.instagram} target="_blank" rel="noreferrer" className="hover:text-[#C28B5E]">
                Instagram
              </a>
              <a href={BRAND.social.facebook} target="_blank" rel="noreferrer" className="hover:text-[#C28B5E]">
                Facebook
              </a>
              <a href={BRAND.social.youtube} target="_blank" rel="noreferrer" className="hover:text-[#C28B5E]">
                YouTube
              </a>
              <a href={BRAND.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#C28B5E]">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 pb-4 border-t border-[#4A3022]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#C7B2A1]/75">
          <p>© {new Date().getFullYear()} KAVERO Coffee. All rights reserved. Authentic Karnataka Heritage.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-[#F2E8D7] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#F2E8D7] transition-colors">
              Terms
            </Link>
            <Link href="/shipping" className="hover:text-[#F2E8D7] transition-colors">
              Shipping Policy
            </Link>
            <Link href="/order/track" className="hover:text-[#F2E8D7] transition-colors">
              Track Order
            </Link>
            <Link href="/admin" className="hover:text-[#C28B5E] transition-colors font-mono">
              Owner Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Western Ghats Horizon Silhouette */}
      <div className="relative w-full h-14 sm:h-16 mt-3 overflow-hidden pointer-events-none opacity-35 select-none">
        <Image
          src="/images/footer-mountains-pristine.png"
          alt=""
          fill
          draggable={false}
          className="object-cover object-bottom kavero-nondraggable-image"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-[#150C07]" />
      </div>
    </footer>
  );
}
