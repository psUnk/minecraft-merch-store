"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "@/contexts/LocaleContext";

function SuccessInner() {
  const { t } = useLocale();
  const params = useSearchParams();
  const order = params.get("order");

  return (
    <section className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-4">🎉</div>
      <h1 className="font-pixel text-xl md:text-2xl text-grass-dark mb-4">{t.success.title}</h1>
      <p className="text-coal/80 mb-6">{t.success.subtitle}</p>
      {order && (
        <div className="pixel-card inline-block px-5 py-3 mb-6 font-pixel text-sm">
          {t.success.orderId}: <span className="text-grass-dark">{order}</span>
        </div>
      )}
      <div>
        <Link href="/" className="pixel-btn">
          {t.success.home}
        </Link>
      </div>
    </section>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center font-pixel text-sm">...</div>}>
      <SuccessInner />
    </Suspense>
  );
}
