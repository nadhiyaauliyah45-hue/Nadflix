
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL
    ? `${API_URL.replace(/\/$/, "")}/api`
    : "/api"
});

// Menyisipkan token login pada setiap permintaan
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("nf-token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// URL gambar dari CDN TMDB
export const img = (path, size = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

export default api;
