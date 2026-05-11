from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

from app.models.user import PlanType


# Schemas de entrada

class UserCreate(BaseModel):
    """Schema para crear usuario"""
    email: EmailStr
    password: str
    full_name: str
    phone: Optional[str] = None


class UserLogin(BaseModel):
    """Schema para login"""
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    """Schema para actualizar usuario"""
    full_name: Optional[str] = None
    phone: Optional[str] = None
    plan: Optional[PlanType] = None


# Schemas de salida

class UserResponse(BaseModel):
    """Schema de respuesta de usuario"""
    id: int
    email: str
    full_name: str
    phone: Optional[str]
    is_active: bool
    plan: PlanType
    created_at: datetime
    
    class Config:
        from_attributes = True


class Token(BaseModel):
    """Schema de token JWT"""
    access_token: str
    token_type: str


class TokenData(BaseModel):
    """Datos del token"""
    user_id: Optional[int] = None
