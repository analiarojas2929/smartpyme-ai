from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Enum, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import enum

from app.db.session import Base


class OrderStatus(str, enum.Enum):
    PENDIENTE = "pendiente"
    CONFIRMADO = "confirmado"
    EN_PREPARACION = "en_preparacion"
    EN_CAMINO = "en_camino"
    ENTREGADO = "entregado"
    CANCELADO = "cancelado"


class OrderSource(str, enum.Enum):
    WHATSAPP = "whatsapp"
    MANUAL = "manual"
    WEB = "web"


class Order(Base):
    """Modelo de Pedido"""
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=False)

    # Datos del cliente
    customer_name = Column(String, nullable=False)
    customer_phone = Column(String, nullable=True)
    customer_address = Column(String, nullable=True)

    # Detalle del pedido (JSON string: [{"product": "Hamburguesa", "qty": 2, "price": 5000}])
    items = Column(Text, nullable=False)
    total = Column(Float, nullable=False, default=0)

    # Estado y origen
    status = Column(Enum(OrderStatus), default=OrderStatus.PENDIENTE)
    source = Column(Enum(OrderSource), default=OrderSource.MANUAL)

    # Mensaje original de WhatsApp
    whatsapp_message = Column(Text, nullable=True)

    notes = Column(Text, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relaciones
    business = relationship("Business", back_populates="orders")
