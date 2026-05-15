/**
 * Punto de entrada del servidor Express
 * Configura middlewares, inicializa DB y monta las rutas del API
 */

const express = require('express');
const cors = require('cors');
const { initializeDatabase } = require('./database/init');
const tasksRouter = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares globales
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*'
}));
app.use(express.json());

// Montar rutas del API
app.use('/api/tasks', tasksRouter);

// Endpoint de salud
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API de Gestión de Tareas funcionando' });
});

// Inicializar DB y luego iniciar servidor
async function start() {
  try {
    await initializeDatabase();
    console.log('[DB] Base de datos inicializada correctamente');

    app.listen(PORT, () => {
      console.log(`[Backend] Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('[Error] No se pudo iniciar el servidor:', err);
    process.exit(1);
  }
}

start();
