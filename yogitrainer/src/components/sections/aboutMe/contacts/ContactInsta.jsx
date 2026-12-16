
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";

import styles from "./contacts.module.css";

const instagramImages = Array.from(
  { length: 9 },
  (_, index) => `/images/instaSlide/instaslide${index + 1}.webp`
);

export default function ContactInsta() {
  return (
    <section className={`${styles.contactSection} ${styles.iconBounce}`}
    >
      <a
        href="https://www.instagram.com/scherazade.yoga/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Retrouver Schérazade Yoga sur Instagram (nouvel onglet)"
        className={`${styles.contactLink} ${styles.instaLink}`}
      >
        <p>Retrouve mes actualités Yoga sur Instagram</p>

        <FontAwesomeIcon
          icon={faInstagram}
          className={styles.contactIcon}
          aria-hidden="true"
        />

      </a>
    </section>
  );
}
