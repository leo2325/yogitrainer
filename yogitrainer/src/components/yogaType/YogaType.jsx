"use client";

import styles from "./yogaType.module.css";

export default function YogaType() {
  return (
    <nav className={styles.yogaType_container}>
        <div className={styles.yogaType_div}>
            <ul>
                <h2 className={styles.yogaType_title}>Yogas</h2>
                <li>
                    <a href="#hatha" className={styles.yogaType_link}>Hatha</a>
                </li>
                <li>
                    <a href="#vinyasa" className={styles.yogaType_link}>Vinyasa</a>
                </li>
                <li>
                    <a href="#yin" className={styles.yogaType_link}>Yin</a>
                </li>
                <li>
                    <a href="#prenatal" className={styles.yogaType_link}>Prénatel</a>
                </li>
                <li>
                    <a href="#FRC" className={styles.yogaType_link}>FRC®</a>
                </li>

            </ul>
      </div>
    </nav>
  );
}
