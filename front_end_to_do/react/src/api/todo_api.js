// src/api.js
import axios from 'axios';

const API_BASE = 'https://to-do-web-app-qwpq.onrender.com/todo';

// Fetch all todos
export const getTodos = async () => {
  try {
    const response = await axios.get(`${API_BASE}/get_todo`);
    return response.data;
  } catch (error) {
    throw new Error('API call failed: ' + error.message);
  }
};

// Add a new todo
export const addTodo = async (newTodo) => {
  if (!newTodo.trim()) {
    throw new Error('Todo content cannot be empty');
  }
  try {
    const response = await axios.post(`${API_BASE}/add_todo`, { content: newTodo });
    return response.data?.todo ?? response.data; // Return the created todo
  } catch (error) {
    throw new Error('Failed to add todo: ' + error.message);
  }
};

// Delete a todo by ID
export const deleteTodo = async (id) => {
  if (!id) throw new Error("Todo ID is required");
  await axios.delete(`${API_BASE}/delete/${id}`);
};
