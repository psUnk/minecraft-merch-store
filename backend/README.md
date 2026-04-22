# PixelCraft Payments Backend

Tiny FastAPI service that creates YooKassa payments for the PixelCraft storefront.

## Environment

Copy `.env.example` to `.env` and fill in:

- `YOOKASSA_SHOP_ID` — shop ID from https://yookassa.ru/my
- `YOOKASSA_SECRET_KEY` — secret key (test or live)
- `CORS_ORIGINS` — comma-separated list of allowed frontend origins, e.g. `https://pixelcraft.example`

If `YOOKASSA_SHOP_ID` or `YOOKASSA_SECRET_KEY` is empty the service automatically
falls back to **mock mode** — it skips the real YooKassa call and returns a
synthetic `order_id` so the frontend flow can still be exercised end-to-end.

## Local dev

```bash
python -m venv .venv
source .venv/bin/activate
pip install -e .
uvicorn app.main:app --reload --port 8000
```

Health check:

```bash
curl http://localhost:8000/healthz
```

## API

### `POST /api/payments/create`

Request:

```json
{
  "items": [{"product_id":"skin-creeper-king","name":"Creeper King","price_rub":299,"quantity":1}],
  "amount_rub": 299,
  "customer": {"name":"Steve","email":"steve@example.com","minecraft_nick":"Steve123"},
  "locale": "ru",
  "return_url": "https://pixelcraft.example/success/"
}
```

Response:

```json
{
  "order_id": "PC-AB12CD34EF",
  "confirmation_url": "https://yoomoney.ru/checkout/payments/v2/contract?orderId=...",
  "mock": false,
  "status": "pending"
}
```

### `POST /api/payments/webhook`

YooKassa HTTP notifications land here. Minimal implementation — logs and returns 200.
