"use client";

import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/lib/catalog";
import { useLocale } from "@/contexts/LocaleContext";

export default function Home() {
  const { t } = useLocale();
  const featured = products.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-minecraft-sky overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-16 bg-minecraft-grass border-t-4 border-coal" />
        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28 text-center">
          <h1 className="font-pixel text-2xl md:text-4xl text-coal leading-relaxed drop-shadow-[3px_3px_0_rgba(255,255,255,0.6)]">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-coal/80 text-base md:text-lg">
            {t.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/skins/" className="pixel-btn">
              ⛏ {t.hero.shopSkins}
            </Link>
            <Link href="/merch/" className="pixel-btn pixel-btn--gold">
              📦 {t.hero.shopMerch}
            </Link>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-6 gap-4 flex-wrap">
          <h2 className="font-pixel text-lg md:text-xl text-coal">⭐ {t.section.featured}</h2>
          <div className="flex gap-3 text-xs">
            <Link href="/skins/" className="font-pixel text-grass-dark hover:underline">
              {t.section.allSkins} →
            </Link>
            <Link href="/merch/" className="font-pixel text-grass-dark hover:underline">
              {t.section.allMerch} →
            </Link>
          </div>
        </div>
        <ProductGrid products={featured} />
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 pb-12 grid md:grid-cols-2 gap-6">
        <Link
          href="/skins/"
          className="pixel-card p-6 bg-minecraft-sky flex items-center justify-between gap-4 hover:brightness-105"
        >
          <div>
            <div className="font-pixel text-coal text-sm">⛏ {t.nav.skins}</div>
            <p className="mt-2 text-sm text-coal/80 max-w-xs">{t.section.skinsLead}</p>
          </div>
          <span className="text-5xl">🧑‍🎤</span>
        </Link>
        <Link
          href="/merch/"
          className="pixel-card p-6 bg-[#fef3c7] flex items-center justify-between gap-4 hover:brightness-105"
        >
          <div>
            <div className="font-pixel text-coal text-sm">📦 {t.nav.merch}</div>
            <p className="mt-2 text-sm text-coal/80 max-w-xs">{t.section.merchLead}</p>
          </div>
          <span className="text-5xl">🎁</span>
        </Link>
      </section>
    </>
  );
}
