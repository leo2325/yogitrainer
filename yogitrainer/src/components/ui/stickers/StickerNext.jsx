
import styles from "./stickers.module.css";

export default function StickerNext({ className = "", style = {} }) {
  return (
    <img
      src="/images/stickers/next.webp"
      alt="Prochain cours"
      className={`${styles.stickerNext} ${styles.iconBounce} ${className}`}
      style={style}
      loading="lazy"
      decoding="async"
      draggable="false"
    />
  );
}
