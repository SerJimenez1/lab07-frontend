import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    return (
        <nav style={styles.nav}>
            <div style={styles.brand}>
                <Link to="/" style={styles.brandLink}>🔐 JWT Auth</Link>
            </div>
            <div style={styles.links}>
                <Link to="/" style={styles.link}>Home</Link>

                {/* Links según rol */}
                {user && (
                    <Link to="/user" style={styles.link}>Usuario</Link>
                )}
                {user?.roles?.includes("ROLE_MODERATOR") && (
                    <Link to="/moderator" style={styles.link}>Moderador</Link>
                )}
                {user?.roles?.includes("ROLE_ADMIN") && (
                    <Link to="/admin" style={styles.link}>Admin</Link>
                )}

                {/* Links de sesión */}
                {!user ? (
                    <>
                        <Link to="/login" style={styles.link}>Login</Link>
                        <Link to="/register" style={styles.link}>Registro</Link>
                    </>
                ) : (
                    <button onClick={handleLogout} style={styles.button}>
                        Cerrar Sesión ({user.username})
                    </button>
                )}
            </div>
        </nav>
    );
};

const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#1a1a2e",
        color: "white",
        boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
    },
    brand: { fontSize: "1.5rem", fontWeight: "bold" },
    brandLink: { color: "#e94560", textDecoration: "none" },
    links: { display: "flex", gap: "1rem", alignItems: "center" },
    link: { color: "white", textDecoration: "none", padding: "0.5rem 1rem",
        borderRadius: "5px", transition: "background 0.3s",
        backgroundColor: "#16213e" },
    button: { backgroundColor: "#e94560", color: "white", border: "none",
        padding: "0.5rem 1rem", borderRadius: "5px", cursor: "pointer",
        fontSize: "0.9rem" },
};

export default Navbar;