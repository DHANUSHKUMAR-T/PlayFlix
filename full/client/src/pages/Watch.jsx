import { useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import API from "../services/api";

function Watch() {
    const { id } = useParams();
    const videoRef = useRef(null);
    const hideTimer = useRef(null);

    const [movie, setMovie] = useState(null);
    const [playing, setPlaying] = useState(false);
    const [subtitle, setSubtitle] = useState("off");
    const [progress, setProgress] = useState(0);
    const [time, setTime] = useState("0:00");
    const [duration, setDuration] = useState("0:00");
    const [showControls, setShowControls] = useState(true);

    /* 🎬 Fetch movie */
    useEffect(() => {
        API.get("/movies").then(res => {
            const found = res.data.find(m => m._id === id);
            setMovie(found);
        });
    }, [id]);

    /* ▶ Resume from last watched second */
    useEffect(() => {
        if (movie && videoRef.current) {
            const saved = localStorage.getItem(`watch_${movie._id}`);
            if (saved) {
                videoRef.current.currentTime = Number(saved);
            }
        }
    }, [movie]);

    /* ⌨ Keyboard shortcuts */
    useEffect(() => {
        const handleKey = (e) => {
            if (!videoRef.current) return;

            if (e.code === "Space") {
                e.preventDefault();
                togglePlay();
            }
            if (e.code === "ArrowRight") skip(10);
            if (e.code === "ArrowLeft") skip(-10);
            if (e.key === "f") fullscreen();
        };

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, []);

    const toggleSubtitle = (lang) => {
        const tracks = videoRef.current.textTracks;

        for (let i = 0; i < tracks.length; i++) {
            tracks[i].mode = "disabled";
        }

        if (lang !== "off") {
            for (let i = 0; i < tracks.length; i++) {
                if (tracks[i].language === lang) {
                    tracks[i].mode = "showing";
                }
            }
        }

        setSubtitle(lang);
    };


    const togglePlay = () => {
        const v = videoRef.current;
        if (v.paused) {
            v.play();
            setPlaying(true);
        } else {
            v.pause();
            setPlaying(false);
        }
    };

    const skip = (sec) => {
        videoRef.current.currentTime += sec;
    };

    const updateTime = () => {
        const v = videoRef.current;
        const cur = v.currentTime;
        const dur = v.duration;

        setProgress((cur / dur) * 100);

        const format = (t) =>
            `${Math.floor(t / 60)}:${Math.floor(t % 60)
                .toString()
                .padStart(2, "0")}`;

        setTime(format(cur));
        setDuration(format(dur));

        /* 💾 Save watch progress */
        if (movie) {
            localStorage.setItem(`watch_${movie._id}`, cur);
        }
    };

    const seek = (e) => {
        const v = videoRef.current;
        v.currentTime = (e.target.value / 100) * v.duration;
    };

    const fullscreen = () => {
        videoRef.current.requestFullscreen();
    };

    /* 🎥 Auto-hide controls */
    const showUI = () => {
        setShowControls(true);
        clearTimeout(hideTimer.current);
        hideTimer.current = setTimeout(() => {
            setShowControls(false);
        }, 3000);
    };

    if (!movie) return <h2 style={{ color: "white" }}>Loading...</h2>;

    return (
        <div
            style={styles.container}
            onMouseMove={showUI}
            onClick={showUI}
        >
            <video
                ref={videoRef}
                src={movie.videoUrl}
                onTimeUpdate={updateTime}
                onEnded={() => localStorage.removeItem(`watch_${movie._id}`)}
                style={styles.video}
            >
                <track
                    id="sub-en"
                    label="English"
                    kind="subtitles"
                    srcLang="en"
                    src="/subtitles/english.vtt"
                />
                <track
                    id="sub-ta"
                    label="Tamil"
                    kind="subtitles"
                    srcLang="ta"
                    src="/subtitles/tamil.vtt"
                />
            </video>



            {showControls && (
                <div style={styles.controls}>
                    <button onClick={() => skip(-10)}>⏪ 10</button>

                    <button onClick={togglePlay}>
                        {playing ? "⏸" : "▶"}
                    </button>

                    <div style={{ display: "flex", gap: "6px" }}>
                        <button onClick={() => toggleSubtitle("en")}>
                            EN
                        </button>

                        <button onClick={() => toggleSubtitle("ta")}>
                            TA
                        </button>

                        <button onClick={() => toggleSubtitle("off")}>
                            CC OFF
                        </button>
                    </div>


                    <button onClick={() => skip(10)}>10 ⏩</button>

                    <span>{time} / {duration}</span>

                    <input
                        type="range"
                        value={progress}
                        onChange={seek}
                        style={{ flex: 1 }}
                    />

                    <button onClick={fullscreen}>⛶</button>
                </div>
            )}
        </div>
    );
}

const styles = {
    container: {
        background: "black",
        height: "100vh",
        position: "relative"
    },
    video: {
        width: "100%",
        height: "100%",
        objectFit: "contain"
    },
    controls: {
        position: "absolute",
        bottom: 0,
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "12px",
        background: "rgba(0,0,0,0.75)",
        color: "white"
    }
};

export default Watch;
