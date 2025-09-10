import axios from "axios";

const API_URL = "http://localhost:5000/api/budgets";

export const getBudgets = (token) =>
  axios.get(API_URL, { headers: { Authorization: `Bearer ${token}` } });

export const addBudget = (budget, token) =>
  axios.post(API_URL, budget, { headers: { Authorization: `Bearer ${token}` } });

export const updateBudget = (id, budget, token) =>
  axios.put(`${API_URL}/${id}`, budget, { headers: { Authorization: `Bearer ${token}` } });

export const deleteBudget = (id, token) =>
  axios.delete(`${API_URL}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
