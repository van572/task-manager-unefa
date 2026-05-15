/**
 * Tarjeta individual de tarea
 * Muestra los detalles y acciones disponibles
 */

const priorityColors = {
  'Baja': '#28a745',
  'Media': '#ffc107',
  'Alta': '#dc3545'
};

const statusColors = {
  'Pendiente': '#6c757d',
  'En progreso': '#007bff',
  'Completada': '#28a745'
};

function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString('es-ES', {
        year: 'numeric', month: 'short', day: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <span
          className="task-priority"
          style={{ backgroundColor: priorityColors[task.priority] || '#6c757d' }}
        >
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        <span className="task-due">
          <strong>Vence:</strong> {formatDate(task.due_date)}
        </span>
        {task.assigned_user && (
          <span className="task-user">
            <strong>Asignado a:</strong> {task.assigned_user}
          </span>
        )}
      </div>

      <div className="task-actions">
        <div className="task-status-group">
          {['Pendiente', 'En progreso', 'Completada'].map((status) => (
            <button
              key={status}
              className={`btn-status ${task.status === status ? 'active' : ''}`}
              style={task.status === status
                ? { backgroundColor: statusColors[status], borderColor: statusColors[status] }
                : {}
              }
              onClick={() => onStatusChange(status)}
              title={`Cambiar a ${status}`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="task-actions-buttons">
          <button className="btn btn-sm btn-edit" onClick={onEdit}>
            Editar
          </button>
          <button className="btn btn-sm btn-delete" onClick={onDelete}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
