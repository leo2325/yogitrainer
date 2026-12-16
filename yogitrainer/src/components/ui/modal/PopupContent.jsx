"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationPin, faFilePdf } from "@fortawesome/free-solid-svg-icons";
import popupStyles from "./popUp.module.css";
import GalleryType from "../gallery/galleryClassicSlider/GalleryClassicSlider";

export default function PopupContent({ type, content }) {
  switch (type) {
    case "retreat":
      return (
        <>
          <img
            className={popupStyles.popUp_coverImg}
            src={content.img}
            alt={content.title}
          />
          <div className={popupStyles.popUp_descriptionContainer}>
            <h3 className={popupStyles.popUp_mainTitle}>{content.title}</h3>
            <FontAwesomeIcon
              className={popupStyles.popUp_icons}
              icon={faLocationPin}
            />
            <p className={popupStyles.popUp_location}>{content.place}</p>
            <p className={popupStyles.date}>{content.date}</p>
            <p className={popupStyles.popUp_description}>{content.description}</p>
          </div>
          {content.pdf && (
            <div className={popupStyles.pdfSection}>
              <button
                className={popupStyles.pdfButton}
                onClick={() =>
                  window.open(content.pdf, "_blank", "noopener,noreferrer")
                }
                aria-label="visualiser le pdf"
              >
                <p>Visualiser la brochure :</p>
                <FontAwesomeIcon
                  className={popupStyles.popUp_icons}
                  icon={faFilePdf}
                />
              </button>
            </div>
          )}
        </>
      );

    case "space":
      return (
        <>
          <img
            className={popupStyles.popUp_coverImg}
            src={content.img}
            alt={content.title}
          />
          <section className={popupStyles.popUp_descriptionContainer}>
            <a
              className={popupStyles.popUp_redirectionLink}
              href={content.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <h3 className={popupStyles.popUp_mainTitle}>{content.title}</h3>
              <FontAwesomeIcon
                className={popupStyles.popUp_icons}
                icon={faLocationPin}
              />
              <p className={popupStyles.popUp_location}>{content.address}</p>
            </a>
            <p className={popupStyles.popUp_description}>{content.description}</p>
          </section>
        </>
      );

    case "stage":
      return (
        <>
          <img
            className={popupStyles.popUp_coverImg}
            src={content.img}
            alt={content.title}
          />
          <div className={popupStyles.popUp_descriptionContainer}>
            <h3 className={popupStyles.popUp_mainTitle}>{content.title}</h3>
            <p className={popupStyles.popUp_description}>{content.description}</p>
          </div>
          {content.gallery && <GalleryType images={content.gallery} />}
        </>
      );

    case "resa":
      // Ici on peut renvoyer un composant dédié au planning si besoin
      return content; // content peut être un JSX complet pour ResaType
    default:
      return null;
  }
}
