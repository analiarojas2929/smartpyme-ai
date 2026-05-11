import json
from fastapi import APIRouter, Depends, HTTPException, status, Request, Form
from fastapi.responses import PlainTextResponse
from sqlalchemy.orm import Session
from typing import List, Optional

from app.core.security import get_current_user
from app.db.session import get_db
from app.models.user import User
from app.models.order import Order, OrderStatus, OrderSource
from app.models.business import Business
from app.schemas.order import OrderCreate, OrderUpdate, OrderResponse

router = APIRouter()


def calc_total(items: list) -> float:
    return sum(i.get("qty", 1) * i.get("price", 0) for i in items)


# ─── CRUD Pedidos ────────────────────────────────────────────────────────────

@router.get("/business/{business_id}", response_model=List[OrderResponse])
async def get_orders_by_business(
    business_id: int,
    status_filter: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Listar pedidos de un negocio"""
    business = db.query(Business).filter(
        Business.id == business_id,
        Business.owner_id == current_user.id
    ).first()
    if not business:
        raise HTTPException(status_code=404, detail="Negocio no encontrado")

    query = db.query(Order).filter(Order.business_id == business_id)
    if status_filter:
        query = query.filter(Order.status == status_filter)

    return query.order_by(Order.created_at.desc()).all()


@router.post("/", response_model=OrderResponse, status_code=status.HTTP_201_CREATED)
async def create_order(
    order_data: OrderCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Crear pedido manualmente"""
    business = db.query(Business).filter(
        Business.id == order_data.business_id,
        Business.owner_id == current_user.id
    ).first()
    if not business:
        raise HTTPException(status_code=404, detail="Negocio no encontrado")

    items_list = [i.model_dump() for i in order_data.items]
    items_json = json.dumps(items_list, ensure_ascii=False)
    total = calc_total(items_list)

    order = Order(
        business_id=order_data.business_id,
        customer_name=order_data.customer_name,
        customer_phone=order_data.customer_phone,
        customer_address=order_data.customer_address,
        items=items_json,
        total=total,
        notes=order_data.notes,
        source=order_data.source,
    )
    db.add(order)
    db.commit()
    db.refresh(order)
    return order


@router.patch("/{order_id}", response_model=OrderResponse)
async def update_order(
    order_id: int,
    order_data: OrderUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Actualizar estado de un pedido"""
    order = db.query(Order).join(Business).filter(
        Order.id == order_id,
        Business.owner_id == current_user.id
    ).first()
    if not order:
        raise HTTPException(status_code=404, detail="Pedido no encontrado")

    if order_data.status:
        order.status = order_data.status
    if order_data.notes is not None:
        order.notes = order_data.notes
    if order_data.customer_address is not None:
        order.customer_address = order_data.customer_address

    db.commit()
    db.refresh(order)
    return order


@router.delete("/{order_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_order(
    order_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    order = db.query(Order).join(Business).filter(
        Order.id == order_id,
        Business.owner_id == current_user.id
    ).first()
    if not order:
        raise HTTPException(status_code=404, detail="Pedido no encontrado")

    db.delete(order)
    db.commit()


# ─── Webhook WhatsApp (Twilio) ────────────────────────────────────────────────

def _parse_order_from_message(message: str, business: Business) -> dict:
    """
    Parsea un mensaje de WhatsApp para extraer pedido.
    Busca líneas como: "2 Hamburguesas, 1 Bebida"
    """
    lines = [l.strip() for l in message.splitlines() if l.strip()]
    items = []
    customer_name = "Cliente WhatsApp"
    customer_address = None

    for line in lines:
        lower = line.lower()
        if lower.startswith("nombre:") or lower.startswith("me llamo"):
            customer_name = line.split(":", 1)[-1].strip()
        elif lower.startswith("dirección:") or lower.startswith("direccion:") or lower.startswith("dirección:"):
            customer_address = line.split(":", 1)[-1].strip()
        else:
            # Intenta parsear "2 Hamburguesas" o "Hamburguesa x2"
            import re
            match = re.match(r'^(\d+)\s+(.+)$', line) or re.match(r'^(.+?)\s*[xX]\s*(\d+)$', line)
            if match:
                groups = match.groups()
                if groups[0].isdigit():
                    qty, product = int(groups[0]), groups[1]
                else:
                    product, qty = groups[0], int(groups[1])
                items.append({"product": product.strip(), "qty": qty, "price": 0})

    return {
        "customer_name": customer_name,
        "customer_address": customer_address,
        "items": items,
    }


@router.post("/whatsapp/webhook")
async def whatsapp_webhook(
    request: Request,
    db: Session = Depends(get_db)
):
    """
    Webhook para recibir mensajes de WhatsApp vía Twilio.
    Configurar en Twilio: https://console.twilio.com -> WhatsApp Sandbox -> Webhook URL
    URL: POST /api/orders/whatsapp/webhook?business_id=<ID>
    """
    form_data = await request.form()
    from_number = str(form_data.get("From", "")).replace("whatsapp:", "")
    body = str(form_data.get("Body", "")).strip()
    business_id = request.query_params.get("business_id")

    if not business_id or not body:
        return PlainTextResponse("", status_code=200)

    business = db.query(Business).filter(Business.id == int(business_id)).first()
    if not business:
        return PlainTextResponse("", status_code=200)

    parsed = _parse_order_from_message(body, business)
    items_list = parsed["items"] if parsed["items"] else [{"product": body, "qty": 1, "price": 0}]
    items_json = json.dumps(items_list, ensure_ascii=False)

    order = Order(
        business_id=business.id,
        customer_name=parsed["customer_name"],
        customer_phone=from_number,
        customer_address=parsed["customer_address"],
        items=items_json,
        total=calc_total(items_list),
        source=OrderSource.WHATSAPP,
        whatsapp_message=body,
    )
    db.add(order)
    db.commit()

    # Respuesta al cliente vía Twilio TwiML
    reply = (
        f"¡Hola! Recibimos tu pedido en {business.name}. "
        "En breve te confirmamos. 🙌"
    )
    twiml = f'<?xml version="1.0" encoding="UTF-8"?><Response><Message>{reply}</Message></Response>'
    return PlainTextResponse(twiml, media_type="application/xml")


@router.get("/whatsapp/webhook")
async def whatsapp_verify(request: Request):
    """Verificación GET para algunos proveedores de WhatsApp"""
    challenge = request.query_params.get("hub.challenge", "OK")
    return PlainTextResponse(challenge)
