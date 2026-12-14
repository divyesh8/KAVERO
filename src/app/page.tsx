import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { PopularPicks } from "@/components/home/PopularPicks";
import { BrandTrustStrip } from "@/components/home/BrandTrustStrip";
import { AboutKavero } from "@/components/home/AboutKavero";
import { CoffeeExperienceBanner } from "@/components/home/CoffeeExperienceBanner";
import { KarnatakaOrigin } from "@/components/home/KarnatakaOrigin";
import { CustomerStories } from "@/components/home/CustomerStories";
import { Newsletter } from "@/components/home/Newsletter";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      {/* Slim Forest Green Announcement Strip */}
      <AnnouncementBar />

      {/* Centered-Logo Retail Mega-Menu Header */}
      <Navbar />

      <main className="flex-1 kavero-page-enter">
        {/* Aligned Two-Column Dark Espresso Hero */}
        <Hero />

        {/* Immediate Shopping Discovery: Find Your Perfect Cup. */}
        <PopularPicks />

        {/* Estate Heritage Pillars */}
        <BrandTrustStrip />

        {/* Warm Cream Contrast Editorial Story: More Than Just Coffee. */}
        <AboutKavero />

        {/* Customer Features Spotlight: Coffee Match Quiz & Brew Guide */}
        <CoffeeExperienceBanner />

        {/* Atmospheric Origin Film & Portaled Gallery: The Karnataka Advantage */}
        <KarnatakaOrigin />

        {/* Customer Testimonials */}
        <CustomerStories />

        {/* Estate Chronicles Newsletter */}
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}
