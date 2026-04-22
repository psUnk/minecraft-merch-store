"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { useLocale } from "@/contexts/LocaleContext";
import { useCart } from "@/contexts/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { t, locale } = useLocale();
  const { add, items } = useCart();
  const inCart = items.some((i) => i.productId === product.id);

  return (
    <div className="pixel-card flex flex-col overflow-hidden group">
      <Link href={`/product/${product.slug}/`} className="block relative aspect-square bg-minecraft-sky overflow-hidden">
        <Image
          src={product.image}
          alt={product.name[locale]}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-contain p-4 transition-transform duration-200 group-hover:scale-105"
        />
        <span
          className={`absolute top-2 left-2 pixel-badge ${
            product.category === "merch" ? "pixel-badge--merch" : ""
          }`}
        >
          {product.category === "skin" ? t.product.skin : t.product.merch}
        </span>
        {product.featured && (
          <span className="absolute top-2 right-2 pixel-badge pixel-badge--featured">★</span>
        )}
      </Link>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <Link
          href={`/product/${product.slug}/`}
          className="font-pixel text-[13px] leading-snug text-coal hover:text-grass-dark"
        >
          {product.name[locale]}
        </Link>
        <p className="text-xs text-coal/70 flex-1">{product.shortDescription[locale]}</p>
        <div className="flex items-center justify-between gap-2 mt-2">
          <span className="font-pixel text-[13px] text-grass-dark">
            {product.priceRub} {t.common.rub}
          </span>
          <button
            type="button"
            onClick={() => add(product.id)}
            className={`pixel-btn ${inCart ? "pixel-btn--gold" : ""} !py-1.5 !px-2 !text-[10px]`}
          >
            {inCart ? t.product.inCart : t.product.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
}
