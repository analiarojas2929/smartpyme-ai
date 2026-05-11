from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

from app.models.order import OrderStatus, OrderSource


class OrderItemSchema(BaseModel):
    product: str
    qty: int
    price: float


class OrderCreate(BaseModel):
    business_id: int
    customer_name: str
    customer_phone: Optional[str] = None
    customer_address: Optional[str] = None
    items: List[OrderItemSchema]
    notes: Optional[str] = None
    source: OrderSource = OrderSource.MANUAL


class OrderUpdate(BaseModel):
    status: Optional[OrderStatus] = None
    notes: Optional[str] = None
    customer_address: Optional[str] = None


class OrderResponse(BaseModel):
    id: int
    business_id: int
    customer_name: str
    customer_phone: Optional[str]
    customer_address: Optional[str]
    items: str
    total: float
    status: OrderStatus
    source: OrderSource
    whatsapp_message: Optional[str]
    notes: Optional[str]
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True
