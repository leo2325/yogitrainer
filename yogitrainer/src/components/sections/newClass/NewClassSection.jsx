
"use client";

import { usePopup } from "../../../context/PopupContext";
import StickerNew from "../../ui/stickers/StickerNew";
import styles from "../body.module.css";

export default function NewClassSection() {
  const { openPopup } = usePopup();

  const handleOpen = () => {
    openPopup({
      type: "newClass",
      content: {
        img: "/images/newClassType/tarifs.webp",
      },
    });
  };

  return (
    <section id="inde" tabIndex={-1} className={styles.gridSection}>
      <img
        src="/images/newClassType/1.webp"
        alt="Réserver Nouveau cours de yoga indépendant"
        className={styles.gridSection_background}
        loading="eager"
        decoding="async"
        width={320}
        height={569}
        onClick={handleOpen}
      />

      <h2
        className={`${styles.gridSection_title} ${styles.titleMid}`}
        onClick={handleOpen}
      >
        Cours indépendant
      </h2>

      <StickerNew className={styles.PatchNew} />
    </section>
  );
}
