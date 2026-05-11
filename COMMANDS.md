# 🛠️ SmartPyme AI - Comandos Útiles

## 🐳 Docker

### Iniciar todo el stack
```bash
docker-compose up -d
```

### Ver logs
```bash
docker-compose logs -f
docker-compose logs backend
docker-compose logs db
```

### Detener servicios
```bash
docker-compose down
```

### Reiniciar servicios
```bash
docker-compose restart
```

### Eliminar todo (incluyendo volúmenes)
```bash
docker-compose down -v
```

### Acceder al contenedor
```bash
docker-compose exec backend bash
docker-compose exec db psql -U smartpyme -d smartpyme_db
```

---

## 🐍 Backend

### Activar entorno virtual
```bash
# Windows PowerShell
cd backend
.\venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

### Instalar dependencias
```bash
pip install -r requirements.txt
```

### Ejecutar servidor
```bash
uvicorn app.main:app --reload
```

### Ejecutar con hot reload
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Inicializar base de datos
```bash
python init_db.py
```

### Crear migración (Alembic)
```bash
alembic revision --autogenerate -m "descripcion"
alembic upgrade head
```

### Tests
```bash
pytest
pytest -v
pytest --cov=app
```

---

## ⚛️ Frontend

### Instalar dependencias
```bash
cd frontend
npm install
```

### Desarrollo
```bash
npm run dev
```

### Build producción
```bash
npm run build
```

### Preview build
```bash
npm run preview
```

### Linting
```bash
npm run lint
```

---

## 🗄️ PostgreSQL

### Conectar a la base de datos
```bash
# Con Docker
docker-compose exec db psql -U smartpyme -d smartpyme_db

# Local
psql -U smartpyme -d smartpyme_db
```

### Comandos útiles en psql
```sql
-- Listar tablas
\dt

-- Describir tabla
\d users

-- Ver todos los usuarios
SELECT * FROM users;

-- Ver negocios
SELECT * FROM businesses;

-- Ver posts
SELECT * FROM posts;

-- Salir
\q
```

### Backup
```bash
docker-compose exec db pg_dump -U smartpyme smartpyme_db > backup.sql
```

### Restore
```bash
docker-compose exec -T db psql -U smartpyme smartpyme_db < backup.sql
```

---

## 🔧 Git

### Inicializar repositorio
```bash
git init
git add .
git commit -m "Initial commit: SmartPyme AI"
```

### Conectar con GitHub
```bash
git remote add origin https://github.com/tu-usuario/smartpyme-ai.git
git branch -M main
git push -u origin main
```

### Crear rama nueva
```bash
git checkout -b feature/nueva-funcionalidad
```

### Commit y push
```bash
git add .
git commit -m "Agrega nueva funcionalidad"
git push origin feature/nueva-funcionalidad
```

---

## 🧪 Testing

### Backend
```bash
cd backend
pytest
pytest -v --cov=app
```

### Frontend
```bash
cd frontend
npm run test
```

---

## 🚀 Deploy

### Vercel (Frontend)
```bash
cd frontend
npm run build
vercel --prod
```

### Railway (Backend)
```bash
# Conectar repositorio en railway.app
# Agregar variables de entorno
# Deploy automático
```

### Render (Backend)
```bash
# Crear nuevo Web Service
# Conectar repositorio
# Build: pip install -r requirements.txt
# Start: uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

---

## 📊 Monitoreo

### Ver uso de recursos
```bash
docker stats
```

### Ver logs en tiempo real
```bash
docker-compose logs -f backend
```

### Healthcheck
```bash
curl http://localhost:8000/health
```

---

## 🔐 Seguridad

### Generar SECRET_KEY nueva
```python
import secrets
print(secrets.token_urlsafe(32))
```

### Actualizar contraseña de usuario
```python
from app.core.security import get_password_hash
print(get_password_hash("nueva_password"))
```

---

## 📦 Gestión de Dependencias

### Actualizar requirements.txt
```bash
pip freeze > requirements.txt
```

### Actualizar package.json
```bash
npm update
```

### Ver dependencias desactualizadas
```bash
pip list --outdated
npm outdated
```

---

## 🐛 Debug

### Ver variables de entorno
```bash
# Backend
docker-compose exec backend env

# Frontend
npm run dev -- --debug
```

### Limpiar caché
```bash
# Python
find . -type d -name __pycache__ -exec rm -r {} +

# Node
rm -rf node_modules package-lock.json
npm install
```

---

## 🎨 Desarrollo

### Formatear código Python
```bash
black app/
isort app/
```

### Formatear código JavaScript
```bash
npx prettier --write src/
```

---

## 📱 Accesos Rápidos

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **PostgreSQL**: localhost:5432

---

## 🆘 Troubleshooting

### Puerto ocupado
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8000 | xargs kill -9
```

### Permisos Docker (Linux)
```bash
sudo usermod -aG docker $USER
newgrp docker
```

### Reinstalar todo
```bash
# Backend
rm -rf venv
python -m venv venv
pip install -r requirements.txt

# Frontend
rm -rf node_modules package-lock.json
npm install
```

---

**💡 Tip**: Guarda este archivo en tus favoritos para consulta rápida
