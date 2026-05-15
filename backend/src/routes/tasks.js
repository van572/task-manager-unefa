/**
 * Rutas para el CRUD de tareas
 * Define los endpoints RESTful del API
 */

const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET /api/tasks - Listar tareas con filtros opcionales
router.get('/', (req, res) => {
  try {
    const { status, search } = req.query;
    const tasks = Task.getAll({ status, search });
    res.json(tasks);
  } catch (error) {
    console.error('Error al obtener tareas:', error);
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
});

// GET /api/tasks/:id - Obtener una tarea por ID
router.get('/:id', (req, res) => {
  try {
    const task = Task.getById(parseInt(req.params.id));
    if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });
    res.json(task);
  } catch (error) {
    console.error('Error al obtener tarea:', error);
    res.status(500).json({ error: 'Error al obtener la tarea' });
  }
});

// POST /api/tasks - Crear una nueva tarea
router.post('/', (req, res) => {
  try {
    const { title, description, due_date, priority, assigned_user } = req.body;

    // Validar campos obligatorios
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'El título es obligatorio' });
    }
    if (!due_date) {
      return res.status(400).json({ error: 'La fecha de vencimiento es obligatoria' });
    }
    if (!priority) {
      return res.status(400).json({ error: 'La prioridad es obligatoria' });
    }

    const validPriorities = ['Baja', 'Media', 'Alta'];
    if (!validPriorities.includes(priority)) {
      return res.status(400).json({ error: 'Prioridad inválida. Use: Baja, Media, Alta' });
    }

    const task = Task.create({
      title: title.trim(),
      description: description || '',
      due_date,
      priority,
      assigned_user: assigned_user || ''
    });
    res.status(201).json(task);
  } catch (error) {
    console.error('Error al crear tarea:', error);
    res.status(500).json({ error: 'Error al crear tarea' });
  }
});

// PATCH /api/tasks/:id - Actualizar parcialmente una tarea
router.patch('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const existing = Task.getById(id);
    if (!existing) return res.status(404).json({ error: 'Tarea no encontrada' });

    const task = Task.update(id, req.body);
    res.json(task);
  } catch (error) {
    console.error('Error al actualizar tarea:', error);
    res.status(500).json({ error: 'Error al actualizar tarea' });
  }
});

// DELETE /api/tasks/:id - Eliminar una tarea
router.delete('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const existing = Task.getById(id);
    if (!existing) return res.status(404).json({ error: 'Tarea no encontrada' });

    Task.delete(id);
    res.json({ message: 'Tarea eliminada correctamente' });
  } catch (error) {
    console.error('Error al eliminar tarea:', error);
    res.status(500).json({ error: 'Error al eliminar tarea' });
  }
});

module.exports = router;
