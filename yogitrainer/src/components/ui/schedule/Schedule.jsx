"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./schedule.module.css";
import StickerToday from "../stickers/StickerToday";
import StickerNext from "../stickers/StickerNext";
import CommonBtn from "../../ui/btn/CommonBtn";

export default function Schedule({ scheduleData }) {

  const [openLesson, setOpenLesson] = useState(null);
  const [nextLessonId, setNextLessonId] = useState(null);
  const todayRef = useRef(null);

  const toggleLesson = (lessonId) => {
    setOpenLesson((prev) => (prev === lessonId ? null : lessonId));
  };

  useEffect(() => {

    const now = new Date();

    const days = [
      "Dimanche",
      "Lundi",
      "Mardi",
      "Mercredi",
      "Jeudi",
      "Vendredi",
      "Samedi",
    ];

    const currentDayIndex = now.getDay();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    let found = null;

    scheduleData.forEach((day) => {

      const dayIndex = days.indexOf(day.day);

      day.lessons.forEach((lesson, i) => {

        const lessonHour = parseInt(lesson.start.replace("h", ""));
        const lessonMinutes = lessonHour * 60;

        const lessonId = `${day.day}-${i}`;

        if (
          dayIndex > currentDayIndex ||
          (dayIndex === currentDayIndex && lessonMinutes > currentMinutes)
        ) {
          if (!found) found = lessonId;
        }

      });

    });

    if (found) {
      setNextLessonId(found);
      setOpenLesson(found);
    }

    setTimeout(() => {
      todayRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 200);

  }, [scheduleData]);

  const todayIndex = new Date().getDay();

  const days = [
    "Dimanche",
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi",
  ];

  const todayName = days[todayIndex];

  return (
    <div className={styles.scheduleContainer}>

      {scheduleData.map((day) => {

        const isToday = day.day === todayName;

        return (

          <div
            className={styles.scheduleDayBlock}
            key={day.day}
            ref={isToday ? todayRef : null}
          >

            <h4 className={`${styles.scheduleDayTitle} ${isToday ? styles.today : ""}`}>

              {day.day}

              {isToday && <StickerToday />}

            </h4>

            {day.lessons.map((lesson, i) => {

              const lessonId = `${day.day}-${i}`;
              const isOpen = openLesson === lessonId;
              const isNext = nextLessonId === lessonId;

              // 🔥 séparation booking
              const primary = lesson.bookingOptions?.find(opt => opt.label);
              const partners = lesson.bookingOptions?.filter(opt => !opt.label);

              return (

                <div className={styles.lessonBlock} key={lessonId}>

                  <button
                    className={styles.scheduleLesson}
                    onClick={() => toggleLesson(lessonId)}
                  >
                    <div className={styles.scheduleInfo}>
                      <p className={styles.scheduleTime}>De {lesson.start} à {lesson.end}</p>
                      <p className={styles.scheduleInfoTitle}>{lesson.title}</p>
                      <p className={styles.scheduleInfoLocation}>{lesson.location}</p>
                      {isNext && <StickerNext />}
                    </div>
                  </button>

                  <div className={`${styles.accordion} ${isOpen ? styles.open : ""}`}>

                    <div className={styles.bookingOptions}>

                      {/* 🔹 CTA principal */}
                      {primary && (
                        <CommonBtn
                          href={primary.link}
                          target="_blank"
                          className={styles.primaryBookingButton}
                        >
                          {primary.label}
                        </CommonBtn>
                      )}

                      {/* 🔹 partenaires */}
                      {partners?.length > 0 && (
                        <div className={styles.partnerRow}>
                          {partners.map((opt, idx) => (
                            <a
                              key={idx}
                              className={styles.partnerButton}
                              href={opt.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <img
                                className={styles.bookingLogo}
                                src={opt.image}
                                alt={opt.alt}
                              />
                            </a>
                          ))}
                        </div>
                      )}

                    </div>

                  </div>

                </div>

              );

            })}

          </div>

        );

      })}

    </div>
  );
}