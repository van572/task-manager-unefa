/**
 * Modelo de Tarea
 * Encapsula las operaciones CRUD sobre la tabla tasks usando sql.js
 */

const { getDatabase, saveDatabase } = require('../database/init');

/**
 * Convierte un resultado de sql.js (array de objetos) a un arreglo limpio
 */
function parseResult(stmt) {
  const results = [];
  while (stmt.step()) {
    const row = stmt.getAsObject();
    results.push(row);
  }
  stmt.free();
  return results;
}

function parseFirst(stmt) {
  const rows = parseResult(stmt);
  return rows.length > 0 ? rows[0] : null;
}

class Task {
  // Obtener todas las tareas con filtros opcionales
  static getAll(filters = {}) {
    const db = getDatabase();
    let sql = 'SELECT * FROM tasks WHERE 1=1';
    const params = [];

    if (filters.status) {
      sql += ' AND status = ?';
      params.push(filters.status);
    }

    if (filters.search) {
      sql += ' AND (title LIKE ? OR description LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    sql += ' ORDER BY created_at DESC';
    const stmt = db.prepare(sql);
    stmt.bind(params);
    return parseResult(stmt);
  }

  // Obtener una tarea por su ID
  static getById(id) {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
    stmt.bind([id]);
    return parseFirst(stmt);
  }

  // Crear una nueva tarea
  static create(data) {
    const db = getDatabase();
    db.run(
      `INSERT INTO tasks (title, description, due_date, priority, status, assigned_user)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.title,
        data.description || '',
        data.due_date,
        data.priority,
        data.status || 'Pendiente',
        data.assigned_user || ''
      ]
    );
    const result = db.exec("SELECT last_insert_rowid() as id");
    const id = Number(result[0].values[0][0]);
    saveDatabase();

    return this.getById(id);
  }

  // Actualizar campos específicos de una tarea
  static update(id, data) {
    const db = getDatabase();
    const fields = [];
    const params = [];

    if (data.title !== undefined) { fields.push('title = ?'); params.push(data.title); }
    if (data.description !== undefined) { fields.push('description = ?'); params.push(data.description); }
    if (data.due_date !== undefined) { fields.push('due_date = ?'); params.push(data.due_date); }
    if (data.priority !== undefined) { fields.push('priority = ?'); params.push(data.priority); }
    if (data.status !== undefined) { fields.push('status = ?'); params.push(data.status); }
    if (data.assigned_user !== undefined) { fields.push('assigned_user = ?'); params.push(data.assigned_user); }

    if (fields.length === 0) return this.getById(id);

    fields.push("updated_at = datetime('now', 'localtime')");
    params.push(id);

    db.run(`UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`, params);
    saveDatabase();
    return this.getById(id);
  }

  // Eliminar una tarea
  static delete(id) {
    const db = getDatabase();
    const result = db.run('DELETE FROM tasks WHERE id = ?', [id]);
    saveDatabase();
    return { changes: result };
  }
}

module.exports = Task;
