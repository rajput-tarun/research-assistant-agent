import axios from "axios";

// Read API base URL from Vite env with sensible default
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

export default apiClient;
