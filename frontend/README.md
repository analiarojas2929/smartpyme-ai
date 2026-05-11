# SmartPyme AI - Frontend

Aplicación web React para la plataforma SmartPyme AI.

## Requisitos

- Node.js 18+
- npm o yarn

## Instalación Rápida

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Asegúrate de que VITE_API_URL apunte al backend

# Ejecutar en modo desarrollo
npm run dev
```

La app estará disponible en: http://localhost:5173

## Build para Producción

```bash
npm run build
```

Los archivos optimizados estarán en `dist/`

## Estructura

```
frontend/
├── src/
│   ├── components/   # Componentes reutilizables
│   ├── pages/        # Páginas principales
│   ├── services/     # API clients
│   ├── store/        # Estado global (Zustand)
│   ├── App.jsx       # Router principal
│   └── main.jsx      # Entry point
├── public/
├── index.html
├── vite.config.js
└── tailwind.config.js
```

## Tecnologías

- **React 18** - UI Library
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Router** - Navegación
- **Zustand** - State management
- **Axios** - HTTP client
- **React Hot Toast** - Notificaciones
- **Lucide React** - Iconos

## Páginas

- `/login` - Inicio de sesión
- `/register` - Registro
- `/` - Dashboard
- `/businesses` - Gestión de negocios
- `/posts` - Generador de posts IA
- `/products` - Gestión de productos

## Estilos

El proyecto usa TailwindCSS con una paleta de colores naranja personalizada.

### Clases Utility Personalizadas

```jsx
// Botones
<button className="btn-primary">Primario</button>
<button className="btn-secondary">Secundario</button>

// Inputs
<input className="input-field" />

// Cards
<div className="card">...</div>
```

## Variables de Entorno

```env
VITE_API_URL=http://localhost:8000
```
