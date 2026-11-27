# TaskFlow – Gestor de tareas

Aplicación web desarrollada como proyecto de la asignatura **Aplicaciones Web** de la Universidad Politécnica Salesiana. Permite gestionar tareas mediante una SPA (Single Page Application), una API REST y una base de datos en la nube.

## Tecnologías utilizadas

- **Frontend:** Vue 3, Vue Router y Vite.
- **Backend:** Node.js y Express.
- **API:** REST con operaciones CRUD.
- **Base de datos:** MongoDB Atlas.
- **ODM:** Mongoose.
- **Seguridad:** Helmet y CORS.
- **PWA:** Manifest y Service Worker.
- **Control de versiones:** Git y GitHub.

## Funcionalidades

- Crear nuevas tareas.
- Consultar tareas registradas.
- Editar tareas existentes.
- Eliminar tareas.
- Cambiar el estado de las tareas.
- Navegación entre vistas mediante Vue Router.
- Persistencia de información en MongoDB Atlas.
- Endpoint para comprobar el estado del servidor (`/api/health`).
- Instalación como aplicación PWA.

## Estructura del proyecto

```text
TaskFlow_U4/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   └── Tarea.js
│   ├── routes.js
│   ├── server.js
│   └── package.json
├── public/
├── src/
│   └── services/
│       └── tareasService.js
├── package.json
├── vite.config.js
└── README.md
```

## Requisitos

- Node.js.
- npm.
- Una cuenta y un clúster de MongoDB Atlas.

## Ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/miguelcalderon00/TaskFlow_U4.git
cd TaskFlow_U4
```

### 2. Instalar dependencias

```bash
npm install
npm install --prefix backend
```

### 3. Configurar variables de entorno

Crear un archivo `.env` dentro de la carpeta `backend/` con las siguientes variables:

```env
MONGODB_URI=tu_cadena_de_conexion
PORT=3000
FRONTEND_URL=http://localhost:5173
```

Reemplazar `tu_cadena_de_conexion` por la cadena de conexión privada de MongoDB Atlas.

**Importante:** No publicar archivos `.env`, contraseñas ni credenciales en GitHub.

### 4. Iniciar el backend

```bash
npm start --prefix backend
```

El servidor se ejecutará en el puerto 3000, después de establecer la conexión con MongoDB Atlas.

### 5. Iniciar el frontend

En otra terminal:

```bash
npm run dev
```

Abrir en el navegador la dirección:

```text
http://localhost:5173
```

## Construcción para producción

Para generar la versión optimizada del frontend:

```bash
npm run build
```

Los archivos compilados se generan en la carpeta `dist/`.

## Comprobación del servidor

El backend dispone de un endpoint para verificar su funcionamiento:

```text
http://localhost:3000/api/health
```

## Autor

Proyecto académico desarrollado para la asignatura Aplicaciones Web.

**Repositorio:** https://github.com/miguelcalderon00/TaskFlow_U4