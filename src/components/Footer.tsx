"use client";

import { useLocale } from "@/contexts/LocaleContext";

export default function Footer() {
  const { t } = useLocale();
  return (
    <footer className="bg-coal text-parchment mt-16 border-t-4 border-grass-dark">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
        <div>
          <div className="font-pixel text-grass text-sm">{t.brand}</div>
          <div className="text-xs mt-1 opacity-75">{t.tagline}</div>
        </div>
        <div className="flex gap-5 text-xs opacity-90">
          <span>{t.footer.contact}: hello@pixelcraft.test</span>
          <span className="hidden sm:inline">{t.footer.terms}</span>
          <span className="hidden sm:inline">{t.footer.privacy}</span>
        </div>
        <div className="text-xs opacity-60">
          © {new Date().getFullYear()} {t.brand}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
