"use client";

import styles from "./nextRetreatSticker.module.css";
import { usePopup } from "../../../context/PopupContext";
import { useScrollReveal } from "../../../hooks/useScrollReveal";

export default function NextRetreatSticker({ retreat }) {
  const { openPopup } = usePopup();
  const { ref, visible } = useScrollReveal();

  return (
    <button
      ref={ref}
      className={`${styles.sticker} ${visible ? styles.revealSticker : ""}`}
      onClick={() => openPopup({ type: "retreat", content: retreat })}
      aria-label={`Voir la retraite ${retreat.title}`}
    >
      <h2>Prochaine retraite</h2>

      <div className={styles.badge}>
        <div className={styles.content}>
          <h3>{retreat.title}</h3>
          <p className={styles.date}>{retreat.date}</p>
          <p className={styles.place}>{retreat.place}</p>
        </div>
      </div>
    </button>
  );
}