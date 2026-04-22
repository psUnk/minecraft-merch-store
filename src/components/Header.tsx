"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { useCart } from "@/contexts/CartContext";

export default function Header() {
  const { t, locale, setLocale } = useLocale();
  const { count, hydrated } = useCart();

  return (
    <header className="bg-minecraft-grass border-b-4 border-coal sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="inline-block w-8 h-8 bg-grass border-4 border-coal shadow-[inset_-2px_-2px_0_0_var(--color-grass-dark),inset_2px_2px_0_0_rgba(255,255,255,0.3)]" />
          <span className="font-pixel text-white text-lg drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)]">
            {t.brand}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 font-pixel text-[11px] text-white">
          <Link href="/" className="hover:text-gold transition-colors drop-shadow-[1px_1px_0_rgba(0,0,0,0.6)]">
            {t.nav.home}
          </Link>
          <Link href="/skins/" className="hover:text-gold transition-colors drop-shadow-[1px_1px_0_rgba(0,0,0,0.6)]">
            {t.nav.skins}
          </Link>
          <Link href="/merch/" className="hover:text-gold transition-colors drop-shadow-[1px_1px_0_rgba(0,0,0,0.6)]">
            {t.nav.merch}
          </Link>
          <Link href="/about/" className="hover:text-gold transition-colors drop-shadow-[1px_1px_0_rgba(0,0,0,0.6)]">
            {t.nav.about}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white/90 border-2 border-coal rounded-sm overflow-hidden text-[10px] font-pixel">
            <button
              type="button"
              onClick={() => setLocale("ru")}
              className={`px-2 py-1 ${locale === "ru" ? "bg-grass text-white" : "text-coal hover:bg-parchment"}`}
              aria-label="Русский"
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`px-2 py-1 ${locale === "en" ? "bg-grass text-white" : "text-coal hover:bg-parchment"}`}
              aria-label="English"
            >
              EN
            </button>
          </div>

          <Link
            href="/cart/"
            className="relative inline-flex items-center gap-2 bg-gold text-[#3a2d00] border-2 border-coal px-3 py-1.5 font-pixel text-[11px] shadow-[inset_-2px_-2px_0_0_#b38f1e,inset_2px_2px_0_0_rgba(255,255,255,0.5)] hover:brightness-105"
          >
            🛒 {t.nav.cart}
            {hydrated && count > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 bg-redstone text-white border-2 border-coal text-[10px] font-pixel flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
