import axios from "axios";

const API_URL = "http://localhost:5000/api/transactions";

export const getTransactions = (token) =>
  axios.get(API_URL, { headers: { Authorization: `Bearer ${token}` } });

export const addTransaction = (transaction, token) =>
  axios.post(API_URL, transaction, { headers: { Authorization: `Bearer ${token}` } });

export const updateTransaction = (id, transaction, token) =>
  axios.put(`${API_URL}/${id}`, transaction, { headers: { Authorization: `Bearer ${token}` } });

export const deleteTransaction = (id, token) =>
  axios.delete(`${API_URL}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
