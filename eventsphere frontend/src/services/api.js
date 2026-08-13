import axios from "axios";
import { toast } from "react-toastify";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT Bearer Token to requests if available
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      const isAuthPath = window.location.pathname.startsWith("/login") || window.location.pathname.startsWith("/register");
      const currentToken = localStorage.getItem("token");

      if (currentToken) {
        // Clear expired / invalid token from storage
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("user");

        if (!isAuthPath) {
          toast.info("Your session has expired. Please sign in again.");
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

export const PAYMENT_API = axios.create({
  baseURL: "http://localhost:8081/api",
  headers: { "Content-Type": "application/json" },
});

export const CONTACT_API = axios.create({
  baseURL: "http://localhost:8082/api",
  headers: { "Content-Type": "application/json" },
});

export default API;