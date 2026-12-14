import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MapPin, ArrowRight } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getOrderById } from "@/lib/commerce/store";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function OrderStatusPage({ params }: Props) {
  const { id } = await params;
  const order = getOrderById(id);

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
        <AnnouncementBar />
        <Navbar />
        <main className="flex-1 max-w-md mx-auto py-24 px-5 text-center space-y-4">
          <h1 className="font-display text-4xl text-[#F2E8D7]">Order Not Found</h1>
          <p className="text-sm text-[#C7B2A1] font-light">
            We could not locate this order ID in our dispatch records.
          </p>
          <Link
            href="/shop"
            className="inline-block bg-[#A96C40] hover:bg-[#BA7D50] text-[#FAF4E8] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-lg"
          >
            Return to Shop
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const steps = [
    { label: "Order Placed", done: true, desc: "Received at roastery" },
    { label: "Small-Batch Roasting", done: order.fulfillmentStatus !== "placed", desc: "Slow drum roast" },
    {
      label: "Dispatched",
      done: order.fulfillmentStatus === "dispatched" || order.fulfillmentStatus === "delivered",
      desc: "Aroma-sealed courier",
    },
    { label: "Delivered", done: order.fulfillmentStatus === "delivered", desc: "Ready to brew" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#1E120B] text-[#F2E8D7]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 kavero-page-enter max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 w-full">
        <div className="text-center space-y-3 mb-12">
          <div className="w-14 h-14 rounded-full bg-[#294736]/30 border border-[#3E6B51] flex items-center justify-center text-[#78B38F] mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#C28B5E] font-semibold block">
            Order Confirmed
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#F2E8D7]">
            Queued for Small-Batch Roasting
          </h1>
          <p className="text-xs sm:text-sm text-[#C7B2A1] font-light">
            Reference: <strong className="text-[#F2E8D7] font-mono">{order.orderNumber}</strong> ·
            Confirmation sent to <span className="text-[#C28B5E]">{order.customer.email}</span>
          </p>
        </div>

        {/* Timeline */}
        <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 sm:p-8 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-[#4A3022]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#C28B5E] block">
                Estimated Delivery
              </span>
              <span className="font-display text-2xl text-[#F2E8D7]">{order.estimatedDelivery}</span>
            </div>
            <div className="sm:text-right">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#C7B2A1] block">
                Tracking Reference
              </span>
              <span className="font-mono text-xs text-[#F2E8D7]">{order.trackingNumber}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
            {steps.map((st, i) => (
              <div key={st.label} className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center border text-xs font-semibold shrink-0 ${
                    st.done
                      ? "bg-[#294736] border-[#3E6B51] text-[#FAF4E8]"
                      : "bg-[#1E120B] border-[#4A3022] text-[#C7B2A1]/50"
                  }`}
                >
                  {st.done ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                </div>
                <div>
                  <p className={`text-xs font-semibold ${st.done ? "text-[#F2E8D7]" : "text-[#C7B2A1]/60"}`}>
                    {st.label}
                  </p>
                  <p className="text-[11px] text-[#C7B2A1]/75 font-light">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 space-y-4">
            <h2 className="font-display text-2xl text-[#F2E8D7] pb-2 border-b border-[#4A3022]">
              Items in Dispatch
            </h2>
            <div className="divide-y divide-[#4A3022]/50">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-3 first:pt-0 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="relative w-12 aspect-[3/4] rounded bg-[#E5D7C5] overflow-hidden shrink-0">
                      <Image src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
                    </div>
                    <div>
                      <p className="font-display text-lg text-[#F2E8D7]">{item.name}</p>
                      <p className="text-xs text-[#C7B2A1]">
                        {item.weight} · Qty {item.quantity} · {item.grind}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#F2E8D7]">₹{item.subtotal}</span>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-[#4A3022] space-y-2 text-xs">
              <div className="flex justify-between text-[#C7B2A1]">
                <span>Subtotal</span>
                <span>₹{order.subtotal}</span>
              </div>
              <div className="flex justify-between text-[#C7B2A1]">
                <span>Shipping</span>
                <span>{order.shippingFee === 0 ? "FREE" : `₹${order.shippingFee}`}</span>
              </div>
              <div className="pt-2 border-t border-[#4A3022] flex justify-between text-sm font-semibold">
                <span className="font-display text-xl text-[#F2E8D7]">Total</span>
                <span className="text-[#C28B5E]">₹{order.total}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#24160E] border border-[#4A3022] p-6 space-y-3 text-xs text-[#C7B2A1]">
              <div className="flex items-center gap-2 pb-2 border-b border-[#4A3022]">
                <MapPin className="w-4 h-4 text-[#C28B5E]" />
                <h3 className="font-display text-xl text-[#F2E8D7]">Shipping Address</h3>
              </div>
              <p className="font-semibold text-[#F2E8D7]">{order.customer.fullName}</p>
              <p>{order.customer.addressLine1}</p>
              {order.customer.landmark && <p>Near {order.customer.landmark}</p>}
              <p>
                {order.customer.city}, {order.customer.state} — {order.customer.pincode}
              </p>
              <p>Phone: +91 {order.customer.phone}</p>
            </div>

            <div className="text-center">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#C28B5E] hover:text-[#F2E8D7]"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
