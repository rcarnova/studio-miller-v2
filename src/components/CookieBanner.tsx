import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { loadAnalytics, OPEN_PREFS_EVENT, readConsent, setConsent, type Consent } from "@/lib/consent";

export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const current = readConsent();
    if (current === "granted") loadAnalytics();
    if (current === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_PREFS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_PREFS_EVENT, reopen);
  }, []);

  const choose = (value: Consent) => {
    setOpen(false);
    setConsent(value);
  };

  if (!open) return null;

  const btn =
    "inline-flex items-center justify-center border border-background/70 px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] hover:bg-background hover:text-foreground transition-colors duration-300";

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Preferenze cookie"
      className="fixed inset-x-0 bottom-0 z-50 bg-foreground text-background shadow-2xl"
    >
      <div className="container-editorial py-6 md:py-7 flex flex-col md:flex-row md:items-center gap-5 md:gap-10 relative">
        <button
          type="button"
          onClick={() => choose("denied")}
          aria-label="Chiudi e rifiuta i cookie statistici"
          className="absolute right-4 top-4 md:static md:order-last opacity-70 hover:opacity-100 transition-opacity"
        >
          <X size={20} />
        </button>
        <p className="text-sm leading-relaxed text-background/85 max-w-3xl pr-8 md:pr-0">
          Usiamo cookie tecnici, necessari al funzionamento del sito, e, solo se accetti, cookie statistici di Google Analytics per
          capire come viene usato il sito. Chiudendo questo avviso rifiuti i cookie statistici. Puoi cambiare idea in qualsiasi
          momento dal link "Preferenze cookie" nel footer.{" "}
          <Link to="/privacy" className="underline underline-offset-4 hover:text-background">
            Informativa privacy e cookie
          </Link>
        </p>
        <div className="flex gap-3 shrink-0">
          <button type="button" onClick={() => choose("denied")} className={btn}>
            Rifiuta
          </button>
          <button type="button" onClick={() => choose("granted")} className={btn}>
            Accetta
          </button>
        </div>
      </div>
    </div>
  );
}
