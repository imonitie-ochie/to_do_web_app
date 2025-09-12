
// src/api/user_api.js
import axios from "axios";

const BASE_URL = "https://to-do-web-app-qwpq.onrender.com/user";
// 👆 adjust to match your Express routes (example: /users/signup, /users/login)


// 🔹 Signup (register user)
export const signupUser = async (userData) => {
  const res = await axios.post(`${BASE_URL}/signup`, userData);
  return res.data;
};

// 🔹 Login
export const loginUser = async (userData) => {
  const res = await axios.post(`${BASE_URL}/login`, userData);
  return res.data;
};

// 🔹 Get all users
export const getAllUsers = async () => {
  const res = await axios.get(`${BASE_URL}`);
  return res.data;
};

// 🔹 Get single user
export const getUser = async (id) => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
};

// 🔹 Update user
export const updateUser = async (id, updates) => {
  const res = await axios.put(`${BASE_URL}/${id}`, updates);
  return res.data;
};

// 🔹 Delete user
export const deleteUser = async (id) => {
  const res = await axios.delete(`${BASE_URL}/${id}`);
  return res.data;
};
