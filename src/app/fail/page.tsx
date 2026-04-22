"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";

export default function FailPage() {
  const { t } = useLocale();
  return (
    <section className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-4">😵</div>
      <h1 className="font-pixel text-xl md:text-2xl text-redstone mb-4">{t.fail.title}</h1>
      <p className="text-coal/80 mb-6">{t.fail.subtitle}</p>
      <Link href="/cart/" className="pixel-btn pixel-btn--gold">
        {t.fail.retry}
      </Link>
    </section>
  );
}
