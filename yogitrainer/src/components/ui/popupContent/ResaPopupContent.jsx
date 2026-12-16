"use client";

import React from "react";
import Schedule from "../../ui/schedule/Schedule";
import popupStyles from "../../ui/modal/popUp.module.css";

export default function ResaPopupContent({ schedule }) {
    return (
        <>
        <h3 className={popupStyles.popUp_mainTitle}>Réservation</h3>
        
        <div className={popupStyles.popUp_descriptionContainer}>
            <Schedule scheduleData={schedule} />
            <div className={popupStyles.reservation_imgBottomContainer}>
                <img
                    className={popupStyles.reservation_imgBottom}
                    src="/images/coachType/illustrations/illustration1.webp"
                    alt="Illustration yoga"
                />
            </div>
        </div>
        </>
    );
}