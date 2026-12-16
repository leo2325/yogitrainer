"use client";

import styles from "./videoPlayer.module.css";

export default function VideoPlayer() {
  return (
    <div className={styles.videoContainer}>
      <video
        src="/videos/zanzibarSunset.mp4"
        autoPlay
        loop
        muted
        playsInline
      >
      </video>
    </div>
  );
}
