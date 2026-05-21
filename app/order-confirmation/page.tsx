"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, Mail } from "lucide-react";

type OrderSummary = {
  id: string;
  status: "placed" | "paid" | "pending";
  customer: { full_name: string; email: string };
  items: { name: string; quantity: number; variant?: string }[];
  subtotal_cents: number;
  currency: string;
};

function OrderInner() {
  const params = useSearchParams();
  const orderId = params?.get("id") ?? "";

  const [order, setOrder] = useState<OrderSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) {
      setError("No order reference provided.");
      return;
    }
    let cancelled = false;

    try {
      const cached = window.localStorage.getItem(`kodagen-order:${orderId}`);
      if (cached) {
        setOrder(JSON.parse(cached));
        return;
      }
    } catch { /* fall through */ }

    (async () => {
      try {
        const res = await fetch(`/api/orders?id=${encodeURIComponent(orderId)}`);
        if (!res.ok) throw new Error("Order not found");
        const data = await res.json();
        if (!cancelled) setOrder(data.order ?? null);
      } catch (err: any) {
        if (!cancelled) setError(err?.message ?? "Could not load the order.");
      }
    })();
    return () => { cancelled = true; };
  }, [orderId]);

  const isPending = order?.status === "pending";

  return (
    <div className="container-narrow text-center pt-40 pb-24">
      <div className="w-16 h-16 mx-auto rounded-full bg-terracotta/15 flex items-center justify-center mb-8">
        {isPending ? <Mail size={24} className="text-terracotta" /> : <Check size={24} className="text-terracotta" />}
      </div>

      <h1 className="font-display text-4xl lg:text-5xl text-stone mb-4">
        {isPending ? "We have your order." : "Merci."}
      </h1>

      <p className="text-bark/80 leading-relaxed mb-8 max-w-md mx-auto">
        {isPending
          ? "We've recorded your pickup order. We'll send a confirmation email shortly."
          : "Your pickup order is in. Bring this reference number to the counter — we'll have it ready."}
      </p>

      {orderId && (
        <p className="text-xs uppercase tracking-[0.25em] text-bark/60 mb-6">
          Reference: <span className="text-stone tabular-nums font-mono">{orderId.slice(0, 8).toUpperCase()}</span>
        </p>
      )}

      {error && (
        <p className="text-sm text-terracotta bg-terracotta/8 border border-terracotta/20 px-4 py-3 rounded-sm mb-6">
          {error}
        </p>
      )}

      {order && order.items.length > 0 && (
        <div className="bg-cream rounded-sm border border-stone/10 px-6 py-5 text-left mb-10 max-w-md mx-auto">
          <p className="eyebrow mb-3">Your order</p>
          <ul className="space-y-2">
            {order.items.map((i, idx) => (
              <li key={idx} className="flex justify-between text-sm">
                <span className="text-stone">
                  {i.name}{i.variant ? <span className="text-bark/60"> · {i.variant}</span> : null}
                </span>
                <span className="text-bark/65">×{i.quantity}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Link href="/services" className="btn-primary">Continue browsing</Link>
        <Link href="/" className="text-sm text-bark/70 hover:text-stone py-3.5 px-2 transition-colors">
          Back to home
        </Link>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <main className="min-h-screen bg-bg">
      <Suspense fallback={<div className="container-narrow pt-40 pb-24 text-bark/70">Loading order…</div>}>
        <OrderInner />
      </Suspense>
    </main>
  );
}
