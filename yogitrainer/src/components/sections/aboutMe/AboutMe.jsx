
import ContactMail from "./contacts/ContactMail";
import ContactInsta from "./contacts/ContactInsta";
import Publications from "./publications/Publications";

import styles from "./aboutMe.module.css";

export default function AboutMe() {
    return (
        <section id="about" className={styles.aboutMe_container}>
            <div className={styles.contacts_container}>
                <ContactMail />
                <ContactInsta />
            </div>
             <Publications />
        </section>
    ); 
}
