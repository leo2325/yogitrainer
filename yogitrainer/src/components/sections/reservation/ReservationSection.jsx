"use client";

import { usePopup } from "../../../context/PopupContext";
import { schedule } from "../../../constants/scheduleData";
import styles from "../body.module.css";

export default function ReservationSection() {
  const { openPopup } = usePopup();

  const handleOpen = () => {
    openPopup({
      type: "resa",
      content: schedule,
    });
  };

  return (
    <section id="resa" tabIndex={-1} className={styles.gridSection}>
      <img
        src="/images/resaType/resaType.webp"
        alt="Réserver un cours de yoga"
        className={styles.gridSection_background}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        width={1920}
        height={1080}
        onClick={handleOpen}
      />
      <h2 className={`${styles.gridSection_title} ${styles.titleMid}`} onClick={handleOpen}>Réserver un cours</h2>
    </section>
  );
}