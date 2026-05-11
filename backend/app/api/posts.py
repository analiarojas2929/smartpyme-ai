from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.core.security import get_current_user
from app.db.session import get_db
from app.models.user import User
from app.models.business import Business
from app.models.post import Post
from app.schemas.post import (
    PostCreate,
    PostResponse,
    GeneratePostRequest,
    GeneratedPostResponse
)
from app.services.ai_service import openai_service

router = APIRouter()


@router.post("/generate", response_model=GeneratedPostResponse)
async def generate_post_with_ai(
    request: GeneratePostRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Generar contenido de post usando IA"""
    
    # Verificar que el negocio pertenece al usuario
    business = db.query(Business).filter(
        Business.id == request.business_id,
        Business.owner_id == current_user.id
    ).first()
    
    if not business:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Negocio no encontrado"
        )
    
    # Generar contenido con IA
    generated_content = await openai_service.generate_post_content(
        prompt=request.prompt,
        business_name=business.name,
        business_type=business.business_type.value,
        tone=request.tone,
        include_hashtags=request.include_hashtags,
        platform=request.platform.value
    )
    
    return GeneratedPostResponse(**generated_content)


@router.post("/", response_model=PostResponse, status_code=status.HTTP_201_CREATED)
async def save_post(
    post_data: PostCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Guardar un post generado"""
    
    # Verificar que el negocio pertenece al usuario
    business = db.query(Business).filter(
        Business.id == post_data.business_id,
        Business.owner_id == current_user.id
    ).first()
    
    if not business:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Negocio no encontrado"
        )
    
    new_post = Post(**post_data.model_dump())
    
    db.add(new_post)
    db.commit()
    db.refresh(new_post)
    
    return new_post


@router.get("/business/{business_id}", response_model=List[PostResponse])
async def get_business_posts(
    business_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Obtener todos los posts de un negocio"""
    
    # Verificar que el negocio pertenece al usuario
    business = db.query(Business).filter(
        Business.id == business_id,
        Business.owner_id == current_user.id
    ).first()
    
    if not business:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Negocio no encontrado"
        )
    
    posts = db.query(Post).filter(Post.business_id == business_id).order_by(Post.created_at.desc()).all()
    return posts


@router.get("/{post_id}", response_model=PostResponse)
async def get_post(
    post_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Obtener un post específico"""
    
    post = db.query(Post).filter(Post.id == post_id).first()
    
    if not post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Post no encontrado"
        )
    
    # Verificar que el post pertenece a un negocio del usuario
    business = db.query(Business).filter(
        Business.id == post.business_id,
        Business.owner_id == current_user.id
    ).first()
    
    if not business:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permiso para ver este post"
        )
    
    return post


@router.delete("/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_post(
    post_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Eliminar un post"""
    
    post = db.query(Post).filter(Post.id == post_id).first()
    
    if not post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Post no encontrado"
        )
    
    # Verificar que el post pertenece a un negocio del usuario
    business = db.query(Business).filter(
        Business.id == post.business_id,
        Business.owner_id == current_user.id
    ).first()
    
    if not business:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permiso para eliminar este post"
        )
    
    db.delete(post)
    db.commit()
    
    return None
