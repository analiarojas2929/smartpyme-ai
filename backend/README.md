# SmartPyme AI - Backend

API backend construida con FastAPI para la plataforma SmartPyme AI.

## Requisitos

- Python 3.11+
- PostgreSQL 15+
- OpenAI API Key (opcional)
- Gemini API Key (opcional)

## Instalación Rápida

```bash
# Crear entorno virtual
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales

# Inicializar base de datos con datos de ejemplo
python init_db.py

# Ejecutar servidor
uvicorn app.main:app --reload
```

## Ejecutar con Docker

```bash
# Desde la raíz del proyecto
docker-compose up backend
```

## Documentación API

Una vez el servidor esté corriendo:

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Estructura

```
backend/
├── app/
│   ├── api/          # Endpoints
│   ├── core/         # Configuración
│   ├── db/           # Database
│   ├── models/       # SQLAlchemy models
│   ├── schemas/      # Pydantic schemas
│   ├── services/     # Business logic
│   └── main.py       # FastAPI app
├── requirements.txt
├── Dockerfile
└── init_db.py
```

## Testing

```bash
pytest
```

## Endpoints Principales

- `POST /api/auth/register` - Registro
- `POST /api/auth/login` - Login
- `GET /api/businesses` - Listar negocios
- `POST /api/posts/generate` - Generar post con IA

Ver documentación completa en `/docs`
