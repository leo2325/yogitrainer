
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

import styles from "./contacts.module.css";

export default function ContactMail() {
  return (
    <section id="contact" className={`${styles.contactSection} ${styles.iconBounce}`}
    >
      <a
        href="mailto:tonadresse@email.com"
        className={`${styles.contactLink} ${styles.mailLink}`}
      >
        <p>Un conseil,</p>
		<p>un renseignement ?</p>
        <FontAwesomeIcon
          icon={faEnvelope}
          className={styles.contactIcon}
          aria-hidden="true"
        />
		<p>Réponse dans les 24h.</p>
      </a>
    </section>
  );
}
