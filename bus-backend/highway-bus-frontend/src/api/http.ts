import axios from "axios";
import { authStorage } from "../auth/authStorage";

// 1. Define base URL from environment variables or local fallback
const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8084/api";

export const http = axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json",
    },
});

/**
 * Request Interceptor
 * Automatically attaches the JWT 'Bearer' token to every outgoing request.
 */
http.interceptors.request.use(
    (config) => {
        const token = authStorage.getToken();
        if (token) {
            // Ensure the space between 'Bearer' and the token is preserved
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);


http.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error?.response?.status;

        if (status === 401) {
            authStorage.clearAll();
            if (!window.location.pathname.includes("/login")) {
                window.location.href = "/login";
            }
        }

        if (status === 403) {
            console.error("Access Denied: You do not have permission for this action.");
        }

        return Promise.reject(error);
    }
);