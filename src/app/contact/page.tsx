"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BRAND } from "@/lib/brand";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Order Inquiry",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [responseMsg, setResponseMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setResponseMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        setResponseMsg(data.message || "Thank you! Our Karnataka estate team will respond shortly.");
        setFormData({ name: "", email: "", phone: "", subject: "Order Inquiry", message: "" });
      } else {
        setStatus("error");
        setResponseMsg(data.message || "Could not send message.");
      }
    } catch {
      setStatus("error");
      setResponseMsg("Network error. Please try again.");
    }
  };

  const inputCls =
    "w-full h-11 rounded-lg bg-[#1E120B] border border-[#4A3022] px-3.5 text-sm text-[#F2E8D7] placeholder:text-[#C7B2A1]/45 focus:outline-none focus:border-[#C28B5E]";

  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 kavero-page-enter kavero-container py-12 sm:py-16">
        <div className="max-w-2xl mx-auto text-center space-y-2.5 mb-14">
          <span className="font-script text-[#C28B5E] text-3xl block leading-none select-none">
            Get In Touch
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7]">
            Contact KAVERO Estate Office
          </h1>
          <p className="text-sm text-[#C7B2A1] font-light">
            Questions about our roasts, brewing ratios, bulk gifting, or your order? Our team in
            Karnataka is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-7 space-y-5">
              <h2 className="font-display text-2xl text-[#F2E8D7] pb-3 border-b border-[#4A3022]">
                Estate Concierge
              </h2>
              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C28B5E] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[#C7B2A1] block">Telephone</span>
                    <a href={`tel:${BRAND.contact.phone}`} className="text-sm text-[#F2E8D7] hover:text-[#C28B5E]">
                      {BRAND.contact.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#C28B5E] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[#C7B2A1] block">Email</span>
                    <a href={`mailto:${BRAND.contact.email}`} className="text-sm text-[#F2E8D7] hover:text-[#C28B5E]">
                      {BRAND.contact.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C28B5E] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[#C7B2A1] block">Roastery Office</span>
                    <p className="text-[#F2E8D7] font-light leading-relaxed mt-0.5">
                      {BRAND.contact.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C28B5E] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[#C7B2A1] block">Hours</span>
                    <p className="text-[#F2E8D7] font-light mt-0.5">{BRAND.contact.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#2A1A12] border border-[#4A3022] p-6 text-xs text-[#C7B2A1] space-y-2">
              <p className="font-display text-xl text-[#F2E8D7]">Need Quick Answers?</p>
              <p className="font-light leading-relaxed">
                Visit our FAQ for brewing guidance, freshness details, and shipping timelines.
              </p>
              <Link href="/faq" className="inline-block text-[#C28B5E] hover:underline pt-1">
                Read KAVERO FAQs →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-8">
            <h2 className="font-display text-2xl text-[#F2E8D7] pb-3 mb-6 border-b border-[#4A3022]">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#E6D9C3] mb-1.5">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Anita Menon"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#E6D9C3] mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="anita@example.com"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#E6D9C3] mb-1.5">Phone (Optional)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#E6D9C3] mb-1.5">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={`${inputCls} cursor-pointer`}
                  >
                    <option value="Order Inquiry">Order &amp; Delivery Status</option>
                    <option value="Brewing Question">Brewing Guidance</option>
                    <option value="Corporate Gifting">Corporate Gifting &amp; Bulk</option>
                    <option value="Estate Feedback">General Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#E6D9C3] mb-1.5">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we assist you?"
                  className="w-full rounded-lg bg-[#1E120B] border border-[#4A3022] p-3.5 text-sm text-[#F2E8D7] placeholder:text-[#C7B2A1]/45 focus:outline-none focus:border-[#C28B5E]"
                />
              </div>

              {responseMsg && (
                <div
                  className={`p-3 rounded-lg text-xs flex items-center gap-2 border ${
                    status === "success"
                      ? "bg-[#294736]/25 border-[#3E6B51] text-[#78B38F]"
                      : "bg-[#9E463B]/20 border-[#9E463B] text-[#F2E8D7]"
                  }`}
                >
                  {status === "success" ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                  <span>{responseMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="h-11 px-6 rounded-lg bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center gap-2 shadow-copper cursor-pointer disabled:opacity-60"
              >
                {status === "loading" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
