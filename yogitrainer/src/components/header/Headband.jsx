"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMusic } from "@fortawesome/free-solid-svg-icons";

import styles from "./header.module.css";

export default function Headband() {
  return (
    <section className={styles.headband}>
      <p>C'est l'été 🌞</p>
      <FontAwesomeIcon icon={faMusic} />
    </section>
  );
}
