import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const validate = () => {
        const newErrors = {};
        if (!username.trim()) newErrors.username = "El usuario es requerido";
        if (password.length < 6) newErrors.password = "Mínimo 6 caracteres";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        try {
            await login(username, password);
            navigate("/");
        } catch (error) {
            setServerError(error.response?.data?.message || "Error al iniciar sesión");
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>🔐 Iniciar Sesión</h2>
                {serverError && <p style={styles.error}>{serverError}</p>}
                <form onSubmit={handleSubmit}>
                    <div style={styles.field}>
                        <label style={styles.label}>Usuario</label>
                        <input
                            style={styles.input}
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Tu usuario"
                        />
                        {errors.username && <p style={styles.error}>{errors.username}</p>}
                    </div>
                    <div style={styles.field}>
                        <label style={styles.label}>Contraseña</label>
                        <input
                            style={styles.input}
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Tu contraseña"
                        />
                        {errors.password && <p style={styles.error}>{errors.password}</p>}
                    </div>
                    <button style={styles.button} type="submit">Ingresar</button>
                </form>
                <p style={styles.footer}>
                    ¿No tienes cuenta? <Link to="/register" style={styles.link}>Regístrate</Link>
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: { display: "flex", justifyContent: "center", alignItems: "center",
        minHeight: "80vh", backgroundColor: "#0f3460" },
    card: { backgroundColor: "#16213e", padding: "2rem", borderRadius: "10px",
        width: "100%", maxWidth: "400px", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" },
    title: { color: "white", textAlign: "center", marginBottom: "1.5rem" },
    field: { marginBottom: "1rem" },
    label: { color: "#a8b2d8", display: "block", marginBottom: "0.3rem" },
    input: { width: "100%", padding: "0.7rem", borderRadius: "5px",
        border: "1px solid #e94560", backgroundColor: "#1a1a2e",
        color: "white", fontSize: "1rem", boxSizing: "border-box" },
    button: { width: "100%", padding: "0.8rem", backgroundColor: "#e94560",
        color: "white", border: "none", borderRadius: "5px",
        fontSize: "1rem", cursor: "pointer", marginTop: "1rem" },
    error: { color: "#e94560", fontSize: "0.85rem", marginTop: "0.3rem" },
    footer: { color: "#a8b2d8", textAlign: "center", marginTop: "1rem" },
    link: { color: "#e94560" },
};

export default Login;