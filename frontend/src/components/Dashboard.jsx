/**
 * Dashboard principal
 * Muestra resumen de tareas y botón de creación
 */

import Filters from './Filters';
import TaskList from './TaskList';

function Dashboard({ tasks, filters, onFilterChange, onAddTask, onEditTask, onDeleteTask, onStatusChange }) {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Mis Tareas</h2>
        <button className="btn btn-primary" onClick={onAddTask}>
          + Añadir Nueva Tarea
        </button>
      </div>

      <Filters filters={filters} onFilterChange={onFilterChange} />

      <TaskList
        tasks={tasks}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
        onStatusChange={onStatusChange}
      />
    </div>
  );
}

export default Dashboard;
