"use client";

import { useScrollReveal } from "../../../../hooks/useScrollReveal";
import styles from "../../sections/body.module.css";

export default function ClickableSection({
  id,
  title,
  background,
  onClick,
  backgroundClass = ""
}) {

  const { ref, visible } = useScrollReveal();

  return (
    <section
      id={id}
      ref={ref}
      className={`${styles.gridSection} ${visible ? styles.reveal : ""}`}
      onClick={onClick}
    >

      {background}

      <h2 className={styles.gridSection_title}>
        {title}
      </h2>

    </section>
  );
}
