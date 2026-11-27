
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

const conectarDB = require('./config/database');
const tareasRoutes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de seguridad
app.use(helmet());

// Configuración CORS
const origenesPermitidos = [
    'http://localhost:5173',
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: origenesPermitidos
}));

app.use(express.json());

// Comprobar el estado del servidor
app.get('/api/health', (req, res) => {
    res.status(200).json({
        estado: 'OK',
        mensaje: 'Servidor TaskFlow funcionando correctamente'
    });
});

// Ruta principal de la API
app.get('/api', (req, res) => {
    res.json({
        mensaje: 'API de Gestion de Tareas funcionando correctamente',
        estado: 'OK'
    });
});

// Rutas CRUD de tareas
app.use('/api/tareas', tareasRoutes);

// Servir archivos de Vue compilados
const carpetaFrontend = path.join(__dirname, '..', 'dist');

app.use(express.static(carpetaFrontend));

// Navegación de Vue Router
app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/')) {
        return next();
    }

    res.sendFile(path.join(carpetaFrontend, 'index.html'));
});

// Iniciar servidor después de conectar MongoDB
async function iniciarServidor() {
    try {
        await conectarDB();

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Servidor TaskFlow ejecutándose en el puerto ${PORT}`);
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error.message);
        process.exit(1);
    }
}

iniciarServidor();
