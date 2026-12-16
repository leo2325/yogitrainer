import styles from "./stickers.module.css";

export default function StickerToday({ className = "", style = {} }) {
  return (
    <img
      src="/images/stickers/today.webp"
      alt=""
      aria-hidden="true"
      className={`${styles.patch} ${styles.stickerToday} ${styles.iconBounce} ${className}`}
      style={style}
      loading="lazy"
      decoding="async"
      draggable="false"
    />
  );
}