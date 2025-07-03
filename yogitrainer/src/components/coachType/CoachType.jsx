"use client";

import styles from "./coachType.module.css";

export default function CoachType() {
    return (
        <section className={styles.coachType_container}>
            <a href="#coach" className={styles.coachType_link}>
                <h2 className={styles.coachType_title}>La coach</h2>
            </a>
        </section>
        
    );
}
