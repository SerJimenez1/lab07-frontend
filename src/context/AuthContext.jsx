import { createContext, useContext, useState } from "react";
import { authService } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [accessToken, setAccessToken] = useState(null);

    const login = async (username, password) => {
        const response = await authService.signin({ username, password });
        const data = response.data;

        // Guarda accessToken en memoria (state)
        setAccessToken(data.accessToken);
        sessionStorage.setItem("accessToken", data.accessToken);

        // Guarda refreshToken en localStorage
        localStorage.setItem("refreshToken", data.refreshToken);

        // Guarda info del usuario
        setUser({
            id: data.id,
            username: data.username,
            email: data.email,
            roles: data.roles,
        });

        return data;
    };

    const logout = async () => {
        try {
            if (user?.id) {
                await authService.signout(user.id);
            }
        } catch (error) {
            console.error("Error al cerrar sesión:", error);
        } finally {
            // Limpia todo
            setUser(null);
            setAccessToken(null);
            localStorage.removeItem("refreshToken");
            sessionStorage.removeItem("accessToken");
        }
    };

    const register = async (username, email, password, roles) => {
        const response = await authService.signup({ username, email, password, roles });
        return response.data;
    };

    return (
        <AuthContext.Provider value={{ user, accessToken, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);