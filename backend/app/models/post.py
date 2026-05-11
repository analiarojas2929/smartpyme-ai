from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import enum

from app.db.session import Base


class PostPlatform(str, enum.Enum):
    """Plataformas de publicación"""
    INSTAGRAM = "instagram"
    FACEBOOK = "facebook"
    AMBOS = "ambos"


class Post(Base):
    """Modelo de Publicación generada por IA"""
    __tablename__ = "posts"
    
    id = Column(Integer, primary_key=True, index=True)
    
    # Entrada del usuario
    user_prompt = Column(Text, nullable=False)
    
    # Contenido generado por IA
    content = Column(Text, nullable=False)
    hashtags = Column(Text, nullable=True)
    
    # Plataforma
    platform = Column(Enum(PostPlatform), default=PostPlatform.AMBOS)
    
    # Imagen (ruta o URL)
    image_url = Column(String, nullable=True)
    
    # Relación con negocio
    business_id = Column(Integer, ForeignKey("businesses.id"), nullable=False)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relaciones
    business = relationship("Business", back_populates="posts")
