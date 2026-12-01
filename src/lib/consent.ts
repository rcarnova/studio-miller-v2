const GA_ID = "G-PWN0N46V6F";
const KEY = "sm-cookie-consent";
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 182; // circa 6 mesi, poi la scelta viene richiesta di nuovo

export type Consent = "granted" | "denied";
export const OPEN_PREFS_EVENT = "sm:open-cookie-preferences";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean;
  }
}

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const { value, at } = JSON.parse(raw) as { value: Consent; at: number };
    if (Date.now() - at > MAX_AGE_MS) return null;
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function saveConsent(value: Consent) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ value, at: Date.now() }));
  } catch {
    /* storage non disponibile: la scelta vale solo per questa visita */
  }
}

let loaded = false;
export function loadAnalytics() {
  if (loaded || typeof document === "undefined") return;
  loaded = true;
  window[`ga-disable-${GA_ID}`] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

function clearAnalyticsCookies() {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_") || name === "_gid") {
      domains.forEach((d) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
      });
    }
  });
}

export function setConsent(value: Consent) {
  const wasGranted = readConsent() === "granted" || loaded;
  saveConsent(value);
  if (value === "granted") {
    loadAnalytics();
  } else if (wasGranted) {
    window[`ga-disable-${GA_ID}`] = true;
    clearAnalyticsCookies();
    location.reload();
  }
}

export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_PREFS_EVENT));
}
