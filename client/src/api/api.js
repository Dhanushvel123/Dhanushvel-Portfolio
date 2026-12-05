import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "";
const TOKEN_KEY = "portfolio_admin_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

// Uploaded images are stored as "/uploads/..." on the server.
export const assetUrl = (path) =>
  !path ? "" : path.startsWith("/uploads/") ? `${BASE}${path}` : path;

export const errorMessage = (err, fallback = "Something went wrong") =>
  err?.response?.data?.message || fallback;

const api = axios.create({ baseURL: `${BASE}/api` });

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const fetchProjects = () => api.get("/projects").then((r) => r.data);
export const fetchProfile = () => api.get("/profile").then((r) => r.data);
export const fetchSkills = () => api.get("/skills").then((r) => r.data);
export const fetchExperience = () => api.get("/experience").then((r) => r.data);
export const fetchEducation = () => api.get("/education").then((r) => r.data);

// Generic helpers for skills, experience and education: resource is "skills", "experience" or "education".
export const listItems = (resource) => api.get(`/${resource}`).then((r) => r.data);
export const createItem = (resource, data) => api.post(`/${resource}`, data).then((r) => r.data);
export const updateItem = (resource, id, data) => api.put(`/${resource}/${id}`, data).then((r) => r.data);
export const deleteItem = (resource, id) => api.delete(`/${resource}/${id}`).then((r) => r.data);
export const saveProfile = (data) => api.put("/profile", data).then((r) => r.data);

export const login = (credentials) => api.post("/auth/login", credentials).then((r) => r.data);
export const createProject = (data) => api.post("/projects", data).then((r) => r.data);
export const updateProject = (id, data) => api.put(`/projects/${id}`, data).then((r) => r.data);
export const deleteProject = (id) => api.delete(`/projects/${id}`).then((r) => r.data);
export const uploadImage = (file) => {
  const form = new FormData();
  form.append("image", file);
  return api.post("/upload", form).then((r) => r.data.url);
};

export default api;