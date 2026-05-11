from pydantic import BaseModel
from typing import Optional
from datetime import datetime

from app.models.post import PostPlatform


# Schemas de entrada

class PostCreate(BaseModel):
    """Schema para crear post con IA"""
    user_prompt: str
    platform: PostPlatform = PostPlatform.AMBOS
    business_id: int


class GeneratePostRequest(BaseModel):
    """Request para generar post con IA"""
    prompt: str
    business_id: int
    platform: PostPlatform = PostPlatform.AMBOS
    include_hashtags: bool = True
    tone: Optional[str] = "amigable"  # amigable, profesional, juvenil, elegante


# Schemas de salida

class PostResponse(BaseModel):
    """Schema de respuesta de post"""
    id: int
    user_prompt: str
    content: str
    hashtags: Optional[str]
    platform: PostPlatform
    image_url: Optional[str]
    business_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


class GeneratedPostResponse(BaseModel):
    """Respuesta de post generado por IA"""
    content: str
    hashtags: Optional[str]
    suggestions: Optional[str] = None
