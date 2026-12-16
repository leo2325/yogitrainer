import { useEffect, useState } from "react";
import { useScrollReveal } from "../../../../hooks/useScrollReveal";

import bodyStyles from "../../../sections/body.module.css";
import styles from "./expandableSection.module.css";

const DURATIONS = {
    openingContent: 600,
    closingContent: 500,
};

export default function ExpandableSection({
    id,
    title,
    image,
    children,
    containerClass = "",
    titleClass = "",
}) {
    const [phase, setPhase] = useState("closed");
    const { ref, visible } = useScrollReveal();

    useEffect(() => {
        const duration = DURATIONS[phase];

        if (duration === undefined) return;

        const timer = setTimeout(() => {
            setPhase(
                phase === "openingContent" ? "open" : "closed"
            );
            }, duration);

        return () => clearTimeout(timer);
    }, [phase]);

    const toggle = () => {
        setPhase((currentPhase) => {
        if (
            currentPhase === "closed" ||
            currentPhase === "closingContent"
        ) {
            return "openingContent";
        }

        return "closingContent";
        });
    };

    const isExpanded = ["openingContent", "open"].includes(phase);

    const contentIsVisible = [
        "openingContent",
        "open",
        "closingContent",
    ].includes(phase);

    const contentClass = {
        closed: styles.contentHidden,
        openingContent: styles.contentEntering,
        open: styles.contentOpen,
        closingContent: styles.contentExiting,
    }[phase];

    const handleSectionClick = (event) => {
        // Les liens et contrôles interactifs gardent leur comportement.
        if (
        event.target.closest(
            "a, button, input, textarea, select, label, summary"
        )
        ) {
        return;
        }

        toggle();
    };

    const handleTitleClick = (event) => {
        // Évite que le clic sur le bouton et celui du h2
        // déclenchent tous les deux le toggle.
        event.stopPropagation();
        toggle();
    };

    return (
        <section
            id={id}
            ref={ref}
            className={`${containerClass} ${
                visible ? bodyStyles.reveal : ""
            }`}
            onClick={handleSectionClick}
        >
            <div
                className={`${bodyStyles.gridSection} ${
                    isExpanded ? styles.sectionOpen : styles.sectionClosed
                }`}
            >
                <h2 className={`${bodyStyles.gridSection_title} ${styles.titleAboveContent} ${titleClass}`} onClick={toggle}>
                    <button
                        type="button"
                        className={bodyStyles.sectionToggle}
                        onClick={handleTitleClick}
                        aria-expanded={isExpanded}
                        aria-controls={`${id}-content`}
                    >
                        {title}
                    </button>
                </h2>

                <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className={`${bodyStyles.gridSection_background} ${styles.heroImage}`}
                    aria-hidden="true"
                />

                <div
                    id={`${id}-content`}
                    className={`${styles.contentGrid} ${contentClass}`}
                    aria-hidden={!contentIsVisible}
                    inert={!contentIsVisible}
                >
                    <div className={bodyStyles.contentContainerOpen}>
                        {children}
                    </div>
                </div>
            </div>
        </section>
    );
}