
"use client";

import ExpandableSection from "../../ui/sections/expandableSection/ExpandableSection";
import StagesContent from "./StagesContent";
import styles from "../body.module.css";
import stagesStyles from "./stages.module.css";

export default function StageSection() {
  return (
    <ExpandableSection
      id="stage"
      title="Stages & Ateliers"
      image="/images/stageType/stageType.avif"
      tabIndex={-1}
      containerClass={stagesStyles.stageType_container}
      titleClass={styles.titleTop}
    >
      <StagesContent />
    </ExpandableSection>
  );
}
