"use client";

import ProductGrid from "@/components/ProductGrid";
import { products } from "@/lib/catalog";
import { useLocale } from "@/contexts/LocaleContext";

export default function SkinsPage() {
  const { t } = useLocale();
  const skins = products.filter((p) => p.category === "skin");

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <header className="mb-8">
        <h1 className="font-pixel text-xl md:text-2xl text-coal">⛏ {t.section.allSkins}</h1>
        <p className="mt-2 text-sm text-coal/70 max-w-2xl">{t.section.skinsLead}</p>
      </header>
      <ProductGrid products={skins} />
    </section>
  );
}
