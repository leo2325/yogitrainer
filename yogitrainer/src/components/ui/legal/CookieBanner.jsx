"use client";

import { useEffect, useState } from "react";
import styles from "./cookieBanner.module.css";
import {
  getStoredConsent,
  saveConsent,
  loadAnalytics,
  removeAnalyticsCookies,
} from "../../utils/consentManager";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const consent = getStoredConsent();

    if (!consent) {
      setVisible(true);
    } else if (consent.analytics) {
      loadAnalytics();
    }
  }, []);

  const handleSave = (data) => {
    saveConsent({
      ...data,
      necessary: true,
      date: new Date().toISOString(),
    });

    if (data.analytics) {
      loadAnalytics();
    } else {
      removeAnalyticsCookies();
    }

    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className={styles.banner}>
      <div className={styles.content}>
        <p className={styles.text}>
          Nous utilisons des cookies nécessaires au bon fonctionnement du site
          et, avec votre accord, des cookies de mesure d’audience.
          Vous pouvez accepter, refuser ou personnaliser vos choix.
        </p>

        {!customize ? (
          <div className={styles.buttons}>
            <button
              onClick={() => handleSave({ analytics: true })}
              className={styles.primary}
              aria-label="accepter les cookies"
            >
              Accepter
            </button>

            <button
              onClick={() => handleSave({ analytics: false })}
              className={styles.secondary}
              aria-label="refuser les cookies"

            >
              Refuser
            </button>

            <button
              onClick={() => setCustomize(true)}
              className={styles.link}
              aria-label="personnaliser les cookies"
            >
              Personnaliser
            </button>
          </div>
        ) : (
          <div className={styles.customBox}>
            <label>
              <input type="checkbox" checked disabled />
              Cookies nécessaires (obligatoires)
            </label>

            <label>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
              Mesure d’audience
            </label>

            <div className={styles.buttons}>
              <button
                onClick={() => handleSave({ analytics })}
                className={styles.primary}
                aria-label="enregistrer"
              >
                Enregistrer
              </button>

              <button
                onClick={() => setCustomize(false)}
                className={styles.link}
                aria-label="retour"
              >
                Retour
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
