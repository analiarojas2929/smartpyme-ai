from sqlalchemy import Column, Integer, String, Float, Text, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.db.session import Base


class Product(Base):
    """Modelo de Producto"""
    __tablename__ = "products"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, index=True)
    description = Column(Text, nullable=True)
    price = Column(Float, nullable=False)
    
    # Imagen del producto
    image_url = Column(String, nullable=True)
    
    # Inventario
    stock = Column(Integer, default=0)
    is_available = Column(Boolean, default=True)
    
    # Categoría
    category = Column(String, nullable=True)
    
    # Relación con negocio
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=False)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relaciones
    business = relationship("Business", back_populates="products")
