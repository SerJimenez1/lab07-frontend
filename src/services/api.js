import axios from "axios";

const API_URL = "https://lab07-backend-qgsh.onrender.com/api";

// Instancia de axios con la URL base
const api = axios.create({
    baseURL: API_URL,
});

// Interceptor para agregar el token a cada request
api.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("accessToken");
        if (token) {
            config.headers["x-access-token"] = token;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Interceptor para manejar token expirado automáticamente
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            const refreshToken = localStorage.getItem("refreshToken");

            if (refreshToken) {
                try {
                    const response = await axios.post(`${API_URL}/auth/refreshtoken`, {
                        refreshToken,
                    });

                    const newAccessToken = response.data.accessToken;
                    sessionStorage.setItem("accessToken", newAccessToken);

                    originalRequest.headers["x-access-token"] = newAccessToken;
                    return api(originalRequest);
                } catch (err) {
                    localStorage.removeItem("refreshToken");
                    sessionStorage.removeItem("accessToken");
                    window.location.href = "/login";
                }
            }
        }
        return Promise.reject(error);
    }
);

// Servicios de autenticación
export const authService = {
    signup: (data) => api.post("/auth/signup", data),
    signin: (data) => api.post("/auth/signin", data),
    signout: (userId) => api.post("/auth/signout", { userId }),
    refreshToken: (refreshToken) => api.post("/auth/refreshtoken", { refreshToken }),
};

// Servicios de usuario
export const userService = {
    getPublicContent: () => api.get("/test/all"),
    getUserBoard: () => api.get("/test/user"),
    getAdminBoard: () => api.get("/test/admin"),
    getModeratorBoard: () => api.get("/test/mod"),
};

export default api;