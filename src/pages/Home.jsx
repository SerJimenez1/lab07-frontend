import { useAuth } from "../context/AuthContext";

const Home = () => {
    const { user } = useAuth();

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h1 style={styles.title}>🏠 Bienvenido</h1>
                {user ? (
                    <>
                        <p style={styles.text}>Hola, <strong style={styles.highlight}>{user.username}</strong>!</p>
                        <p style={styles.text}>Email: {user.email}</p>
                        <div style={styles.roles}>
                            <p style={styles.label}>Tus roles:</p>
                            {user.roles.map((role, i) => (
                                <span key={i} style={styles.badge}>{role}</span>
                            ))}
                        </div>
                    </>
                ) : (
                    <p style={styles.text}>Por favor inicia sesión para ver tu información.</p>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: { display: "flex", justifyContent: "center", alignItems: "center",
        minHeight: "80vh", backgroundColor: "#0f3460" },
    card: { backgroundColor: "#16213e", padding: "2rem", borderRadius: "10px",
        width: "100%", maxWidth: "500px", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" },
    title: { color: "white", textAlign: "center", marginBottom: "1.5rem" },
    text: { color: "#a8b2d8", marginBottom: "0.5rem" },
    highlight: { color: "#e94560" },
    label: { color: "#a8b2d8", marginBottom: "0.5rem" },
    roles: { marginTop: "1rem" },
    badge: { backgroundColor: "#e94560", color: "white", padding: "0.3rem 0.8rem",
        borderRadius: "20px", marginRight: "0.5rem", fontSize: "0.85rem" },
};

export default Home;