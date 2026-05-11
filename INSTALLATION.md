# SmartPyme AI - Guía de Instalación Rápida

## 🚀 Inicio Rápido con Docker (Recomendado)

### 1. Clonar repositorio
```bash
git clone https://github.com/tu-usuario/smartpyme-ai.git
cd smartpyme-ai
```

### 2. Configurar variables de entorno
```bash
# Copiar archivo de ejemplo
cp .env.example .env

# Editar .env y agregar tus API keys
# OPENAI_API_KEY=sk-tu-key-aqui
# GEMINI_API_KEY=tu-key-aqui
```

### 3. Levantar servicios
```bash
docker-compose up -d
```

### 4. Inicializar base de datos con datos de ejemplo
```bash
docker-compose exec backend python init_db.py
```

### 5. Acceder a la aplicación

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **Documentación API**: http://localhost:8000/docs

### 6. Credenciales de prueba

```
Email: demo@smartpyme.ai
Password: demo123
```

---

## 💻 Instalación Manual (Sin Docker)

### Backend

```bash
cd backend

# Crear entorno virtual
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Configurar .env
cp .env.example .env
# Editar DATABASE_URL y API keys

# Inicializar base de datos
python init_db.py

# Ejecutar servidor
uvicorn app.main:app --reload
```

Backend en: http://localhost:8000

### Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Configurar .env
cp .env.example .env

# Ejecutar servidor
npm run dev
```

Frontend en: http://localhost:5173

---

## 🔑 Obtener API Keys

### OpenAI
1. Ir a: https://platform.openai.com/api-keys
2. Crear nueva API key
3. Copiar y pegar en `.env` → `OPENAI_API_KEY`

### Google Gemini
1. Ir a: https://makersuite.google.com/app/apikey
2. Crear API key
3. Copiar y pegar en `.env` → `GEMINI_API_KEY`

> **Nota**: Las API keys son opcionales. Si no las configuras, el sistema generará contenido básico de ejemplo.

---

## ✅ Verificar Instalación

### Backend
```bash
curl http://localhost:8000/health
# Debería responder: {"status":"healthy","version":"1.0.0"}
```

### Frontend
Abrir navegador en http://localhost:5173

---

## 🐛 Solución de Problemas

### Error: Puerto 5432 en uso
```bash
# Detener PostgreSQL local
sudo service postgresql stop  # Linux
brew services stop postgresql  # macOS

# O cambiar puerto en docker-compose.yml
```

### Error: Puerto 8000 en uso
```bash
# Encontrar proceso
lsof -i :8000  # Linux/macOS
netstat -ano | findstr :8000  # Windows

# Matar proceso o cambiar puerto
```

### Error: Cannot connect to database
```bash
# Verificar que PostgreSQL esté corriendo
docker-compose ps

# Ver logs
docker-compose logs db
```

---

## 📚 Siguiente Paso

Lee el [README.md](README.md) completo para conocer todas las funcionalidades.

---

**¿Problemas?** Abre un issue en GitHub
