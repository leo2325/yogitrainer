"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationPin, faFilePdf } from "@fortawesome/free-solid-svg-icons";
import popupStyles from "../../ui/modal/popUp.module.css";
import CommonBtn from "../../ui/btn/CommonBtn"; 

export default function RetreatPopupContent({ retreat }) {
    if (!retreat) return null;

    const earlyPrices = retreat.prices?.filter(p => p.type === "early");
    const normalPrices = retreat.prices?.filter(p => p.type !== "early");

    return (
        <>
            <img className={popupStyles.popUp_coverImg} src={retreat.img} alt={retreat.title} />

            <div className={popupStyles.popUp_descriptionContainer}>
                <h3 className={popupStyles.popUp_mainTitle}>{retreat.title}</h3>
                {retreat.place && (
                    <>
                        <FontAwesomeIcon className={popupStyles.popUp_icons} icon={faLocationPin}/>
                        <p className={popupStyles.popUp_location}>{retreat.place}</p>
                    </>
                )}
                {retreat.date && (
                    <p className={popupStyles.date}>{retreat.date}</p>
                )}
                {retreat.description && (
                    <p className={popupStyles.popUp_description}>
                        {retreat.description}
                    </p>
                )}

                {retreat.prices && (
                    <div className={popupStyles.pricingWrapper}>
                        <p className={popupStyles.placesInfo}>12 places disponibles</p>
                        <h3 className={popupStyles.pricingTitle}>Tarifs</h3>

                        {/* EARLY BIRD */}
                        {earlyPrices?.length > 0 && (
                            <div className={popupStyles.priceGroup}>

                                <div className={popupStyles.priceGroupHeader}>
                                    <h4>Early Bird</h4>
                                    <p className={popupStyles.priceGroupSubtitle}>jusqu'au 10 avril</p>
                                </div>

                                <div className={`${popupStyles.pricingContainer} ${popupStyles.earlyContainer}`}>
                                    {earlyPrices.map((item, index) => (
                                        <div key={index} className={`${popupStyles.priceCard} ${popupStyles.earlyBirdCard}`}>
                                            <p className={popupStyles.priceLabel}>{item.label}</p>
                                            <p className={popupStyles.priceValue}>{item.price}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* TARIFS STANDARDS */}
                        {normalPrices?.length > 0 && (
                            <div className={popupStyles.priceGroup}>
                                <h4 className={popupStyles.priceGroupTitle}>Tarifs standards</h4>
                                
                                <div className={popupStyles.pricingContainer}>
                                    {normalPrices.map((item, index) => (
                                        <div key={index} className={popupStyles.priceCard}>
                                            <p className={popupStyles.priceLabel}>{item.label}</p>
                                            <p className={popupStyles.priceValue}>{item.price}</p>
                                        </div>
                                    ))}

                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {retreat.pdf && (
                <div className={popupStyles.pdfSection}>
                    {retreat.pdf && (
                        <div className={popupStyles.pdfSection}>
                            <CommonBtn
                                href={retreat.pdf}
                                target="_blank"
                                className={popupStyles.pdfButton}
                            >
                                <span>Visualiser la Brochure</span>
                                <FontAwesomeIcon
                                    className={popupStyles.popUp_icons_white}
                                    icon={faFilePdf}
                                />
                            </CommonBtn>
                        </div>
                    )}
                </div>
            )}
        </>
    );
}