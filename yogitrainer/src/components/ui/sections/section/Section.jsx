
import useToggleSection from "../../../../hooks/useToggleSection";
import { useScrollReveal } from "../../../../hooks/useScrollReveal";
import styles from "../../../sections/body.module.css";

export default function ExpandableSection({
  id,
  title,
  image,
  children,
  containerClass = "",
  titleClass = ""
}) {
  const { isOpen, toggle } = useToggleSection();
  const { ref, visible } = useScrollReveal();

  return (
    <section
      id={id}
      ref={ref}
      className={`${containerClass} ${visible ? styles.reveal : ""}`}
    >
      <div className={styles.gridSection}>
        {/* TITRE : reste en place */}
        <h2
          className={`${styles.gridSection_title} ${titleClass}`}
        >
          <button
            type="button"
            className={styles.sectionToggle}
            onClick={toggle}
            aria-expanded={isOpen}
            aria-controls={`${id}-content`}
          >
            {title}
          </button>
        </h2>

        {/* IMAGE : occupe la zone centrale quand le contenu est fermé */}
        {!isOpen && (
          <img
            src={image}
            alt={title}
            loading="lazy"
            className={styles.gridSection_background}
            onClick={toggle}
          />
        )}

        {/* CONTENU : remplace l'image dans la grille */}
        {isOpen && (
          <div
            id={`${id}-content`}
            className={`${styles.contentContainer} ${styles.contentGrid}`}
            onClick={toggle}
          >
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
