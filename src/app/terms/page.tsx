import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms governing purchases and use of KAVERO Coffee.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1 kavero-page-enter max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 w-full">
        <div className="text-center space-y-2 mb-12">
          <span className="font-script text-[#C28B5E] text-3xl block leading-none select-none">
            Commercial Terms
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7]">
            Terms &amp; Conditions
          </h1>
        </div>
        <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-10 space-y-6 text-sm text-[#C7B2A1] font-light leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#F2E8D7]">1. Agreement</h2>
            <p>
              By ordering from KAVERO Coffee, you agree to these terms governing direct-to-consumer
              coffee orders dispatched from Karnataka, India.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#F2E8D7]">2. Pricing &amp; Availability</h2>
            <p>
              All prices are listed in Indian Rupees (INR) inclusive of applicable GST and validated
              server-side at checkout.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#F2E8D7]">3. Intellectual Property</h2>
            <p>
              All brand logos, photography, films, packaging designs, and editorial copy belong
              exclusively to KAVERO Coffee.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#F2E8D7]">4. Governing Law</h2>
            <p>
              Governed by the laws of India, under the jurisdiction of courts in Karnataka, India.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
