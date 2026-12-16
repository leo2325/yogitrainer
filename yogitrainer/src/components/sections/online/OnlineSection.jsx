"use client";

import SliderType from "../../ui/slider/SliderType";
import StickerLogoMauve from "../../ui/stickers/StickerLogoMauve";
import styles from "../body.module.css";

export default function OnlineType() {
	const onlineImages = [
		"/images/onlineType/image00013.webp",
		"/images/onlineType/image00015.webp",
		"/images/onlineType/image00016.webp",
		"/images/onlineType/image00019.webp",
	];

	return (
		<section id="online" tabIndex={-1} className={styles.gridSection}>
			<h2 className={`${styles.gridSection_title} ${styles.titleTop}`}>Cours en ligne Bientôt</h2>
			<div className={styles.gridSection_background}>
				<SliderType images={onlineImages} />
			</div>
			<div className={styles.stickerLogoMauve_container}>
				<StickerLogoMauve/>
			</div>
		</section>
	);
}