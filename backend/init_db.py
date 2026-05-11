"""
Script para inicializar la base de datos con datos de ejemplo
"""
from app.db.session import SessionLocal, engine, Base
from app.models.user import User
from app.models.business import Business, BusinessType
from app.models.product import Product
from app.core.security import get_password_hash


def init_db():
    """Crear tablas e insertar datos de ejemplo"""
    
    # Crear todas las tablas
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    try:
        # Verificar si ya existe el usuario de ejemplo
        existing_user = db.query(User).filter(User.email == "demo@smartpyme.ai").first()
        
        if existing_user:
            print("✅ Base de datos ya inicializada")
            return
        
        # Crear usuario de ejemplo
        demo_user = User(
            email="demo@smartpyme.ai",
            hashed_password=get_password_hash("demo123"),  # Contraseña simple
            full_name="Usuario Demo",
            phone="+56912345678",
            is_active=True
        )
        
        db.add(demo_user)
        db.commit()
        db.refresh(demo_user)
        
        # Crear negocio de ejemplo
        demo_business = Business(
            name="Riko Riko",
            description="Comida rápida deliciosa y económica",
            business_type=BusinessType.COMIDA_RAPIDA,
            phone="+56987654321",
            address="Av. Principal 123, Santiago",
            instagram="@rikoriko",
            whatsapp="+56987654321",
            has_delivery=1,
            delivery_info="Delivery gratis sobre $10.000",
            owner_id=demo_user.id
        )
        
        db.add(demo_business)
        db.commit()
        db.refresh(demo_business)
        
        # Crear productos de ejemplo
        products = [
            Product(
                name="Hamburguesa Italiana",
                description="Deliciosa hamburguesa con tomate, palta y mayonesa casera",
                price=5000,
                stock=50,
                is_available=True,
                category="Hamburguesas",
                business_id=demo_business.id
            ),
            Product(
                name="Completo Italiano",
                description="Con tomate, palta y mayonesa",
                price=3000,
                stock=40,
                is_available=True,
                category="Completos",
                business_id=demo_business.id
            ),
            Product(
                name="Papas Fritas",
                description="Porción grande de papas fritas crujientes",
                price=2000,
                stock=100,
                is_available=True,
                category="Acompañamientos",
                business_id=demo_business.id
            ),
            Product(
                name="Bebida 500ml",
                description="Coca Cola, Fanta o Sprite",
                price=1500,
                stock=80,
                is_available=True,
                category="Bebidas",
                business_id=demo_business.id
            )
        ]
        
        for product in products:
            db.add(product)
        
        db.commit()
        
        print("✅ Base de datos inicializada con éxito!")
        print("\n📝 Credenciales de prueba:")
        print("   Email: demo@smartpyme.ai")
        print("   Password: demo123")
        print("\n🏪 Negocio de ejemplo: Riko Riko")
        print(f"   Productos creados: {len(products)}")
        
    except Exception as e:
        print(f"❌ Error al inicializar base de datos: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    print("🚀 Inicializando base de datos...")
    init_db()
