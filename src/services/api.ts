// Axios client for `/api/v1/*`. Cookies (better-auth session) are the
// auth mechanism — `withCredentials: true` lets the browser attach them
// cross-origin in dev (Vite on :3000 → backend on :8000 via proxy).
//
// No JWT/refresh logic: better-auth rotates session cookies server-side.

import axios from 'axios';
import { useAuthStore } from '@/store/authStore';

const api = axios.create({
    baseURL: '/api/v1',
    timeout: 15000,
    withCredentials: true,
});

// On 401 the session is gone (expired or revoked). Clear the in-memory
// store so ProtectedRoute bounces the user back to /login.
api.interceptors.response.use(
    (res) => res,
    (error) => {
        if (error?.response?.status === 401) {
            useAuthStore.getState().clear();
        }
        return Promise.reject(error);
    },
);

export default api;
