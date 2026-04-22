"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { useLocale } from "@/contexts/LocaleContext";
import { useCart } from "@/contexts/CartContext";
import { products } from "@/lib/catalog";
import ProductGrid from "@/components/ProductGrid";

export default function ProductDetail({ product }: { product: Product }) {
  const { t, locale } = useLocale();
  const { add, items } = useCart();
  const inCart = items.some((i) => i.productId === product.id);

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <Link href="/" className="inline-block font-pixel text-xs text-grass-dark hover:underline mb-6">
        {t.product.backToCatalog}
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="pixel-card relative aspect-square bg-minecraft-sky overflow-hidden">
          <Image
            src={product.image}
            alt={product.name[locale]}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-8"
            priority
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className={`pixel-badge ${product.category === "merch" ? "pixel-badge--merch" : ""}`}>
              {product.category === "skin" ? t.product.skin : t.product.merch}
            </span>
            {product.featured && <span className="pixel-badge pixel-badge--featured">★</span>}
          </div>

          <h1 className="font-pixel text-lg md:text-xl text-coal leading-relaxed">
            {product.name[locale]}
          </h1>

          <p className="text-base leading-relaxed text-coal/85">{product.description[locale]}</p>

          <div className="flex items-end gap-4 mt-auto pt-4">
            <div>
              <div className="font-pixel text-[11px] text-coal/60">{t.product.price}</div>
              <div className="font-pixel text-2xl text-grass-dark">
                {product.priceRub} {t.common.rub}
              </div>
            </div>
            <button
              type="button"
              onClick={() => add(product.id)}
              className={`pixel-btn ${inCart ? "pixel-btn--gold" : ""}`}
            >
              {inCart ? t.product.inCart : t.product.addToCart}
            </button>
            <Link href="/cart/" className="pixel-btn pixel-btn--ghost">
              🛒 {t.nav.cart}
            </Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-pixel text-base text-coal mb-6">✦ {t.product.related}</h2>
          <ProductGrid products={related} />
        </div>
      )}
    </section>
  );
}
