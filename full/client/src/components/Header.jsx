import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

function Header({ setSearch }) {
    const { dark, setDark } = useContext(ThemeContext);
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <header style={styles.header}>
            <h2
                onClick={() => navigate("/")}
                style={{ cursor: "pointer", fontWeight: "bold" }}
            >
                🎬 Streamora
            </h2>

            <input
                placeholder="Search movies or genre..."
                onChange={(e) => setSearch(e.target.value)}
                style={styles.search}
            />

            <button onClick={() => setDark(!dark)}>
                {dark ? "☀ Light" : "🌙 Dark"}
            </button>

            {token ? (
                <button onClick={logout}>Logout</button>
            ) : (
                <>
                    <button onClick={() => navigate("/login")}>Login</button>
                    <button onClick={() => navigate("/register")}>Signup</button>
                </>
            )}
        </header>
    );
}

const styles = {
    header: {
        display: "flex",
        gap: "15px",
        padding: "15px",
        alignItems: "center",
        position: "sticky",
        top: 0,
        background: "#020617",
        zIndex: 10
    },
    search: {
        flex: 1,
        padding: "8px"
    }
};

export default Header;
