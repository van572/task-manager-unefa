/**
 * Lista de tareas
 * Renderiza las tarjetas de tarea o estado vacío
 */

import TaskCard from './TaskCard';

function TaskList({ tasks, onEditTask, onDeleteTask, onStatusChange }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No hay tareas registradas.</p>
        <p>¡Comienza creando una nueva tarea!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={() => onEditTask(task)}
          onDelete={() => onDeleteTask(task.id)}
          onStatusChange={(newStatus) => onStatusChange(task.id, newStatus)}
        />
      ))}
    </div>
  );
}

export default TaskList;
