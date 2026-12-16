
import React, { useEffect, useState } from "react";

import styles from "./header.module.css";

export default function MainNav({ isOpen, onClose }) {
  const [isDesktop, setIsDesktop] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1240px)").matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1240px)");

    const handleChange = (event) => {
      setIsDesktop(event.matches);
    };

    setIsDesktop(mediaQuery.matches);

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const isNavOpen = isDesktop || isOpen;
  const isInactive = !isNavOpen;

  return (
    <nav
      id="main-navigation"
      className={`${styles.nav_container} ${
        isNavOpen ? styles.open : styles.closed
      }`}
      aria-label="Menu principal"
      inert={isInactive}
    >
      <div className={styles.list_container}>
        <ul>

          <li className={styles.listElement}>
            <a href="#inde" onClick={onClose}>
              Cours indépendant
            </a>
          </li>

          <li className={styles.listElement}>
            <a href="#coach" onClick={onClose}>
              Qui suis-je
            </a>
          </li>

          <li className={styles.listElement}>
            <a href="#yoga" onClick={onClose}>
              Mon Yoga
            </a>
          </li>

          <li className={styles.listElement}>
            <a href="#retreat" onClick={onClose}>
              Retraites
            </a>
          </li>

          <li className={styles.listElement}>
            <a href="#stage" onClick={onClose}>
              Ateliers
            </a>
          </li>
        </ul>

        <ul className={styles.resablock}>
          <li className={styles.listElement}>
            <a href="#resa" onClick={onClose}>
              Réserver un cours
            </a>
          </li>

          <li className={styles.listElement}>
            <a href="#online" onClick={onClose}>
              Cours en ligne
            </a>
          </li>

        </ul>
      </div>
    </nav>
  );
}
