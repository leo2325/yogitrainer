
import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

import MainNav from "./MainNav";
import styles from "./header.module.css";

export default function Header() {
    const headerRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
		const header = headerRef.current;
		if (!header) return;

		let animationFrameId = null;

		const updateBackground = () => {
			if (animationFrameId !== null) return;

		animationFrameId = window.requestAnimationFrame(() => {
			header.style.backgroundPosition = `0 ${window.scrollY * 0.2}px`;
			animationFrameId = null;
		});
    };

    window.addEventListener("scroll", updateBackground, { passive: true });

    // Position initiale au cas où la page est déjà défilée.
    updateBackground();

		return () => {
			window.removeEventListener("scroll", updateBackground);

			if (animationFrameId !== null) {
				window.cancelAnimationFrame(animationFrameId);
			}
		};
	}, []);

	const toggleMenu = () => {
		setIsOpen((previousState) => !previousState);
	};

	const closeMenu = () => {
		setIsOpen(false);
	};

	return (
		<header ref={headerRef} className={styles.header}>
			<div className={styles.headerContent}>
				<a href="#top" className={styles.logo} onClick={closeMenu}>
					Schérazade Yoga
				</a>

				<div className={styles.navTopContent}>
					<button
						type="button"
						onClick={toggleMenu}
						className={styles.hamburger_btn}
						aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
						aria-expanded={isOpen}
						aria-controls="main-navigation"
					>
						<FontAwesomeIcon icon={isOpen ? faXmark : faBars} />
          			</button>
        		</div>
      		</div>

     	 	<MainNav isOpen={isOpen} onClose={closeMenu} />
    	</header>
  	);
}
