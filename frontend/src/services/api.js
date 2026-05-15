/**
 * Servicio de API para comunicación con el backend
 * Centraliza las llamadas HTTP relacionadas con tareas
 * Usa VITE_API_URL para entornos de producción (Render)
 */

import axios from 'axios';

// En producción (build), usa la variable de entorno VITE_API_URL.
// En desarrollo, Vite redirige /api mediante proxy configurado en vite.config.js
const BASE_URL = import.meta.env.PROD
  ? (import.meta.env.VITE_API_URL || '')
  : '';

const API_URL = `${BASE_URL}/api/tasks`;

// Obtener tareas con filtros opcionales
export const getTasks = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.status) params.append('status', filters.status);
  if (filters.search) params.append('search', filters.search);
  const queryString = params.toString();
  const response = await axios.get(`${API_URL}${queryString ? `?${queryString}` : ''}`);
  return response.data;
};

// Crear una nueva tarea
export const createTask = async (task) => {
  const response = await axios.post(API_URL, task);
  return response.data;
};

// Actualizar una tarea existente
export const updateTask = async (id, data) => {
  const response = await axios.patch(`${API_URL}/${id}`, data);
  return response.data;
};

// Eliminar una tarea
export const deleteTask = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
