from pydantic import BaseModel
from typing import Optional
from datetime import datetime

from app.models.business import BusinessType


# Schemas de entrada

class BusinessCreate(BaseModel):
    """Schema para crear negocio"""
    name: str
    description: Optional[str] = None
    business_type: BusinessType
    phone: Optional[str] = None
    email: Optional[str] = None
    address: Optional[str] = None
    instagram: Optional[str] = None
    facebook: Optional[str] = None
    whatsapp: Optional[str] = None
    opening_hours: Optional[str] = None
    has_delivery: int = 0
    delivery_info: Optional[str] = None


class BusinessUpdate(BaseModel):
    """Schema para actualizar negocio"""
    name: Optional[str] = None
    description: Optional[str] = None
    business_type: Optional[BusinessType] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    address: Optional[str] = None
    instagram: Optional[str] = None
    facebook: Optional[str] = None
    whatsapp: Optional[str] = None
    opening_hours: Optional[str] = None
    has_delivery: Optional[int] = None
    delivery_info: Optional[str] = None


# Schemas de salida

class BusinessResponse(BaseModel):
    """Schema de respuesta de negocio"""
    id: int
    name: str
    description: Optional[str]
    business_type: BusinessType
    phone: Optional[str]
    email: Optional[str]
    address: Optional[str]
    instagram: Optional[str]
    facebook: Optional[str]
    whatsapp: Optional[str]
    opening_hours: Optional[str]
    has_delivery: int
    delivery_info: Optional[str]
    owner_id: int
    created_at: datetime
    updated_at: Optional[datetime]
    
    class Config:
        from_attributes = True
