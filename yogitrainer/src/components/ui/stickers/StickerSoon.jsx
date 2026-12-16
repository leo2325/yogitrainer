import styles from "./stickers.module.css";

export default function StickerSoon({ className = "", style = {} }) {
  return (
    <img
      src="/images/stickers/soon.webp"
      alt=""
      aria-hidden="true"
      className={`${styles.patch} ${styles.stickerSoon} ${styles.iconBounce} ${className}`}
      style={style}
      loading="lazy"
      decoding="async"
      draggable="false"
    />
  );
}