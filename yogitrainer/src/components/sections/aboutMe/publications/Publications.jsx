
import styles from "./publications.module.css";

export default function Publications() {
  return (
    <section className={styles.section_container}>
      <img
        src="/images/publications/espritYogaCouv.avif"
        alt="Couverture du magazine Esprit Yoga"
        className={styles.espritYoga_img1}
        loading="lazy"
        decoding="async"
        width={400}
        height={600}
      />
    </section>
  );
}
