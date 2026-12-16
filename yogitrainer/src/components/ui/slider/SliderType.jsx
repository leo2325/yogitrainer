
import { useEffect, useRef, useState } from "react";
import styles from "./sliderType.module.css";

const SPEED = 96; // Vitesse commune en pixels par seconde

export default function SliderType({
  images = [],
  className = "",
}) {
  const trackRef = useRef(null);
  const [duration, setDuration] = useState(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateDuration = () => {
      const distance = track.scrollWidth / 2;

      if (distance > 0) {
        setDuration(`${distance / SPEED}s`);
      }
    };

    updateDuration();

    const observer = new ResizeObserver(updateDuration);
    observer.observe(track);

    const imageElements = track.querySelectorAll("img");
    imageElements.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", updateDuration);
      }
    });

    return () => {
      observer.disconnect();
      imageElements.forEach((img) => {
        img.removeEventListener("load", updateDuration);
      });
    };
  }, [images]);

  if (images.length === 0) return null;

  const slides = [...images, ...images];

  return (
    <div className={`${styles.slider_container} ${className}`}>
      <div
        ref={trackRef}
        className={styles.slider_track}
        style={{
          "--slide-count": images.length,
          animationDuration: duration || "24s",
        }}
      >
        {slides.map((src, index) => (
          <div className={styles.slide} key={`${src}-${index}`}>
            <img
              src={src}
              alt={`Photo ${index % images.length + 1}`}
              className={styles.slider_img}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              width={600}
              height={400}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
