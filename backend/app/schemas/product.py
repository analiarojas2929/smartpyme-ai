from pydantic import BaseModel
from typing import Optional
from datetime import datetime


# Schemas de entrada

class ProductCreate(BaseModel):
    """Schema para crear producto"""
    name: str
    description: Optional[str] = None
    price: float
    image_url: Optional[str] = None
    stock: int = 0
    is_available: bool = True
    category: Optional[str] = None
    business_id: int


class ProductUpdate(BaseModel):
    """Schema para actualizar producto"""
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    image_url: Optional[str] = None
    stock: Optional[int] = None
    is_available: Optional[bool] = None
    category: Optional[str] = None


# Schemas de salida

class ProductResponse(BaseModel):
    """Schema de respuesta de producto"""
    id: int
    name: str
    description: Optional[str]
    price: float
    image_url: Optional[str]
    stock: int
    is_available: bool
    category: Optional[str]
    business_id: int
    created_at: datetime
    updated_at: Optional[datetime]
    
    class Config:
        from_attributes = True
