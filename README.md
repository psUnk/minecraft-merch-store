# 🧱 PixelCraft — Minecraft skins & 2D merch store

Статический Next.js-фронтенд + крошечный FastAPI-бэкенд для интеграции с ЮKassa.
Каталог кастомных скинов Minecraft, стикеров, постеров, принтов и брелков.
Двуязычный интерфейс (RU / EN), корзина в `localStorage`, чекаут с
перенаправлением на ЮKassa (или мок-режимом, если ключи не настроены).

## Стек

- **Frontend:** Next.js 16 (App Router, `output: "export"`), React 19, TypeScript, Tailwind v4
- **Backend:** FastAPI + httpx (ЮKassa Payments API v3)
- **Стиль:** пиксель-арт, Minecraft-эстетика
- **Хостинг:** фронт → devinapps.com (статика), бэк → Fly.io

## Структура

```
.
├── src/
│   ├── app/               # App Router pages (/, /skins, /merch, /product/[slug], /cart, /checkout, /success, /fail, /about)
│   ├── components/        # Header, Footer, ProductCard, ProductGrid
│   ├── contexts/          # LocaleContext (RU/EN), CartContext (localStorage)
│   └── lib/               # types, catalog (12 товаров), i18n (переводы, плюрализация)
├── public/products/       # Пиксель-арт SVG для каждого товара
├── backend/
│   └── app/main.py        # FastAPI: POST /api/payments/create, POST /api/payments/webhook
└── next.config.ts         # static export + unoptimized images
```

## Быстрый старт

### Frontend

```bash
npm install
cp .env.example .env.local   # и задай NEXT_PUBLIC_API_URL при необходимости
npm run dev
# → http://localhost:3000
```

Production build + static export:

```bash
npm run build
# → out/
```

### Backend (ЮKassa)

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -e .
cp .env.example .env         # задай YOOKASSA_SHOP_ID и YOOKASSA_SECRET_KEY
uvicorn app.main:app --reload --port 8000
```

Если ключи пустые — бэкенд работает в **мок-режиме** и сразу возвращает
`mock=true`, фронтенд переходит на `/success/` минуя реальную оплату.

## Как устроена оплата

1. Пользователь жмёт «Оплатить» на `/checkout/`.
2. Фронт шлёт `POST {NEXT_PUBLIC_API_URL}/api/payments/create` с товарами,
   суммой и контактами.
3. Бэкенд проверяет сумму, делает `POST /v3/payments` в ЮKassa с
   `Basic`-авторизацией и `Idempotence-Key = order_id`.
4. В ответ прилетает `confirmation_url` → фронт редиректит пользователя.
5. После оплаты ЮKassa дёргает `POST /api/payments/webhook` — сейчас просто
   логируется, здесь можно отправлять email со скином и т. п.

## Переключатель языка

Флаг `RU/EN` в шапке. Сохраняется в `localStorage` (`pixelcraft-locale`).
Все тексты — в `src/lib/i18n.ts`.

## Деплой

- **Frontend:** `npm run build` → содержимое `out/` на любой статик-хостинг
  (devinapps.com, Netlify, Cloudflare Pages).
- **Backend:** FastAPI на Fly.io (`fly launch` в `backend/`).

Не забудь прописать `NEXT_PUBLIC_API_URL=https://<backend-host>` во фронте и
`CORS_ORIGINS=https://<frontend-host>` в бэке.
