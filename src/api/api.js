import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const instance = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" }
});

// interceptor para agregar token
instance.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default {
  // Auth
  login: (usuario, passwordHash) => instance.post("/auth/login", { Usuario: usuario, PasswordHash: passwordHash }),

  // Usuarios
  getUsuarios: () => instance.get("/usuarios"),
  // Expedientes
  getExpedientes: () => instance.get("/expedientes"),
  getExpedienteById: id => instance.get(`/expedientes/${id}`),
  createExpediente: data => instance.post("/expedientes", data),
  updateExpedienteEstado: data => instance.put("/expedientes/estado", data),
  deleteExpediente: id => instance.delete(`/expedientes/${id}`),

  // Indicios
  createIndicio: data => instance.post("/indicios", data),
  getIndiciosByExpediente: id => instance.get(`/indicios/expediente/${id}`),
  updateIndicio: data => instance.put("/indicios", data),
  deleteIndicio: id => instance.delete(`/indicios/${id}`),

  // Historial
  createHistorial: data => instance.post("/historial", data),
  getHistorialByExpediente: id => instance.get(`/historial/expediente/${id}`),

  // helper: download CSV
  downloadCSV: (filename, csv) => {
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    return import("file-saver").then(({ saveAs }) => saveAs(blob, filename));
  }
};
