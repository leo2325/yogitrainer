
"use client";

import { usePopup } from "../../../context/PopupContext";
import {
  stageGlobal,
  stagesWithPauline,
} from "../../../constants/stagesData";
import ButtonCard from "../../ui/cards/ButtonCard";
import stagesStyles from "./stages.module.css";

export default function StagesContent() {
  const { openPopup } = usePopup();

  return (
    <div className={stagesStyles.stagesDescription}>
      <div className={stagesStyles.stage_introduction}>
        <p>
          Découvrez des ateliers, stages et expériences sur mesure pour
          inspirer, rassembler et transformer.
        </p>

        <p>
          Des ateliers vivants pour créer du lien et marquer les esprits.
        </p>

        <p>
          De 30 minutes à plusieurs jours, pour un moment unique adapté à
          vos besoins.
        </p>
      </div>

      <div className={stagesStyles.buttonCards_container}>
        <ButtonCard
          image={stageGlobal.cover}
          title={stageGlobal.title}
          onClick={() =>
            openPopup({
              type: "stageGlobal",
              content: stageGlobal,
            })
          }
        />

        <ButtonCard
          image={stagesWithPauline.cover}
          title={stagesWithPauline.title}
          onClick={() =>
            openPopup({
              type: "stagePauline",
              content: stagesWithPauline,
            })
          }
        />
      </div>
    </div>
  );
}
