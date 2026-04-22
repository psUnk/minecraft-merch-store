import type { Locale } from "./types";

export const translations = {
  ru: {
    brand: "PixelCraft",
    tagline: "Кастомные скины Minecraft и 2D-мерч",
    nav: {
      home: "Главная",
      skins: "Скины",
      merch: "Мерч",
      cart: "Корзина",
      about: "О нас",
    },
    hero: {
      title: "Стань уникальным в мире Minecraft",
      subtitle:
        "Кастомные скины ручной работы, стикеры, постеры и принты — всё для настоящих крафтеров.",
      shopSkins: "Смотреть скины",
      shopMerch: "Смотреть мерч",
    },
    section: {
      featured: "Хиты продаж",
      allSkins: "Все скины",
      allMerch: "Весь мерч",
      skinsLead: "Эксклюзивные скины — PNG 64×64 + .mcpack для Bedrock.",
      merchLead: "Стикеры, постеры, принты и брелки в пиксель-стиле.",
    },
    product: {
      price: "Цена",
      addToCart: "В корзину",
      inCart: "В корзине",
      backToCatalog: "← Назад к каталогу",
      related: "Похожие товары",
      category: "Категория",
      skin: "Скин",
      merch: "Мерч",
    },
    cart: {
      title: "Корзина",
      empty: "Ваша корзина пуста.",
      emptyHint: "Загляните в каталог и выберите что-нибудь.",
      goShopping: "Перейти в каталог",
      qty: "Кол-во",
      remove: "Удалить",
      subtotal: "Сумма",
      total: "Итого",
      checkout: "Оформить заказ",
      item: "товар",
      items: "товаров",
      items2: "товара",
    },
    checkout: {
      title: "Оформление заказа",
      contact: "Контактные данные",
      name: "Имя",
      email: "Email",
      minecraftNick: "Ник в Minecraft",
      nickHint: "Нужен для доставки скина",
      comment: "Комментарий (необязательно)",
      pay: "Оплатить через ЮKassa",
      paying: "Создаём платёж...",
      agree: "Нажимая «Оплатить», вы соглашаетесь с условиями сервиса.",
      yourOrder: "Ваш заказ",
      mockMode:
        "⚠ Тестовый режим: ключи ЮKassa не настроены, оплата симулируется.",
      errorGeneric: "Не удалось создать платёж. Попробуйте ещё раз.",
    },
    success: {
      title: "Оплата прошла успешно!",
      subtitle: "Мы отправили ссылку на скачивание скинов на ваш email.",
      orderId: "Номер заказа",
      home: "На главную",
    },
    fail: {
      title: "Оплата не прошла",
      subtitle: "Что-то пошло не так. Попробуйте снова или свяжитесь с нами.",
      retry: "Вернуться в корзину",
    },
    footer: {
      rights: "Все права защищены.",
      contact: "Контакты",
      terms: "Условия",
      privacy: "Конфиденциальность",
    },
    common: {
      rub: "₽",
      loading: "Загрузка...",
      close: "Закрыть",
    },
  },
  en: {
    brand: "PixelCraft",
    tagline: "Custom Minecraft skins & 2D merch",
    nav: {
      home: "Home",
      skins: "Skins",
      merch: "Merch",
      cart: "Cart",
      about: "About",
    },
    hero: {
      title: "Stand out in the Minecraft world",
      subtitle:
        "Hand-crafted custom skins, stickers, posters and prints — everything a true crafter needs.",
      shopSkins: "Shop Skins",
      shopMerch: "Shop Merch",
    },
    section: {
      featured: "Bestsellers",
      allSkins: "All Skins",
      allMerch: "All Merch",
      skinsLead: "Exclusive skins — PNG 64×64 + .mcpack for Bedrock.",
      merchLead: "Stickers, posters, prints and keychains in pixel style.",
    },
    product: {
      price: "Price",
      addToCart: "Add to cart",
      inCart: "In cart",
      backToCatalog: "← Back to catalog",
      related: "Related products",
      category: "Category",
      skin: "Skin",
      merch: "Merch",
    },
    cart: {
      title: "Cart",
      empty: "Your cart is empty.",
      emptyHint: "Head to the catalog and pick something up.",
      goShopping: "Go to catalog",
      qty: "Qty",
      remove: "Remove",
      subtotal: "Subtotal",
      total: "Total",
      checkout: "Checkout",
      item: "item",
      items: "items",
      items2: "items",
    },
    checkout: {
      title: "Checkout",
      contact: "Contact details",
      name: "Name",
      email: "Email",
      minecraftNick: "Minecraft nickname",
      nickHint: "Needed for skin delivery",
      comment: "Comment (optional)",
      pay: "Pay via YooKassa",
      paying: "Creating payment...",
      agree: "By clicking Pay, you agree to our terms of service.",
      yourOrder: "Your order",
      mockMode:
        "⚠ Test mode: YooKassa keys are not configured, payment is simulated.",
      errorGeneric: "Failed to create payment. Please try again.",
    },
    success: {
      title: "Payment successful!",
      subtitle: "We've sent the download link to your email.",
      orderId: "Order ID",
      home: "Back home",
    },
    fail: {
      title: "Payment failed",
      subtitle: "Something went wrong. Please try again or contact us.",
      retry: "Back to cart",
    },
    footer: {
      rights: "All rights reserved.",
      contact: "Contact",
      terms: "Terms",
      privacy: "Privacy",
    },
    common: {
      rub: "RUB",
      loading: "Loading...",
      close: "Close",
    },
  },
};

export type Translation = (typeof translations)["ru"];

export function getT(locale: Locale): Translation {
  return translations[locale];
}

export function pluralizeItems(count: number, locale: Locale): string {
  const t = translations[locale];
  if (locale === "en") {
    return count === 1 ? t.cart.item : t.cart.items;
  }
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return t.cart.item;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return t.cart.items2;
  return t.cart.items;
}
