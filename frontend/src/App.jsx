/**
 * Componente principal de la aplicación
 * Gestiona el estado global de tareas, filtros y modales
 */

import { useState, useEffect, useCallback } from 'react';
import Dashboard from './components/Dashboard';
import TaskForm from './components/TaskForm';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ status: '', search: '' });

  // Cargar tareas según filtros actuales
  const loadTasks = useCallback(async () => {
    try {
      const data = await getTasks(filters);
      setTasks(data);
    } catch (err) {
      console.error('Error al cargar tareas:', err);
    }
  }, [filters]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleCreate = async (taskData) => {
    try {
      await createTask(taskData);
      setShowForm(false);
      loadTasks();
    } catch (err) {
      console.error('Error al crear tarea:', err);
    }
  };

  const handleUpdate = async (id, taskData) => {
    try {
      await updateTask(id, taskData);
      setEditingTask(null);
      setShowForm(false);
      loadTasks();
    } catch (err) {
      console.error('Error al actualizar tarea:', err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Está seguro de eliminar esta tarea?')) return;
    try {
      await deleteTask(id);
      loadTasks();
    } catch (err) {
      console.error('Error al eliminar tarea:', err);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateTask(id, { status: newStatus });
      loadTasks();
    } catch (err) {
      console.error('Error al cambiar estado:', err);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Gestión de Tareas</h1>
        <p className="app-subtitle">Sistema de Gestión de Tareas - UNEFA</p>
      </header>

      <main className="app-main">
        <Dashboard
          tasks={tasks}
          filters={filters}
          onFilterChange={setFilters}
          onAddTask={() => { setEditingTask(null); setShowForm(true); }}
          onEditTask={handleEdit}
          onDeleteTask={handleDelete}
          onStatusChange={handleStatusChange}
        />

        {showForm && (
          <div className="modal-overlay" onClick={handleCancelForm}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={handleCancelForm}>&times;</button>
              <TaskForm
                task={editingTask}
                onSubmit={editingTask
                  ? (data) => handleUpdate(editingTask.id, data)
                  : handleCreate
                }
                onCancel={handleCancelForm}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
