"use client";

import styles from "./footer.module.css";
import LegalPack from "./LegalPack"; // Assure-toi que le chemin est correct

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <p className={styles.copyright}>Copyright © 2025 Pastelle By Scherazade A</p>
            <LegalPack/>
        </footer>
    );
}
