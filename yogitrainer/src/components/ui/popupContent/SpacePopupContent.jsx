"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationPin } from "@fortawesome/free-solid-svg-icons";
import popupStyles from "../../ui/modal/popUp.module.css";

export default function SpacePopupContent({ space }) {
  if (!space) return null;

  return (
    <>
      <img
        className={popupStyles.popUp_coverImg}
        src={space.img}
        alt={space.title}
      />

      <section className={popupStyles.popUp_descriptionContainer}>
        <a
          className={popupStyles.popUp_redirectionLink}
          href={space.mapsLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3 className={popupStyles.popUp_mainTitle}>{space.title}</h3>

          <FontAwesomeIcon
            className={popupStyles.popUp_icons}
            icon={faLocationPin}
          />

          <p className={popupStyles.popUp_location}>
            {space.address}
          </p>
        </a>

        <p className={popupStyles.popUp_description}>
          {space.description}
        </p>
      </section>
    </>
  );
}