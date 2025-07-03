"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMusic } from "@fortawesome/free-solid-svg-icons";
import AudioPlayer from "../audioPlayer/AudioPlayer";

import styles from './header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <h1 className={styles.title}>
                Pastelle Yoga
                <span className={styles.titleSpan}>By Schérazade A</span>
            </h1>

            <AudioPlayer />
        </header>
    );
}
