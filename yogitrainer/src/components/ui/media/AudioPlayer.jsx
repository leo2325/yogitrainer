"use client";
import { useRef, useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPause, faChevronUp } from "@fortawesome/free-solid-svg-icons";
import { faSpotify, faDeezer, faYoutube, faSoundcloud, faInstagram } from "@fortawesome/free-brands-svg-icons";
import styles from "./audioPlayer.module.css";

export default function AudioPlayer() {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMinimized, setIsMinimized] = useState(true);

    const track = {
        title: "Le temps lui",
        artist: "Schérazade",
        src: "/music/LeTempsLui.mp3",
        cover: "/images/audioPlayer/AsileExquis.avif",
        link: "https://open.spotify.com/intl-fr/artist/3ma9rtafrCvASmUy7WHsUh",
    };

    const togglePlayPause = () => {
        if (!audioRef.current) return;
        if (isPlaying) audioRef.current.pause();
        else audioRef.current.play();
        setIsPlaying(!isPlaying);
    };

    const toggleMinimize = () => {
        setIsMinimized((prev) => !prev);
    };

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        const handleEnded = () => setIsPlaying(false);
        audio.addEventListener("ended", handleEnded);
        return () => audio.removeEventListener("ended", handleEnded);
    }, []);

    return (
        <>
            {/* === BOUTON UNIQUE POUR OUVRIR / FERMER LE LECTEUR === */}
            <button
                className={styles.toggleBtn}
                onClick={toggleMinimize}
                aria-label={isMinimized ? "Ouvrir le lecteur" : "Fermer le lecteur"}
            >
                <FontAwesomeIcon
                    icon={faChevronUp}
                    className={`${styles.toggleIcon} ${!isMinimized ? styles.iconRotated : ""}`}
                />
            </button>

            {/* === CONTENEUR PRINCIPAL === */}
            <div
                className={`${styles.audioPlayerFloating} ${
                    isPlaying ? styles.active : ""
                } ${isMinimized ? styles.minimized : ""}`}
                style={{
                    backgroundImage: `
                        linear-gradient(
                            0deg,
                            rgba(36, 0, 0, 0.6) 0%,
                            rgba(121, 0, 0, 0.6) 20%,
                            rgba(80, 0, 63, 0.6) 80%,
                            rgba(88, 0, 68, 0.6) 100%
                        ),
                        url('/images/audioPlayer/audioPlayerBackground.avif')
                    `,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            >
                <audio ref={audioRef} src={track.src} />

                <div className={styles.audioContent}>
                    <div className={styles.audioLeft}>
                        <img
                            src={track.cover}
                            alt={`Pochette de ${track.title}`}
                            className={`${styles.audioCover} ${
                                isPlaying ? styles.playing : ""
                            }`}
                        />

                        <button onClick={togglePlayPause} className={styles.playButton} aria-label="lire ou mettre en pause la lecture">
                            <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
                        </button>

                        <div className={styles.trackText}>
                            <p className={styles.trackTitle}>{track.title}</p>
                            <p className={styles.trackArtist}>{track.artist}</p>
                        </div>
                    </div>

                    <div className={styles.musicLinks}>
                        <FontAwesomeIcon icon={faSpotify} />
                        <FontAwesomeIcon icon={faDeezer} />
                        <FontAwesomeIcon icon={faYoutube} />
                        {/*
                        <FontAwesomeIcon icon={faSoundcloud} />
                        <FontAwesomeIcon icon={faInstagram} />
                        */}
                    </div>
                </div>
            </div>
        </>
    );
}
