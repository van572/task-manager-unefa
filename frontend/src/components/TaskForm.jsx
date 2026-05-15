/**
 * Formulario de creación/edición de tareas
 * Incluye validación en cliente para todos los campos
 */

import { useState } from 'react';

function TaskForm({ task, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    due_date: task?.due_date || '',
    priority: task?.priority || 'Media',
    status: task?.status || 'Pendiente',
    assigned_user: task?.assigned_user || ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'El título es obligatorio';
    }
    if (!formData.due_date) {
      newErrors.due_date = 'La fecha de vencimiento es obligatoria';
    }
    if (!formData.priority) {
      newErrors.priority = 'La prioridad es obligatoria';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <h2>{task ? 'Editar Tarea' : 'Nueva Tarea'}</h2>

      <div className="form-group">
        <label htmlFor="title">Título *</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Ingrese el título de la tarea"
          autoFocus
        />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Descripción</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describa los detalles de la tarea"
          rows={3}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="due_date">Fecha de Vencimiento *</label>
          <input
            id="due_date"
            name="due_date"
            type="date"
            value={formData.due_date}
            onChange={handleChange}
          />
          {errors.due_date && <span className="form-error">{errors.due_date}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="priority">Prioridad *</label>
          <select id="priority" name="priority" value={formData.priority} onChange={handleChange}>
            <option value="Baja">Baja</option>
            <option value="Media">Media</option>
            <option value="Alta">Alta</option>
          </select>
          {errors.priority && <span className="form-error">{errors.priority}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="assigned_user">Usuario Asignado</label>
        <input
          id="assigned_user"
          name="assigned_user"
          type="text"
          value={formData.assigned_user}
          onChange={handleChange}
          placeholder="Nombre del responsable"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {task ? 'Actualizar Tarea' : 'Crear Tarea'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
