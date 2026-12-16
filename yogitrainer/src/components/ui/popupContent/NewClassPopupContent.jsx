
import React from "react";

import CommonBtn from "../../ui/btn/CommonBtn";
import popupStyles from "../../ui/modal/popUp.module.css";

export default function NewClassPopupContent({ course }) {
	const {
		title = "Yoga Vinyasa Flow",
		img = "/images/newClassType/1.webp",
		address = "Au\nSTUDIO JOURDAIN\n7 Rue des Solitaires\n75019 Paris.",
	} = course || {};

	const reservationUrl =
		"https://www.eversports.fr/org/activity/8c7b34eb-b243-45a6-beab-af4175fe8997";

	const addressLines = address.split("\n");

  	return (
    	<>
			<h3 className={popupStyles.popUp_mainTitle}>
				{title}
			</h3>

			<div className={popupStyles.popUp_descriptionContainer}>

				{/* Nouvelle image du cours */}
				<img
				className={popupStyles.popUp_fullImg}
				src="/images/newClassType/2.webp"
				alt="Cours de yoga au Studio Jourdain"
				loading="lazy"
				decoding="async"
				/>

				<div className={popupStyles.popUp_reservationContainer}>
					<p>Veillez à bien sélectionner le cours de yoga avant de réserver.</p>
					<p>Pour le cours du dimanche ou les cartes 5 et 10 entrées, vous pouvez me contacter avant.</p>
					<CommonBtn href={reservationUrl} target="_blank">Réservation Samedi</CommonBtn>
				</div>

				<div className={popupStyles.popUp_pricingContainer}>
					<img
						className={popupStyles.popUp_fullImg}
						src={img}
						alt={title}
						loading="lazy"
						decoding="async"
					/>
				</div>
      		</div>
    	</>
  	);
}
