import { useEffect, useState } from "react";
import API from "../services/api";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

function Home() {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        API.get("/movies").then(res => setMovies(res.data));
    }, []);

    const filtered = movies.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase()) ||
        m.genre.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <Header setSearch={setSearch} />

            {!token && (
                <section style={styles.hero}>
                    <h1>Unlimited Movies, Anytime 🎥</h1>
                    <p>Sign up or login to start watching</p>
                    <button onClick={() => navigate("/register")}>Get Started</button>
                </section>
            )}

            <div style={styles.grid}>
                {filtered.map(movie => (
                    <div
                        key={movie._id}
                        style={styles.card}
                        onClick={() => navigate(`/watch/${movie._id}`)}
                    >
                        <img
                            src={movie.thumbnail}
                            style={{ width: "100%", aspectRatio: "2 / 3", objectFit: "cover" }}
                        />
                        <h4>{movie.title}</h4>
                        <p>{movie.genre}</p>
                    </div>
                ))}
            </div>
        </>
    );
}

const styles = {
    hero: {
        padding: "40px",
        textAlign: "center"
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "20px",
        padding: "20px"
    },
    card: {
        cursor: "pointer",
        borderRadius: "8px",
        overflow: "hidden"
    }
};

export default Home;
