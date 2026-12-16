import styles from "./stickers.module.css";

export default function StickerNew({ className = "", style = {} }) {
  return (
    <img
      src="/images/stickers/new.webp"
      alt=""
      aria-hidden="true"
      className={`${styles.patch} ${styles.patchNew} ${styles.iconBounce} ${className}`}
      style={style}
      loading="lazy"
      decoding="async"
      draggable="false"
    />
  );
}