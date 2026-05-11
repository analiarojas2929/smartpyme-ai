from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.db.session import engine, Base
from app.models import user, business, post, product, order  # noqa: importar modelos para crear tablas
from app.api import auth, businesses, posts, products, orders

# Crear tablas en la base de datos
Base.metadata.create_all(bind=engine)

# Crear aplicación FastAPI
app = FastAPI(
    title="SmartPyme AI",
    description="Plataforma IA para Emprendimientos Locales - Genera contenido automático para redes sociales",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir routers de la API
app.include_router(auth.router, prefix="/api/auth", tags=["Autenticación"])
app.include_router(businesses.router, prefix="/api/businesses", tags=["Negocios"])
app.include_router(posts.router, prefix="/api/posts", tags=["Posts"])
app.include_router(products.router, prefix="/api/products", tags=["Productos"])
app.include_router(orders.router, prefix="/api/orders", tags=["Pedidos"])


@app.get("/")
async def root():
    """Endpoint raíz"""
    return {
        "message": "SmartPyme AI - API v1.0",
        "description": "Plataforma IA para Emprendimientos Locales",
        "docs": "/docs",
        "status": "online"
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "version": "1.0.0"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=settings.BACKEND_HOST,
        port=settings.BACKEND_PORT,
        reload=True
    )
