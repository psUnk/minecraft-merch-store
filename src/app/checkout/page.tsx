"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import { useLocale } from "@/contexts/LocaleContext";
import { getProductById } from "@/lib/catalog";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotalRub, clear, hydrated } = useCart();
  const { t, locale } = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nick, setNick] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (hydrated && items.length === 0 && !submitting && !leaving) {
      router.replace("/cart/");
    }
  }, [hydrated, items.length, submitting, leaving, router]);

  const hasNick = items.some((i) => {
    const p = getProductById(i.productId);
    return p?.category === "skin";
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        items: items.map((i) => {
          const p = getProductById(i.productId);
          return {
            product_id: i.productId,
            name: p?.name[locale] ?? i.productId,
            price_rub: p?.priceRub ?? 0,
            quantity: i.quantity,
          };
        }),
        amount_rub: subtotalRub,
        customer: { name, email, minecraft_nick: nick, comment },
        locale,
        return_url: `${window.location.origin}/success/`,
      };

      if (!API_URL) {
        // Mock mode: simulate success
        const orderId = `MOCK-${Date.now().toString(36).toUpperCase()}`;
        setLeaving(true);
        clear();
        router.push(`/success/?order=${orderId}&mock=1`);
        return;
      }

      const res = await fetch(`${API_URL}/api/payments/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: { confirmation_url?: string; mock?: boolean; order_id?: string } =
        await res.json();
      if (data.mock) {
        setLeaving(true);
        clear();
        router.push(`/success/?order=${data.order_id ?? "unknown"}&mock=1`);
        return;
      }
      if (data.confirmation_url) {
        setLeaving(true);
        clear();
        window.location.href = data.confirmation_url;
        return;
      }
      throw new Error("No confirmation URL");
    } catch (err) {
      console.error(err);
      setError(t.checkout.errorGeneric);
      setSubmitting(false);
    }
  };

  if (!hydrated) {
    return (
      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="font-pixel text-sm text-coal/60">{t.common.loading}</div>
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="font-pixel text-xl md:text-2xl text-coal mb-6">💳 {t.checkout.title}</h1>

      {!API_URL && (
        <div className="pixel-card bg-[#fef3c7] p-3 text-sm mb-6">{t.checkout.mockMode}</div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-2 flex flex-col gap-4">
          <h2 className="font-pixel text-sm text-coal">{t.checkout.contact}</h2>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">{t.checkout.name}</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="pixel-input"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">{t.checkout.email}</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pixel-input"
            />
          </label>

          {hasNick && (
            <label className="flex flex-col gap-1">
              <span className="text-sm font-medium">{t.checkout.minecraftNick}</span>
              <input
                type="text"
                required
                value={nick}
                onChange={(e) => setNick(e.target.value)}
                className="pixel-input"
                placeholder="Steve123"
              />
              <span className="text-xs text-coal/60">{t.checkout.nickHint}</span>
            </label>
          )}

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">{t.checkout.comment}</span>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              className="pixel-input resize-y"
            />
          </label>

          {error && <div className="text-redstone text-sm font-medium">{error}</div>}

          <button
            type="submit"
            disabled={submitting}
            className="pixel-btn pixel-btn--diamond self-start"
          >
            {submitting ? t.checkout.paying : t.checkout.pay}
          </button>
          <p className="text-xs text-coal/60">{t.checkout.agree}</p>
        </form>

        <aside className="pixel-card p-5 h-fit">
          <h2 className="font-pixel text-sm text-coal mb-4">📦 {t.checkout.yourOrder}</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {items.map((i) => {
              const p = getProductById(i.productId);
              if (!p) return null;
              return (
                <li key={i.productId} className="flex justify-between gap-2">
                  <span className="truncate">
                    {p.name[locale]}{" "}
                    <span className="text-coal/60">×{i.quantity}</span>
                  </span>
                  <span className="font-pixel text-xs text-grass-dark whitespace-nowrap">
                    {p.priceRub * i.quantity} {t.common.rub}
                  </span>
                </li>
              );
            })}
          </ul>
          <hr className="my-4 border-coal/20" />
          <div className="flex justify-between items-baseline">
            <span className="font-pixel text-sm">{t.cart.total}</span>
            <span className="font-pixel text-xl text-grass-dark">
              {subtotalRub} {t.common.rub}
            </span>
          </div>
          <Link href="/cart/" className="mt-4 block text-xs text-center text-grass-dark hover:underline">
            ← {t.cart.title}
          </Link>
        </aside>
      </div>
    </section>
  );
}
