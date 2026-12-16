"use client";

import styles from "./ButtonCard.module.css";

export default function ButtonCard({
  title,
  place,
  date,
  image,
  onClick,
  children
}) {
  return (
    <button
      className={styles.button_card}
      onClick={onClick}
      aria-label="Ouvrir cette section"
    >
      <img
        src={image}
        alt={title || "card image"}
        loading="lazy"
        decoding="async"
        className={styles.button_cardImage}
        width={320}
        height={160}
      />

      <div className={styles.overlay}>
        {children ? (
          children
        ) : (
          <>
            <p className={styles.button_cardTitle}>{title}</p>
            {place && <p className={styles.button_cardPlace}>{place}</p>}
            {date && <p className={styles.button_cardDate}>{date}</p>}
          </>
        )}
      </div>
    </button>
  );
}