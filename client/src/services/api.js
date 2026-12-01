import axios from "axios";

const api = axios.create({ baseURL: "/api" });

// Menyisipkan token login pada setiap permintaan
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("nf-token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// URL gambar dari CDN TMDB
export const img = (path, size = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

export default api;
