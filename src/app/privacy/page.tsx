import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy and customer data protection policy for KAVERO Coffee.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1 kavero-page-enter max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 w-full">
        <div className="text-center space-y-2 mb-12">
          <span className="font-script text-[#C28B5E] text-3xl block leading-none select-none">
            Transparency &amp; Integrity
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7]">
            Privacy Policy
          </h1>
        </div>
        <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-10 space-y-6 text-sm text-[#C7B2A1] font-light leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#F2E8D7]">1. Information We Collect</h2>
            <p>
              When you place an order or subscribe to Estate Chronicles, we collect only essential
              fulfillment details: name, email, telephone number, and shipping address. We never
              store card credentials on our servers.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#F2E8D7]">2. Purpose of Data Processing</h2>
            <p>
              Your details are used solely to roast, pack, and dispatch your order, send status
              updates, and support customer care inquiries.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#F2E8D7]">3. Third-Party Disclosures</h2>
            <p>
              KAVERO Coffee does not sell or rent personal data. Delivery details are shared solely
              with licensed courier partners to transport your parcel.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#F2E8D7]">4. Security Safeguards</h2>
            <p>
              All checkout endpoints use encrypted transport and server-side validation to safeguard
              customer order records.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
