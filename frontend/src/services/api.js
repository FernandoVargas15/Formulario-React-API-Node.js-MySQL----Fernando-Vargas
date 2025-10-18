import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3001/api",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const data = err?.response?.data;
    const mensaje =
      data?.errores?.join(", ") ||
      data?.message ||
      data?.error ||
      "Error de comunicación con el servidor";
    return Promise.reject({ ...err, mensaje });
  }
);

export default api;
