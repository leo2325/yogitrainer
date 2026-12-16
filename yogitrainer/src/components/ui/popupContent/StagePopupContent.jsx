"use client";

import popupStyles from "../../ui/modal/popUp.module.css";
import SliderType from "../slider/SliderType";

export default function StagePopupContent({ stage }) {
  if (!stage) return null;

  return (
    <>
      <img
        className={popupStyles.popUp_coverImg}
        src={stage.cover || stage.img}
        alt={stage.title}
      />

      <div className={popupStyles.popUp_descriptionContainer}>
        <h3 className={popupStyles.popUp_mainTitle}>{stage.title}</h3>

        {stage.description && (
          <p className={popupStyles.popUp_description}>
            {stage.description}
          </p>
        )}

        {stage.sections?.map((section, index) => (
          <div key={index} className={popupStyles.stageSectionBlock}>
            <h4 className={popupStyles.popUp_subtitles}>
              {section.title}
            </h4>

            <p className={popupStyles.popUp_description}>
              {section.description}
            </p>
          </div>
        ))}
      </div>

      {stage.gallery?.length > 0 && (
        <div className={popupStyles.stageGallery}>
          <SliderType
            images={stage.gallery}
            className="stageSlider"
          />
        </div>
      )}
    </>
  );
}