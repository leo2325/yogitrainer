
"use client";

import ExpandableSection from "../../ui/sections/expandableSection/ExpandableSection";
import RetreatContent from "./RetreatContent";
import styles from "../body.module.css";
import retreatStyles from "./retreat.module.css";

export default function RetreatSection() {
  return (
    <ExpandableSection
      id="retreat"
      title="Retraites"
      image="/images/retreatType/retreatType.webp"
      tabIndex={-1}
      containerClass={retreatStyles.retreatType_container}
      titleClass={styles.titleTop}
    >
      <RetreatContent />
    </ExpandableSection>
  );
}
