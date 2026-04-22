"""FastAPI backend for PixelCraft store — creates YooKassa payments."""
from __future__ import annotations

import base64
import os
import uuid
from typing import Literal

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

load_dotenv()

YOOKASSA_SHOP_ID = os.getenv("YOOKASSA_SHOP_ID", "").strip()
YOOKASSA_SECRET_KEY = os.getenv("YOOKASSA_SECRET_KEY", "").strip()
YOOKASSA_API = "https://api.yookassa.ru/v3"

CORS_ORIGINS = [
    o.strip() for o in os.getenv("CORS_ORIGINS", "*").split(",") if o.strip()
]

app = FastAPI(title="PixelCraft Payments API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS or ["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class OrderItem(BaseModel):
    product_id: str
    name: str
    price_rub: float = Field(ge=0)
    quantity: int = Field(ge=1)


class Customer(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    minecraft_nick: str | None = None
    comment: str | None = None


class CreatePaymentRequest(BaseModel):
    items: list[OrderItem] = Field(min_length=1)
    amount_rub: float = Field(ge=0)
    customer: Customer
    locale: Literal["ru", "en"] = "ru"
    return_url: str


class CreatePaymentResponse(BaseModel):
    order_id: str
    confirmation_url: str | None = None
    mock: bool = False
    status: str


def is_mock_mode() -> bool:
    return not (YOOKASSA_SHOP_ID and YOOKASSA_SECRET_KEY)


@app.get("/healthz")
def healthz() -> dict[str, object]:
    return {"ok": True, "mock_mode": is_mock_mode()}


@app.post("/api/payments/create", response_model=CreatePaymentResponse)
async def create_payment(req: CreatePaymentRequest) -> CreatePaymentResponse:
    # Recompute server-side to protect against tampering.
    computed = round(sum(i.price_rub * i.quantity for i in req.items), 2)
    if abs(computed - req.amount_rub) > 0.01:
        raise HTTPException(status_code=400, detail="Amount mismatch")
    if computed <= 0:
        raise HTTPException(status_code=400, detail="Empty order")

    order_id = f"PC-{uuid.uuid4().hex[:10].upper()}"

    if is_mock_mode():
        return CreatePaymentResponse(
            order_id=order_id,
            confirmation_url=None,
            mock=True,
            status="mock_succeeded",
        )

    description = f"PixelCraft #{order_id} — {sum(i.quantity for i in req.items)} items"
    auth_token = base64.b64encode(
        f"{YOOKASSA_SHOP_ID}:{YOOKASSA_SECRET_KEY}".encode()
    ).decode()

    payload: dict[str, object] = {
        "amount": {"value": f"{computed:.2f}", "currency": "RUB"},
        "capture": True,
        "confirmation": {"type": "redirect", "return_url": req.return_url},
        "description": description,
        "metadata": {
            "order_id": order_id,
            "customer_name": req.customer.name,
            "minecraft_nick": req.customer.minecraft_nick or "",
            "locale": req.locale,
        },
        "receipt": {
            "customer": {"email": req.customer.email},
            "items": [
                {
                    "description": i.name[:128],
                    "quantity": str(i.quantity),
                    "amount": {"value": f"{i.price_rub:.2f}", "currency": "RUB"},
                    "vat_code": 1,
                    "payment_mode": "full_payment",
                    "payment_subject": "commodity",
                }
                for i in req.items
            ],
        },
    }

    headers = {
        "Authorization": f"Basic {auth_token}",
        "Idempotence-Key": order_id,
        "Content-Type": "application/json",
    }

    try:
        async with httpx.AsyncClient(timeout=20.0) as client:
            resp = await client.post(
                f"{YOOKASSA_API}/payments", json=payload, headers=headers
            )
    except httpx.HTTPError as exc:
        raise HTTPException(status_code=502, detail=f"YooKassa unreachable: {exc}")

    if resp.status_code >= 400:
        raise HTTPException(
            status_code=502,
            detail=f"YooKassa error {resp.status_code}: {resp.text[:500]}",
        )

    data = resp.json()
    confirmation_url = data.get("confirmation", {}).get("confirmation_url")
    if not confirmation_url:
        raise HTTPException(status_code=502, detail="No confirmation URL from YooKassa")

    return CreatePaymentResponse(
        order_id=order_id,
        confirmation_url=confirmation_url,
        mock=False,
        status=data.get("status", "pending"),
    )


@app.post("/api/payments/webhook")
async def webhook(request: Request) -> dict[str, bool]:
    """Minimal YooKassa webhook endpoint — logs event and returns 200."""
    body = await request.json()
    event = body.get("event")
    obj = body.get("object", {})
    order_id = (obj.get("metadata") or {}).get("order_id")
    print(f"[webhook] event={event} order_id={order_id} status={obj.get('status')}")
    return {"ok": True}
