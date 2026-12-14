import type { Metadata, Viewport } from "next";
import { cinzel, cormorant, playfair, alexBrush, dmSans } from "./fonts";
import "./globals.css";
import "@/styles/kavero-motion.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { WishlistDrawer } from "@/components/wishlist/WishlistDrawer";
import { KaveroIntro } from "@/components/kavero-motion/KaveroIntro";

export const metadata: Metadata = {
  metadataBase: new URL("https://kavero-orcin.vercel.app"),
  title: {
    default: "KAVERO Coffee — Authentic South Indian Filter Coffee",
    template: "%s | KAVERO Coffee",
  },
  description:
    "Authentic South Indian filter coffee, estate-grown in the misty hills of Karnataka. Single-estate sourced from Chikmagalur and Coorg, slow drum-roasted in small batches.",
  keywords: [
    "KAVERO Coffee",
    "South Indian Filter Coffee",
    "Karnataka Coffee",
    "Chikmagalur Coffee",
    "Coorg Coffee",
    "Estate-Grown Coffee",
    "Brass Filter Coffee",
    "Traditional Filter Coffee Decoction",
  ],
  authors: [{ name: "KAVERO Coffee" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://kavero-orcin.vercel.app/",
    siteName: "KAVERO Coffee",
    title: "KAVERO Coffee — From Our Estate. To Your Everyday.",
    description:
      "Authentic South Indian filter coffee rooted in Karnataka's coffee-growing heritage. Estate-grown, farmer-owned, slow drum-roasted.",
    images: [
      {
        url: "/images/hero-coffee-tumbler.jpg",
        width: 1024,
        height: 562,
        alt: "KAVERO Authentic South Indian Filter Coffee in Traditional Brass Tumbler",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#1E120B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${playfair.variable} ${alexBrush.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen bg-[#1E120B] text-[#F2E8D7] font-sans antialiased selection:bg-[#A96C40] selection:text-[#FAF4E8]">
        <CartProvider>
          <WishlistProvider>
            <KaveroIntro />
            <CartDrawer />
            <WishlistDrawer />
            {children}
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
