// src/services/productService.js
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.warungkasir.com/v1';

export const productService = {
  getAll: async () => {
    const res = await axios.get(`${API_URL}/products`);
    return res.data;
  },
  create: async (data) => {
    const res = await axios.post(`${API_URL}/products`, data);
    return res.data;
  },
  delete: async (id) => {
    const res = await axios.delete(`${API_URL}/products/${id}`);
    return res.data;
  },
};