from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import enum

from app.db.session import Base


class BusinessType(str, enum.Enum):
    """Tipos de negocio"""
    COMIDA_RAPIDA = "comida_rapida"
    RESTAURANTE = "restaurante"
    PELUQUERIA = "peluqueria"
    TIENDA = "tienda"
    FERIA = "feria"
    SERVICIO = "servicio"
    OTRO = "otro"


class Business(Base):
    """Modelo de Negocio"""
    __tablename__ = "businesses"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, index=True)
    description = Column(Text, nullable=True)
    business_type = Column(Enum(BusinessType), nullable=False)
    
    # Información de contacto
    phone = Column(String, nullable=True)
    email = Column(String, nullable=True)
    address = Column(String, nullable=True)
    instagram = Column(String, nullable=True)
    facebook = Column(String, nullable=True)
    whatsapp = Column(String, nullable=True)
    
    # Horarios y delivery
    opening_hours = Column(Text, nullable=True)  # JSON string
    has_delivery = Column(Integer, default=0)  # 0 = No, 1 = Sí
    delivery_info = Column(Text, nullable=True)
    
    # Relación con usuario
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relaciones
    owner = relationship("User", back_populates="businesses")
    posts = relationship("Post", back_populates="business", cascade="all, delete-orphan")
    orders = relationship("Order", back_populates="business", cascade="all, delete-orphan")
    products = relationship("Product", back_populates="business", cascade="all, delete-orphan")
