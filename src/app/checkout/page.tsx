"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  Loader2,
  AlertCircle,
  Banknote,
} from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, shippingFee, total, clearCart } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    notes: "",
  });

  const [paymentMethod, setPaymentMethod] = useState<"cod" | "demo">("cod");
  const [pinLookupStatus, setPinLookupStatus] = useState<"idle" | "loading" | "valid" | "invalid">("idle");
  const [pinMessage, setPinMessage] = useState("");
  const [deliveryDays, setDeliveryDays] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handlePincodeChange = async (pincode: string) => {
    const cleaned = pincode.replace(/\D/g, "").slice(0, 6);
    setFormData((prev) => ({ ...prev, pincode: cleaned }));

    if (cleaned.length === 6) {
      setPinLookupStatus("loading");
      try {
        const res = await fetch(`/api/checkout/pincode?pincode=${cleaned}`);
        const data = await res.json();
        if (res.ok && data.valid) {
          setPinLookupStatus("valid");
          setFormData((prev) => ({
            ...prev,
            city: data.city || prev.city,
            state: data.state || prev.state,
          }));
          setDeliveryDays(data.estimatedDays || "3–5 business days");
          setPinMessage(`Serviceable: ${data.city}, ${data.state} (${data.estimatedDays})`);
        } else {
          setPinLookupStatus("invalid");
          setPinMessage(data.message || "Invalid PIN code.");
        }
      } catch {
        setPinLookupStatus("invalid");
        setPinMessage("Could not verify PIN code.");
      }
    } else {
      setPinLookupStatus("idle");
      setPinMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (items.length === 0) {
      setErrorMessage("Your cart is empty.");
      return;
    }

    if (!formData.fullName.trim() || !formData.email.trim() || formData.phone.length < 10) {
      setErrorMessage("Please complete your contact details with a 10-digit mobile number.");
      return;
    }

    if (!formData.addressLine1.trim() || formData.pincode.length !== 6) {
      setErrorMessage("Please provide a shipping address and valid 6-digit Indian PIN code.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: formData,
          items: items.map((itm) => ({
            productId: itm.productId,
            variantId: itm.variantId,
            grind: itm.grind,
            quantity: itm.quantity,
          })),
          paymentMethod,
          notes: formData.notes,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        clearCart();
        router.push(`/order/${data.orderId}`);
      } else {
        setErrorMessage(data.message || "Failed to place order. Please try again.");
      }
    } catch {
      setErrorMessage("Network error placing order. Please check your connection.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full h-11 rounded-lg bg-[#1E120B] border border-[#4A3022] px-3.5 text-sm text-[#F2E8D7] placeholder:text-[#C7B2A1]/45 focus:outline-none focus:border-[#C28B5E]";
  const labelCls = "block text-xs font-medium text-[#E6D9C3] mb-1.5";

  if (items.length === 0 && !submitting) {
    return (
      <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
        <AnnouncementBar />
        <Navbar />
        <main className="flex-1 max-w-md mx-auto py-24 px-5 text-center space-y-4">
          <h1 className="font-display text-4xl text-[#F2E8D7]">Your Cart is Empty</h1>
          <p className="text-sm text-[#C7B2A1] font-light">
            Add your favourite Karnataka coffee before checking out.
          </p>
          <Link
            href="/shop"
            className="inline-block bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-lg"
          >
            Shop Coffee
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 kavero-page-enter kavero-container py-12 sm:py-16">
        <div className="max-w-2xl mx-auto text-center mb-10 space-y-2">
          <span className="font-script text-[#C28B5E] text-3xl block leading-none select-none">
            Direct Origin Dispatch
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl text-[#F2E8D7]">
            Secure Checkout
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Forms */}
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Contact */}
            <section className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-7 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl text-[#F2E8D7] pb-3 border-b border-[#4A3022]">
                1. Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={labelCls}>Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Ramesh Kumar"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ramesh@example.com"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Mobile Number (+91) *</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") })
                    }
                    placeholder="9876543210"
                    className={inputCls}
                  />
                </div>
              </div>
            </section>

            {/* 2. Shipping */}
            <section className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-7 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl text-[#F2E8D7] pb-3 border-b border-[#4A3022]">
                2. Shipping Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-medium text-[#E6D9C3]">
                      Indian Postal PIN Code (6 Digits) *
                    </label>
                    {pinLookupStatus === "loading" && (
                      <span className="text-xs text-[#C28B5E] inline-flex items-center gap-1">
                        <Loader2 className="w-3 h-3 animate-spin" /> Checking PIN…
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={formData.pincode}
                    onChange={(e) => handlePincodeChange(e.target.value)}
                    placeholder="560001"
                    className={inputCls}
                  />
                  {pinMessage && (
                    <p
                      className={`text-xs mt-1.5 flex items-center gap-1.5 ${
                        pinLookupStatus === "valid" ? "text-[#78B38F]" : "text-[#D97A6C]"
                      }`}
                    >
                      {pinLookupStatus === "valid" ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <AlertCircle className="w-3.5 h-3.5" />
                      )}
                      <span>{pinMessage}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className={labelCls}>Flat / House No. / Street *</label>
                  <input
                    type="text"
                    required
                    value={formData.addressLine1}
                    onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                    placeholder="#42, Coffee Board Enclave, 2nd Main"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>Landmark (Optional)</label>
                  <input
                    type="text"
                    value={formData.landmark}
                    onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                    placeholder="Near Trinity Circle"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>City *</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Bengaluru"
                    className={inputCls}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelCls}>State *</label>
                  <input
                    type="text"
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    placeholder="Karnataka"
                    className={inputCls}
                  />
                </div>
              </div>
            </section>

            {/* 3. Payment Method */}
            <section className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-7 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl text-[#F2E8D7] pb-3 border-b border-[#4A3022]">
                3. Payment Method
              </h2>
              <p className="text-xs text-[#C7B2A1] font-light leading-relaxed p-3.5 rounded-xl bg-[#2A1A12] border border-[#4A3022]">
                Online card/UPI gateway credentials are not connected in this environment. You may
                place a real Cash on Delivery order or test the order pipeline with Sandbox Demo
                Confirmation (no payment is charged).
              </p>

              <div className="space-y-3">
                <label
                  className={`flex items-start justify-between p-4 rounded-xl border cursor-pointer transition-colors ${
                    paymentMethod === "cod"
                      ? "bg-[#A96C40]/18 border-[#C28B5E]"
                      : "bg-[#1E120B] border-[#4A3022] hover:border-[#C28B5E]/60"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="mt-1 accent-[#A96C40]"
                    />
                    <div>
                      <span className="text-sm font-semibold text-[#F2E8D7] block">
                        Cash on Delivery (Pay upon arrival)
                      </span>
                      <span className="text-xs text-[#C7B2A1] font-light">
                        Pay cash or UPI directly to the courier on delivery.
                      </span>
                    </div>
                  </div>
                  <Banknote className="w-5 h-5 text-[#C28B5E] shrink-0" />
                </label>

                <label
                  className={`flex items-start justify-between p-4 rounded-xl border cursor-pointer transition-colors ${
                    paymentMethod === "demo"
                      ? "bg-[#A96C40]/18 border-[#C28B5E]"
                      : "bg-[#1E120B] border-[#4A3022] hover:border-[#C28B5E]/60"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === "demo"}
                      onChange={() => setPaymentMethod("demo")}
                      className="mt-1 accent-[#A96C40]"
                    />
                    <div>
                      <span className="text-sm font-semibold text-[#F2E8D7] block">
                        Store Sandbox / Demo Order (No Charge)
                      </span>
                      <span className="text-xs text-[#C7B2A1] font-light">
                        Creates a verified demo order record and tracking number for testing.
                      </span>
                    </div>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-[#3E6B51] shrink-0" />
                </label>
              </div>

              <div>
                <label className={labelCls}>Delivery Instructions / Gift Note (Optional)</label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Optional delivery or gift instructions"
                  className="w-full rounded-lg bg-[#1E120B] border border-[#4A3022] p-3.5 text-sm text-[#F2E8D7] placeholder:text-[#C7B2A1]/45 focus:outline-none focus:border-[#C28B5E]"
                />
              </div>
            </section>
          </div>

          {/* Right Order Summary */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-7 space-y-5 shadow-luxury lg:sticky lg:top-24">
              <h2 className="font-display text-3xl text-[#F2E8D7] pb-3 border-b border-[#4A3022]">
                Order Summary
              </h2>

              <div className="max-h-64 overflow-y-auto divide-y divide-[#4A3022]/50 pr-1">
                {items.map((item) => (
                  <div key={item.id} className="py-3 first:pt-0 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 aspect-[3/4] rounded bg-[#E5D7C5] overflow-hidden shrink-0">
                        <Image src={item.image} alt={item.alt} fill sizes="48px" className="object-cover" />
                      </div>
                      <div>
                        <p className="font-display text-lg text-[#F2E8D7] leading-tight">{item.name}</p>
                        <p className="text-[11px] text-[#C7B2A1]">
                          {item.weight} · Qty {item.quantity} · {item.grindLabel}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#F2E8D7]">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#4A3022] space-y-2 text-xs">
                <div className="flex justify-between text-[#C7B2A1]">
                  <span>Subtotal</span>
                  <span className="text-[#F2E8D7]">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-[#C7B2A1]">
                  <span>Pan-India Shipping</span>
                  <span className={shippingFee === 0 ? "text-[#78B38F] font-semibold" : "text-[#F2E8D7]"}>
                    {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                  </span>
                </div>
                {deliveryDays && (
                  <div className="flex justify-between text-[#C28B5E]">
                    <span>Estimated Transit</span>
                    <span>{deliveryDays}</span>
                  </div>
                )}
                <div className="pt-3 border-t border-[#4A3022] flex justify-between items-baseline">
                  <span className="font-display text-2xl text-[#F2E8D7]">Total</span>
                  <span className="text-xl font-semibold text-[#C28B5E]">₹{total}</span>
                </div>
              </div>

              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-[#9E463B]/15 border border-[#9E463B]/50 text-xs text-[#F2E8D7] flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-[#D97A6C] shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-12 rounded-xl bg-[#A96C40] hover:bg-[#BA7D50] disabled:opacity-60 text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] flex items-center justify-center gap-2 shadow-copper cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Placing Order…</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Place Order · ₹{total}</span>
                  </>
                )}
              </button>
            </div>
          </aside>
        </form>
      </main>

      <Footer />
    </div>
  );
}
