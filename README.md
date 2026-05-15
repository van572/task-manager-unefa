# Sistema de Gestión de Tareas

Prototipo académico alfa para la UNEFA. Aplicación web full-stack para organizar flujos de trabajo diarios con operaciones CRUD completas.

## Tecnologías

| Capa       | Tecnología                        |
|------------|-----------------------------------|
| Frontend   | React 18 + Vite                   |
| Backend    | Node.js + Express                 |
| Base de datos | SQLite (sql.js - pure JS)     |

## Estructura del proyecto

```
task-manager/
├── backend/
│   ├── src/
│   │   ├── app.js              # Punto de entrada del servidor
│   │   ├── database/init.js    # Conexión y esquema SQLite
│   │   ├── models/Task.js      # Modelo CRUD de tareas
│   │   └── routes/tasks.js     # Endpoints RESTful
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx             # Componente principal
│   │   ├── components/
│   │   │   ├── Dashboard.jsx   # Vista general
│   │   │   ├── Filters.jsx     # Filtros dinámicos
│   │   │   ├── TaskCard.jsx    # Tarjeta de tarea
│   │   │   ├── TaskForm.jsx    # Formulario crear/editar
│   │   │   └── TaskList.jsx    # Lista de tareas
│   │   ├── services/api.js     # Servicio HTTP
│   │   └── styles/App.css      # Estilos responsive
│   └── package.json
└── README.md
```

## Instalación y ejecución

### Requisitos

- Node.js 18 o superior
- npm 9 o superior

### Backend

```bash
cd backend
npm install
npm run dev
```

El servidor se ejecuta en `http://localhost:3001`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

La aplicación se ejecuta en `http://localhost:5173`.

> El frontend incluye un proxy que redirige las llamadas `/api/*` al backend en desarrollo.
> En producción (build), usa la variable `VITE_API_URL` con la URL del backend desplegado.

## Despliegue en Render

Este proyecto está preparado para desplegarse en [Render](https://render.com) como dos servicios independientes usando `render.yaml`.

### Requisitos previos

1. Sube el proyecto a un repositorio en GitHub.
2. Crea una cuenta en [Render](https://render.com) (plan gratuito).

### Pasos

#### Opción A: Usando Blueprint (recomendado)

1. En Render, ve a **Dashboard > Blueprint > New Blueprint**.
2. Conecta tu repositorio de GitHub.
3. Render detectará automáticamente el `render.yaml` y creará ambos servicios.
4. **Importante:** Después del despliegue, actualiza las URLs en `render.yaml`:
   - `repo:` → URL de tu repositorio
   - `VITE_API_URL` → URL del backend (ej. `https://task-manager-api.onrender.com`)
   - `CORS_ORIGIN` → URL del frontend (ej. `https://task-manager-frontend.onrender.com`)

#### Opción B: Manual

**Backend (Web Service):**
1. **New Web Service** → Conecta tu repo
2. **Root Directory:** `backend`
3. **Build Command:** `npm install`
4. **Start Command:** `npm start`
5. **Plan:** Free
6. **Env vars:** `DB_PATH = /data/tasks.db`, `CORS_ORIGIN = <URL del frontend>`
7. Agrega un **Disk** de 1GB montado en `/data`

**Frontend (Static Site):**
1. **New Static Site** → Conecta tu repo
2. **Root Directory:** `frontend`
3. **Build Command:** `npm install && npm run build`
4. **Publish Directory:** `dist`
5. **Env vars:** `VITE_API_URL = <URL del backend>` (ej. `https://task-manager-api.onrender.com`)

### Notas

- La base de datos SQLite se persiste en un **Disk** de Render (1GB, plan gratuito incluido).
- Si no agregas un Disk, los datos se perderán al hacer nuevo deploy.
- Para Reset: borra el Disk desde el Dashboard de Render y redeployea.

## API REST

| Método | Endpoint             | Descripción                    |
|--------|----------------------|--------------------------------|
| GET    | /api/tasks           | Listar tareas (con filtros)    |
| GET    | /api/tasks/:id       | Obtener tarea por ID           |
| POST   | /api/tasks           | Crear nueva tarea              |
| PATCH  | /api/tasks/:id       | Actualizar campos de tarea     |
| DELETE | /api/tasks/:id       | Eliminar tarea                 |

### Filtros

- `?status=Pendiente` — filtrar por estado
- `?search=texto` — buscar en título o descripción

### Ejemplo de creación

```json
{
  "title": "Diseñar interfaz de usuario",
  "description": "Crear mockups en Figma",
  "due_date": "2026-06-01",
  "priority": "Alta",
  "assigned_user": "Josué Hernández"
}
```

## Funcionalidades

- Dashboard con lista completa de tareas
- Creación de tareas con formulario validado
- Edición inline del estado (Pendiente → En progreso → Completada)
- Edición completa de todos los campos vía modal
- Eliminación con confirmación
- Filtrado dinámico por estado
- Búsqueda por texto en título y descripción
- Diseño responsive adaptable a móviles
- Persistencia en SQLite
- API RESTful modular y escalable
