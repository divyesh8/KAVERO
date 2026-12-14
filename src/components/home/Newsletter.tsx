"use client";

import { useState, FormEvent } from "react";
import { Mail, CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/kavero-motion/ScrollReveal";

/**
 * Estate Chronicles Newsletter — Preserves full /api/newsletter integration.
 */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "homepage-strip" }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        setMessage(data.message || "Thank you for joining KAVERO Estate Chronicles.");
        setEmail("");
        window.setTimeout(() => {
          setStatus("idle");
          setMessage("");
        }, 5000);
      } else {
        setStatus("error");
        setMessage(data.message || "Failed to subscribe. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="w-full bg-[#1E120B] border-t border-[#4A3022]/55 py-14 sm:py-16"
    >
      <div className="kavero-container">
        <ScrollReveal>
          <div className="rounded-2xl bg-[#2A1A12] border border-[#4A3022] p-6 sm:p-10 shadow-warm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#A96C40]/15 border border-[#A96C40]/50 flex items-center justify-center text-[#C28B5E] shrink-0">
                  <Mail className="w-5 h-5 stroke-[1.6]" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#C28B5E] font-semibold block">
                    Estate Chronicles
                  </span>
                  <h2
                    id="newsletter-heading"
                    className="font-display text-3xl text-[#F2E8D7] font-medium leading-tight"
                  >
                    Stay in the Loop
                  </h2>
                </div>
              </div>

              <div className="lg:col-span-3 lg:border-l lg:border-[#4A3022] lg:pl-6">
                <p className="text-xs sm:text-sm text-[#C7B2A1] font-light leading-relaxed">
                  Receive harvest notes, small-batch roast drops, and filter brewing guides straight
                  from our Karnataka estates.
                </p>
              </div>

              <div className="lg:col-span-4">
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for KAVERO Estate Chronicles"
                    disabled={status === "loading"}
                    className="flex-1 h-11 bg-[#1E120B] border border-[#4A3022] rounded-lg px-4 text-xs sm:text-sm text-[#F2E8D7] placeholder:text-[#C7B2A1]/50 focus:outline-none focus:border-[#C28B5E]"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="h-11 bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-5 rounded-lg transition-colors inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-50 cursor-pointer"
                  >
                    {status === "loading" ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <span>Subscribe</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>

                {status === "success" && (
                  <p className="flex items-center gap-2 mt-2.5 text-xs text-[#78B38F]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{message}</span>
                  </p>
                )}
                {status === "error" && <p className="mt-2.5 text-xs text-[#D97A6C]">{message}</p>}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
