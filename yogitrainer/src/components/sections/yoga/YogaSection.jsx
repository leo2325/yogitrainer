import bodyStyles from "../body.module.css";
import styles from "./yogaSection.module.css";
import { yogaTypes } from "../../../constants/yogaData";

export default function YogaSection() {
    return (
        <section id="yoga" className={bodyStyles.gridSection}>
            <img
                src="/images/yogaType/yogaType.webp"
                alt="Pratique de yoga"
                className={bodyStyles.gridSection_background}
                loading="lazy"
                decoding="async"
                width={1920}
                height={1080}
            />
            <div className={styles.yogaType_content}>
                <h2 className={bodyStyles.gridSection_title}>Yoga</h2>
                <ul className={styles.yogaType_list}>
                    {Object.entries(yogaTypes).map(([key, yoga]) => (
                        <li key={key} className={styles.yogaItem}>
                            <span className={styles.yogaType_label}>{yoga.label}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}