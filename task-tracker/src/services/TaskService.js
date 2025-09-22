//local storage key
const STORAGE_KEY = "tasks";

/**
 * TaskService - handle CRUD operations
 */
export const TaskService = {
  get: () => JSON.parse(localStorage.getItem(STORAGE_KEY)) || [],
  save: (tasks) => localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)),
  clear: () => localStorage.removeItem(STORAGE_KEY),
};
