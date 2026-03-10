/**
 * Axios API instance
 * Pre-configured to call our backend at BASE_URL.
 * Automatically adds the auth token to every request.
 */

import axios from "axios";
import { BASE_URL } from "../constants";

// Create axios instance with base URL
export const api = axios.create({
    baseURL: BASE_URL,
    headers: { "Content-Type": "application/json" },
});

// Add token to every request (so backend knows who is logged in)
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
