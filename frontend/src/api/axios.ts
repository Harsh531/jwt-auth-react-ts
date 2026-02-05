import axios from "axios";
import { clearAccessToken, getAccessToken, setAccessToken } from "../auth/authStore";

export const api = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true,
});


api.interceptors.request.use(config => {
    const token = getAccessToken();
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})

api.interceptors.response.use(response => response,
    async error => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const res = await api.get("/auth/refresh");
                const newAccessToken = res.data.accessToken;
                setAccessToken(newAccessToken);
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                clearAccessToken();
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }
    }
)