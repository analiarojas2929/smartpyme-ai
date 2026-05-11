# 🚀 SmartPyme AI

> **Plataforma IA para Emprendimientos Locales** - Genera contenido automático para redes sociales, gestiona productos y potencia tu negocio con Inteligencia Artificial.

![Python](https://img.shields.io/badge/Python-3.11+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-green.svg)
![React](https://img.shields.io/badge/React-18.2+-61DAFB.svg)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-316192.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

---

## 📋 Descripción

**SmartPyme AI** es una plataforma SaaS diseñada para pequeñas y medianas empresas (Pymes) en Chile que necesitan:

✨ **Generar contenido atractivo** para Instagram y Facebook con IA  
📸 **Crear publicaciones profesionales** con texto optimizado, emojis y hashtags  
📦 **Gestionar productos** y catálogos digitales  
💰 **Optimizar ventas** con recomendaciones inteligentes  
🤖 **Automatizar respuestas** para clientes  

### ¿Por qué SmartPyme AI?

Miles de emprendedores en Chile no tienen tiempo ni conocimientos para:
- Diseñar contenido profesional
- Escribir textos persuasivos
- Gestionar redes sociales eficientemente
- Analizar datos de ventas

**SmartPyme AI lo resuelve con Inteligencia Artificial.**

---

## 🎯 Funcionalidades Principales

### ✅ MVP Implementado (Fase 1)

- ✔️ **Sistema de Autenticación** (JWT, registro, login)
- ✔️ **Gestión de Negocios** (crear, editar, eliminar emprendimientos)
- ✔️ **Generador de Posts con IA** (OpenAI GPT-4 & Google Gemini)
  - Textos optimizados para redes sociales
  - Hashtags relevantes automáticos
  - Múltiples tonos (amigable, profesional, juvenil, elegante)
  - Soporte para Instagram, Facebook o ambos
- ✔️ **Gestión de Productos** (catálogo, precios, stock)
- ✔️ **Dashboard Inteligente** con estadísticas

### 🚧 Próximas Funcionalidades (Roadmap)

- [ ] **Generador de Imágenes IA** (DALL-E, Stable Diffusion)
- [ ] **Chatbot para WhatsApp** (respuestas automáticas)
- [ ] **Predicción de Ventas** (Machine Learning)
- [ ] **Análisis de Sentimientos** en comentarios
- [ ] **Generador de Menús Digitales**
- [ ] **Sistema de Planes** (Básico, Pro, Premium)
- [ ] **Exportación de Posts** en formatos listos para publicar

---

## 🛠️ Stack Tecnológico

### Backend
- **FastAPI** - Framework web moderno y rápido
- **SQLAlchemy** - ORM para PostgreSQL
- **PostgreSQL** - Base de datos relacional
- **OpenAI API** - GPT-4 para generación de texto
- **Google Gemini API** - IA alternativa
- **JWT** - Autenticación segura
- **Docker** - Contenedorización

### Frontend
- **React 18** - Biblioteca UI
- **Vite** - Build tool ultra rápido
- **TailwindCSS** - Framework CSS utility-first
- **Zustand** - State management ligero
- **React Router** - Navegación
- **Axios** - Cliente HTTP
- **React Hot Toast** - Notificaciones
- **Lucide React** - Iconos modernos

### DevOps
- **Docker Compose** - Orquestación de servicios
- **PostgreSQL Container** - Base de datos
- **Uvicorn** - Servidor ASGI

---

## 🚀 Instalación y Configuración

### Requisitos Previos

- **Python 3.11+**
- **Node.js 18+**
- **Docker & Docker Compose** (recomendado)
- **PostgreSQL 15+** (si no usas Docker)

### 1️⃣ Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/smartpyme-ai.git
cd smartpyme-ai
```

### 2️⃣ Configurar Variables de Entorno

#### Backend

```bash
cd backend
cp .env.example .env
```

Edita `backend/.env` con tus credenciales:

```env
# Base de datos
DATABASE_URL=postgresql://smartpyme:smartpyme123@localhost:5432/smartpyme_db

# Seguridad
SECRET_KEY=tu-clave-secreta-super-segura
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# APIs de IA
OPENAI_API_KEY=sk-tu-api-key-de-openai
GEMINI_API_KEY=tu-api-key-de-gemini

# Servidor
BACKEND_HOST=0.0.0.0
BACKEND_PORT=8000
FRONTEND_URL=http://localhost:5173
ENVIRONMENT=development
```

#### Frontend

```bash
cd frontend
cp .env.example .env
```

Edita `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000
```

### 3️⃣ Opción A: Usar Docker (Recomendado)

```bash
# En la raíz del proyecto
docker-compose up -d
```

Esto levantará:
- **PostgreSQL** en `localhost:5432`
- **Backend FastAPI** en `http://localhost:8000`

La base de datos se creará automáticamente.

### 3️⃣ Opción B: Instalación Manual

#### Backend

```bash
cd backend

# Crear entorno virtual
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Ejecutar servidor
uvicorn app.main:app --reload
```

Backend disponible en: `http://localhost:8000`  
Documentación API: `http://localhost:8000/docs`

#### Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev
```

Frontend disponible en: `http://localhost:5173`

---

## 📖 Uso de la Plataforma

### 1. Registro e Inicio de Sesión

1. Accede a `http://localhost:5173/register`
2. Crea tu cuenta con email y contraseña
3. Inicia sesión en `http://localhost:5173/login`

### 2. Crear tu Primer Negocio

1. Ve a **"Mis Negocios"**
2. Click en **"Nuevo Negocio"**
3. Completa la información:
   - Nombre del negocio
   - Tipo (comida rápida, peluquería, tienda, etc.)
   - Datos de contacto
   - Opciones de delivery

### 3. Generar Posts con IA

1. Ve a **"Generar Posts"**
2. Selecciona tu negocio
3. Escribe qué quieres publicar:
   ```
   Ejemplo: "Promo de hamburguesa italiana a $5.000 con delivery gratis"
   ```
4. Elige el tono (amigable, profesional, juvenil, elegante)
5. Selecciona la plataforma (Instagram, Facebook o ambos)
6. Click en **"Generar Post"**
7. ¡La IA creará contenido optimizado con emojis y hashtags!
8. Copia o guarda el post generado

### 4. Gestionar Productos

1. Ve a **"Productos"**
2. Selecciona un negocio
3. Agrega productos con:
   - Nombre y descripción
   - Precio
   - Stock
   - Categoría

---

## 📁 Estructura del Proyecto

```
smartpyme-ai/
├── backend/
│   ├── app/
│   │   ├── api/              # Endpoints de la API
│   │   │   ├── auth.py       # Autenticación
│   │   │   ├── businesses.py # Gestión de negocios
│   │   │   ├── posts.py      # Posts con IA
│   │   │   └── products.py   # Productos
│   │   ├── core/             # Configuración core
│   │   │   ├── config.py     # Settings
│   │   │   └── security.py   # JWT, passwords
│   │   ├── db/               # Base de datos
│   │   │   └── session.py    # SQLAlchemy session
│   │   ├── models/           # Modelos SQLAlchemy
│   │   │   ├── user.py
│   │   │   ├── business.py
│   │   │   ├── post.py
│   │   │   └── product.py
│   │   ├── schemas/          # Pydantic schemas
│   │   ├── services/         # Lógica de negocio
│   │   │   ├── ai_service.py     # OpenAI
│   │   │   └── gemini_service.py # Gemini
│   │   └── main.py           # App FastAPI
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/       # Componentes React
│   │   │   └── Layout.jsx
│   │   ├── pages/            # Páginas
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Businesses.jsx
│   │   │   ├── PostGenerator.jsx
│   │   │   └── Products.jsx
│   │   ├── services/         # API clients
│   │   │   ├── api.js
│   │   │   └── services.js
│   │   ├── store/            # Estado global
│   │   │   └── authStore.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
├── docker-compose.yml
├── .gitignore
├── .env.example
└── README.md
```

---

## 🔌 API Endpoints

### Autenticación

```
POST   /api/auth/register    # Registrar usuario
POST   /api/auth/login       # Iniciar sesión
GET    /api/auth/me          # Obtener usuario actual
```

### Negocios

```
GET    /api/businesses       # Listar negocios del usuario
POST   /api/businesses       # Crear negocio
GET    /api/businesses/{id}  # Obtener negocio
PUT    /api/businesses/{id}  # Actualizar negocio
DELETE /api/businesses/{id}  # Eliminar negocio
```

### Posts IA

```
POST   /api/posts/generate              # Generar post con IA
POST   /api/posts                       # Guardar post
GET    /api/posts/business/{business_id} # Listar posts de negocio
GET    /api/posts/{id}                  # Obtener post
DELETE /api/posts/{id}                  # Eliminar post
```

### Productos

```
POST   /api/products                       # Crear producto
GET    /api/products/business/{business_id} # Listar productos
GET    /api/products/{id}                  # Obtener producto
PUT    /api/products/{id}                  # Actualizar producto
DELETE /api/products/{id}                  # Eliminar producto
```

Documentación interactiva: `http://localhost:8000/docs`

---

## 💡 Modelo de Negocio SaaS

### Planes Propuestos

| Plan | Precio Mensual | Posts IA | Negocios | Productos | Soporte |
|------|----------------|----------|----------|-----------|---------|
| **Básico** | $4.990 CLP | 50 posts/mes | 1 negocio | 20 productos | Email |
| **Pro** | $9.990 CLP | 200 posts/mes | 3 negocios | Ilimitados | Email + Chat |
| **Premium** | $19.990 CLP | Ilimitados | Ilimitados | Ilimitados | Prioritario |

---

## 🎨 Capturas de Pantalla

### Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### Generador de Posts IA
![Post Generator](docs/screenshots/post-generator.png)

### Gestión de Negocios
![Businesses](docs/screenshots/businesses.png)

---

## 🧪 Testing

### Backend

```bash
cd backend
pytest
```

### Frontend

```bash
cd frontend
npm run test
```

---

## 🚀 Deployment

### Backend (Railway, Render, Fly.io)

1. Conecta tu repositorio
2. Configura variables de entorno
3. Despliega automáticamente

### Frontend (Vercel, Netlify)

```bash
cd frontend
npm run build
```

Sube la carpeta `dist/` o conecta con Git.

### Docker en Producción

```bash
docker-compose -f docker-compose.prod.yml up -d
```

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama: `git checkout -b feature/nueva-funcionalidad`
3. Commit: `git commit -m 'Agrega nueva funcionalidad'`
4. Push: `git push origin feature/nueva-funcionalidad`
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

---

## 👨‍💻 Autor

**Tu Nombre**  
- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- LinkedIn: [Tu Perfil](https://linkedin.com/in/tu-perfil)
- Email: tu@email.com

---

## 🙏 Agradecimientos

- OpenAI por GPT-4 API
- Google por Gemini API
- Comunidad de FastAPI
- Comunidad de React

---

## 📞 Soporte

¿Problemas o preguntas?

- 📧 Email: soporte@smartpyme.ai
- 💬 Discord: [Únete al servidor](https://discord.gg/smartpyme)
- 📖 Docs: [docs.smartpyme.ai](https://docs.smartpyme.ai)

---

**⭐ Si te gusta el proyecto, dale una estrella en GitHub!**

---

## 📊 Roadmap Detallado

### Fase 1 ✅ (Completada)
- [x] Estructura backend FastAPI
- [x] Base de datos PostgreSQL
- [x] Autenticación JWT
- [x] Frontend React con TailwindCSS
- [x] Generador de posts con IA
- [x] Gestión de negocios y productos

### Fase 2 🚧 (En Desarrollo)
- [ ] Generador de imágenes IA
- [ ] Sistema de planes y pagos
- [ ] Analytics de posts
- [ ] Exportación de contenido

### Fase 3 🔮 (Planificado)
- [ ] Chatbot WhatsApp
- [ ] Predicción de ventas ML
- [ ] App móvil (React Native)
- [ ] Integración directa con Instagram/Facebook

---

**Hecho con ❤️ para emprendedores chilenos**
