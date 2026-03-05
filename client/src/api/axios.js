import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
});

// Request interceptor — attach access token
api.interceptors.request.use((config) => {
    const tokens = JSON.parse(localStorage.getItem('tokens') || '{}');
    if (tokens.accessToken) {
        config.headers.Authorization = `Bearer ${tokens.accessToken}`;
    }
    return config;
});

// Response interceptor — handle 401 and auto-refresh
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && error.response?.data?.expired && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const tokens = JSON.parse(localStorage.getItem('tokens') || '{}');
                const { data } = await axios.post(`${API_URL}/auth/refresh`, {
                    refreshToken: tokens.refreshToken,
                });
                localStorage.setItem('tokens', JSON.stringify(data));
                originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
                return api(originalRequest);
            } catch {
                localStorage.removeItem('tokens');
                localStorage.removeItem('user');
                window.location.href = '/login';
                return Promise.reject(error);
            }
        }
        return Promise.reject(error);
    }
);

export default api;
