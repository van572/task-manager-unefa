/**
 * Inicialización de la base de datos SQLite (sql.js)
 * sql.js es una implementación pura en JavaScript sin dependencias nativas
 */

const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

// Usa DB_PATH del entorno si existe (Render Disk), o la ruta local por defecto
const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', '..', 'tasks.db');
let db = null;

// Inicializa la base de datos (debe llamarse antes de usarla)
async function initializeDatabase() {
  const SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    const buffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
  }

  db.run('PRAGMA foreign_keys = ON');
  createSchema();

  // Guardar cambios en disco
  saveDatabase();
  return db;
}

function getDatabase() {
  if (!db) {
    throw new Error('Base de datos no inicializada. Llama a initializeDatabase() primero.');
  }
  return db;
}

// Persiste la base de datos en disco
function saveDatabase() {
  if (db) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(DB_PATH, buffer);
  }
}

// Crea la tabla de tareas si no existe
function createSchema() {
  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      due_date TEXT NOT NULL,
      priority TEXT NOT NULL CHECK(priority IN ('Baja', 'Media', 'Alta')),
      status TEXT NOT NULL DEFAULT 'Pendiente' CHECK(status IN ('Pendiente', 'En progreso', 'Completada')),
      assigned_user TEXT DEFAULT '',
      created_at DATETIME DEFAULT (datetime('now', 'localtime')),
      updated_at DATETIME DEFAULT (datetime('now', 'localtime'))
    )
  `);
}

module.exports = { initializeDatabase, getDatabase, saveDatabase };
