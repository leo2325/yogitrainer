"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./popUp.module.css";

export default function PopUp({ isOpen, onClose, children }) {

  const [translateY, setTranslateY] = useState(0);

  const startY = useRef(0);
  const currentY = useRef(0);
  const isDragging = useRef(false);

  // Bloque le scroll de la page quand la popup est ouverte
  useEffect(() => {

    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };

  }, [isOpen]);

  // Reset position quand popup ferme
  useEffect(() => {
    if (!isOpen) {
      setTranslateY(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleTouchStart = (e) => {
    startY.current = e.touches[0].clientY;
    isDragging.current = true;
  };

  const handleTouchMove = (e) => {

    if (!isDragging.current) return;

    currentY.current = e.touches[0].clientY;

    const diff = currentY.current - startY.current;

    if (diff > 0) {
      setTranslateY(diff);
    }

  };

  const handleTouchEnd = () => {

    isDragging.current = false;

    if (translateY > 120) {
      onClose();
      setTranslateY(0);
    } else {
      setTranslateY(0);
    }

  };

  return (
    <div
      className={styles.popupOverlay}
      onClick={onClose}
    >

      <div
        className={styles.popupContent}
        style={{
          transform: `translateY(${translateY}px)`
        }}

        onClick={(e) => e.stopPropagation()}

        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >

        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label="femer la pop up"
        >
          ✕
        </button>

        <div className={styles.popupInner}>
          {children}
        </div>

      </div>

    </div>
  );
}