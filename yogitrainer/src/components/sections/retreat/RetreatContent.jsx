
"use client";

import { pastRetreats } from "../../../constants/retreatsData";
import { usePopup } from "../../../context/PopupContext";
import ButtonCard from "../../ui/cards/ButtonCard";
import retreatStyles from "./retreat.module.css";

export default function RetreatContent() {
  const { openPopup } = usePopup();

  return (
    <div className={retreatStyles.retreatsDescription}>
      <div className={retreatStyles.retreat_introduction}>
        <p>Un lieu unique, une parenthèse enchantée</p>

        <p>
          Depuis 7 ans, j’accompagne des retraites de yoga dans des lieux
          sublimes, en France et à l’étranger.
        </p>
      </div>

      <div className={retreatStyles.buttonCards_container}>
        <h3>Retraites passées</h3>

        {pastRetreats.map((retreat) => (
          <ButtonCard
            key={retreat.id}
            title={retreat.title}
            place={retreat.place}
            date={retreat.date}
            image={retreat.img}
            onClick={() =>
              openPopup({
                type: "retreat",
                content: retreat,
              })
            }
          />
        ))}
      </div>
    </div>
  );
}
