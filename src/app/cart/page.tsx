"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/contexts/CartContext";
import { useLocale } from "@/contexts/LocaleContext";
import { getProductById } from "@/lib/catalog";
import { pluralizeItems } from "@/lib/i18n";

export default function CartPage() {
  const { items, setQuantity, remove, subtotalRub, count, hydrated } = useCart();
  const { t, locale } = useLocale();

  if (!hydrated) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="font-pixel text-sm text-coal/60">{t.common.loading}</div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h1 className="font-pixel text-xl md:text-2xl text-coal mb-4">🛒 {t.cart.title}</h1>
        <p className="text-coal/80 mb-2">{t.cart.empty}</p>
        <p className="text-coal/60 text-sm mb-6">{t.cart.emptyHint}</p>
        <Link href="/" className="pixel-btn">
          {t.cart.goShopping}
        </Link>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-pixel text-xl md:text-2xl text-coal mb-2">🛒 {t.cart.title}</h1>
      <p className="text-coal/60 text-sm mb-8">
        {count} {pluralizeItems(count, locale)}
      </p>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-4">
          {items.map((item) => {
            const product = getProductById(item.productId);
            if (!product) return null;
            return (
              <div key={item.productId} className="pixel-card p-4 flex gap-4 items-center">
                <div className="relative w-20 h-20 bg-minecraft-sky border-2 border-coal flex-shrink-0">
                  <Image
                    src={product.image}
                    alt={product.name[locale]}
                    fill
                    sizes="80px"
                    className="object-contain p-1"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/product/${product.slug}/`}
                    className="font-pixel text-[12px] text-coal hover:text-grass-dark line-clamp-2"
                  >
                    {product.name[locale]}
                  </Link>
                  <div className="text-sm text-coal/70 mt-1">
                    {product.priceRub} {t.common.rub}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuantity(item.productId, item.quantity - 1)}
                    className="w-8 h-8 pixel-btn !p-0 !text-sm"
                    aria-label="-"
                  >
                    −
                  </button>
                  <span className="font-pixel text-sm w-6 text-center">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(item.productId, item.quantity + 1)}
                    className="w-8 h-8 pixel-btn !p-0 !text-sm"
                    aria-label="+"
                  >
                    +
                  </button>
                </div>
                <div className="font-pixel text-sm text-grass-dark w-24 text-right">
                  {product.priceRub * item.quantity} {t.common.rub}
                </div>
                <button
                  type="button"
                  onClick={() => remove(item.productId)}
                  className="pixel-btn pixel-btn--danger !p-1 !text-[10px]"
                  aria-label={t.cart.remove}
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>

        <aside className="pixel-card p-6 h-fit lg:sticky lg:top-24">
          <h2 className="font-pixel text-sm text-coal mb-4">✦ {t.cart.total}</h2>
          <div className="flex justify-between mb-2 text-sm">
            <span>{t.cart.subtotal}</span>
            <span className="font-pixel">
              {subtotalRub} {t.common.rub}
            </span>
          </div>
          <div className="flex justify-between items-baseline mb-6">
            <span className="font-pixel text-sm text-coal">{t.cart.total}</span>
            <span className="font-pixel text-xl text-grass-dark">
              {subtotalRub} {t.common.rub}
            </span>
          </div>
          <Link href="/checkout/" className="pixel-btn pixel-btn--diamond w-full">
            {t.cart.checkout} →
          </Link>
        </aside>
      </div>
    </section>
  );
}
