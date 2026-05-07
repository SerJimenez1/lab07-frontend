import { useState, useEffect } from "react";
import { userService } from "../services/api";

const AdminPage = () => {
    const [content, setContent] = useState("");

    useEffect(() => {
        userService.getAdminBoard()
            .then((res) => setContent(res.data))
            .catch((err) => setContent("Acceso denegado. Se requiere rol Admin."));
    }, []);

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>👑 Página de Administrador</h2>
                <p style={styles.content}>{content}</p>
            </div>
        </div>
    );
};

const styles = {
    container: { display: "flex", justifyContent: "center", alignItems: "center",
        minHeight: "80vh", backgroundColor: "#0f3460" },
    card: { backgroundColor: "#16213e", padding: "2rem", borderRadius: "10px",
        width: "100%", maxWidth: "500px", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" },
    title: { color: "white", textAlign: "center" },
    content: { color: "#a8b2d8", textAlign: "center", fontSize: "1.2rem" },
};

export default AdminPage;