import Link from "next/link";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Shipping & Delivery Policy",
  description: "KAVERO Coffee shipping rates, free shipping above ₹499, and pan-India delivery estimates.",
};

export default function ShippingPolicyPage() {
  const zones = [
    { area: "Karnataka (Bengaluru, Mysuru, Mangaluru, Hubballi)", eta: "1 – 2 Business Days" },
    { area: "Metro Hubs (Mumbai, Chennai, Hyderabad, Delhi NCR, Pune)", eta: "2 – 4 Business Days" },
    { area: "Rest of India (Tier-2 & Tier-3 Towns)", eta: "3 – 5 Business Days" },
    { area: "Remote Postal Zones", eta: "5 – 7 Business Days" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1 kavero-page-enter max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 w-full">
        <div className="text-center space-y-2 mb-12">
          <span className="font-script text-[#C28B5E] text-3xl block leading-none select-none">
            Pan-India Logistics
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7]">
            Shipping &amp; Delivery Policy
          </h1>
        </div>
        <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-10 space-y-8 text-sm text-[#C7B2A1] font-light leading-relaxed">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022] text-center">
              <p className="font-display text-2xl text-[#F2E8D7]">Free Over ₹499</p>
              <p className="text-xs mt-1">Standard orders below ₹499 ship at ₹60.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022] text-center">
              <p className="font-display text-2xl text-[#F2E8D7]">24-Hr Dispatch</p>
              <p className="text-xs mt-1">Freshly roasted and sealed at source.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#2A1A12] border border-[#4A3022] text-center">
              <p className="font-display text-2xl text-[#F2E8D7]">Aroma Valve</p>
              <p className="text-xs mt-1">Multi-barrier foil locks in freshness.</p>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="font-display text-2xl text-[#F2E8D7]">Transit Estimates</h2>
            <div className="space-y-2 text-xs">
              {zones.map((z) => (
                <div
                  key={z.area}
                  className="p-3.5 rounded-lg bg-[#1E120B] border border-[#4A3022] flex flex-col sm:flex-row sm:justify-between gap-1"
                >
                  <span className="text-[#F2E8D7]">{z.area}</span>
                  <span className="font-mono text-[#C28B5E] font-semibold">{z.eta}</span>
                </div>
              ))}
            </div>
          </section>

          <p>
            Check live progress anytime on our{" "}
            <Link href="/order/track" className="text-[#C28B5E] underline">
              Order Tracking Page
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
