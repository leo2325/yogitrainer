import ExpandableSection from "../../ui/sections/expandableSection/ExpandableSection";
import CoachContent from "./CoachContent";

import bodyStyles from "../body.module.css";
import coachStyles from "./coach.module.css";

export default function CoachSection() {
  return (
    <ExpandableSection
      id="coach"
      title="Qui suis-je"
      image="/images/coachType/coachType.webp"
      containerClass={coachStyles.coachType_container}
      titleClass={bodyStyles.titleTop}
    >
      <CoachContent />
    </ExpandableSection>
  );
}