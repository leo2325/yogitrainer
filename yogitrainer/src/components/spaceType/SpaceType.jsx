"use client";

import styles from "./spaceType.module.css";

export default function SpaceType() {
    return (
        <nav className={styles.spaceType_container}>
                {/*
                <h2 className={styles.spaceType_title}>Retrouvez-moi: </h2>
                */}
                <ul>
                    <li href="#woo" className={`${styles.spaceType_link} ${styles.space1}`}>
                        <a>Woo Hotel</a>    
                    </li>
                    <li href="#rooftop13" className={`${styles.spaceType_link} ${styles.space2}`}>
                        <a>Rooftop 13th</a>
                    </li >
                    <li  href="#republique" className={`${styles.spaceType_link} ${styles.space3}`}>
                        <a>République</a>
                    </li >
                    <li  href="#tuileries" className={`${styles.spaceType_link} ${styles.space4}`}>
                        <a>Parc des Tuileries</a>
                    </li >
                </ul>
        </nav>
    );
}
