const CONSENT_KEY = "cookieConsent";

export function getStoredConsent() {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(CONSENT_KEY);
  return stored ? JSON.parse(stored) : null;
}

export function saveConsent(data) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONSENT_KEY, JSON.stringify(data));
}

export function loadAnalytics() {
  // ici tu peux initialiser Google Analytics ou autre
  console.log("Analytics activés");
}

export function removeAnalyticsCookies() {
  // supprimer les cookies analytics si besoin
  console.log("Cookies analytics supprimés");
}
