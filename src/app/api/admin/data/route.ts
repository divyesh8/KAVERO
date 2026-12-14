import { NextResponse } from "next/server";
import crypto from "crypto";
import {
  listAllOrders,
  updateOrderStatus,
  getInventoryStatus,
  updateInventoryStock,
  listNewsletterSubscribers,
  listContactMessages,
} from "@/lib/commerce/store";
import { POPULAR_PRODUCTS } from "@/data/products";

const VALID_FULFILLMENT_STATUSES = ["placed", "roasting", "dispatched", "delivered"] as const;
const VALID_PAYMENT_STATUSES = ["pending", "paid", "failed", "demo_verified"] as const;

function getExpectedSecret(): string | null {
  const configured = process.env.ADMIN_SECRET?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") return "kavero-local-admin";
  return null;
}

function verifyAuth(request: Request): boolean {
  const expected = getExpectedSecret();
  if (!expected) return false;

  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  const provided = authHeader.slice(7).trim();

  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function GET(request: Request) {
  if (!verifyAuth(request)) {
    return NextResponse.json(
      { success: false, message: "Unauthorized admin access." },
      { status: 401 }
    );
  }

  const orders = listAllOrders();
  const inventory = getInventoryStatus();
  const subscribers = listNewsletterSubscribers();
  const messages = listContactMessages();

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  return NextResponse.json({
    success: true,
    stats: {
      totalOrders: orders.length,
      totalRevenue,
      totalSubscribers: subscribers.length,
      unreadInquiries: messages.filter((m) => m.status === "unread").length,
    },
    orders,
    inventory,
    products: POPULAR_PRODUCTS,
    subscribers,
    messages,
  });
}

export async function POST(request: Request) {
  if (!verifyAuth(request)) {
    return NextResponse.json(
      { success: false, message: "Unauthorized admin access." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { action, payload } = body;

    if (action === "update_order_status") {
      const { orderId, fulfillmentStatus, paymentStatus } = payload || {};
      if (!orderId || typeof orderId !== "string") {
        return NextResponse.json({ success: false, message: "Invalid orderId." }, { status: 400 });
      }
      if (
        fulfillmentStatus &&
        !VALID_FULFILLMENT_STATUSES.includes(fulfillmentStatus)
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid fulfillment status." },
          { status: 400 }
        );
      }
      if (paymentStatus && !VALID_PAYMENT_STATUSES.includes(paymentStatus)) {
        return NextResponse.json(
          { success: false, message: "Invalid payment status." },
          { status: 400 }
        );
      }
      const updated = updateOrderStatus(orderId, { fulfillmentStatus, paymentStatus });
      return NextResponse.json({ success: true, order: updated });
    }

    if (action === "update_stock") {
      const { productId, stock } = payload || {};
      if (!productId || typeof stock !== "number" || !Number.isFinite(stock)) {
        return NextResponse.json(
          { success: false, message: "Invalid inventory update payload." },
          { status: 400 }
        );
      }
      updateInventoryStock(productId, Math.floor(Math.max(0, stock)));
      return NextResponse.json({ success: true, inventory: getInventoryStatus() });
    }

    return NextResponse.json({ success: false, message: "Unknown action." }, { status: 400 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Action failed.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
