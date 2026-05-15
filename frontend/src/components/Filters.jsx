/**
 * Componente de filtros
 * Permite filtrar tareas por estado y buscar por texto
 */

function Filters({ filters, onFilterChange }) {
  const statuses = ['', 'Pendiente', 'En progreso', 'Completada'];

  return (
    <div className="filters">
      <div className="filter-group">
        <label htmlFor="statusFilter">Estado:</label>
        <select
          id="statusFilter"
          value={filters.status}
          onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s === '' ? 'Todas' : s}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="searchFilter">Buscar:</label>
        <input
          id="searchFilter"
          type="text"
          placeholder="Buscar por título o descripción..."
          value={filters.search}
          onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
        />
      </div>
    </div>
  );
}

export default Filters;
