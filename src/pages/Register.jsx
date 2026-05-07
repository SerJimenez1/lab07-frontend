import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [success, setSuccess] = useState("");
    const { register } = useAuth();
    const navigate = useNavigate();

    const validate = () => {
        const newErrors = {};
        if (!username.trim() || username.length < 3)
            newErrors.username = "El usuario debe tener al menos 3 caracteres";
        if (!/\S+@\S+\.\S+/.test(email))
            newErrors.email = "Email inválido";
        if (password.length < 6)
            newErrors.password = "Mínimo 6 caracteres";
        if (password !== confirmPassword)
            newErrors.confirmPassword = "Las contraseñas no coinciden";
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
            await register(username, email, password);
            setSuccess("¡Registro exitoso! Redirigiendo...");
            setTimeout(() => navigate("/login"), 2000);
        } catch (error) {
            setServerError(error.response?.data?.message || "Error al registrarse");
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>📝 Crear Cuenta</h2>
                {serverError && <p style={styles.error}>{serverError}</p>}
                {success && <p style={styles.success}>{success}</p>}
                <form onSubmit={handleSubmit}>
                    <div style={styles.field}>
                        <label style={styles.label}>Usuario</label>
                        <input style={styles.input} type="text" value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Tu usuario" />
                        {errors.username && <p style={styles.error}>{errors.username}</p>}
                    </div>
                    <div style={styles.field}>
                        <label style={styles.label}>Email</label>
                        <input style={styles.input} type="email" value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Tu email" />
                        {errors.email && <p style={styles.error}>{errors.email}</p>}
                    </div>
                    <div style={styles.field}>
                        <label style={styles.label}>Contraseña</label>
                        <input style={styles.input} type="password" value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Tu contraseña" />
                        {errors.password && <p style={styles.error}>{errors.password}</p>}
                    </div>
                    <div style={styles.field}>
                        <label style={styles.label}>Confirmar Contraseña</label>
                        <input style={styles.input} type="password" value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Repite tu contraseña" />
                        {errors.confirmPassword && <p style={styles.error}>{errors.confirmPassword}</p>}
                    </div>
                    <button style={styles.button} type="submit">Registrarse</button>
                </form>
                <p style={styles.footer}>
                    ¿Ya tienes cuenta? <Link to="/login" style={styles.link}>Inicia sesión</Link>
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
    success: { color: "#4caf50", fontSize: "0.85rem", textAlign: "center" },
    footer: { color: "#a8b2d8", textAlign: "center", marginTop: "1rem" },
    link: { color: "#e94560" },
};

export default Register;