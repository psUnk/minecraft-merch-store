"use client";

import { useLocale } from "@/contexts/LocaleContext";

export default function AboutPage() {
  const { t, locale } = useLocale();

  const content =
    locale === "ru"
      ? {
          title: "О нас",
          paragraphs: [
            "PixelCraft — небольшая студия, которая уже 5 лет создаёт авторские скины для Minecraft и 2D-мерч в пиксель-стиле.",
            "Каждый скин рисуется вручную, а мерч печатается на долговечных материалах. Все заказы отправляются по России в течение 1–3 рабочих дней.",
            "Оплата — через ЮKassa: банковская карта, СБП, ЮMoney, SberPay.",
          ],
        }
      : {
          title: "About us",
          paragraphs: [
            "PixelCraft is a small studio that has been crafting custom Minecraft skins and 2D merch in pixel style for 5 years.",
            "Every skin is hand-drawn; every piece of merch is printed on durable materials. Orders ship within 1–3 business days.",
            "Payments are processed via YooKassa: bank cards, SBP, YooMoney, SberPay.",
          ],
        };

  return (
    <section className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="font-pixel text-xl md:text-2xl text-coal mb-6">{content.title}</h1>
      <div className="pixel-card p-6 space-y-4 text-[15px] leading-relaxed">
        {content.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <div className="pt-3 text-sm text-coal/70 font-pixel">{t.brand} ✦ hello@pixelcraft.test</div>
      </div>
    </section>
  );
}
