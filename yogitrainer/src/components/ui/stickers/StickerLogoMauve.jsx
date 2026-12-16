import styles from "./stickers.module.css";

export default function StickerLogoMauve({ className = "", style = {} }) {
  return (
    <img
      src="/images/stickers/logoMauve.webp"
      alt=""
      aria-hidden="true"
      className={`${styles.patch} ${styles.stickerLogoMauve} ${styles.iconBounce} ${className}`}
      style={style}
      loading="lazy"
      decoding="async"
      draggable="false"
    />
  );
}