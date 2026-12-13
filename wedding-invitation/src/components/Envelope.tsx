import { useRef, useState } from "react";
import { invitation } from "../config/invitation";
import type { Language } from "../config/invitation";
import type { Translation } from "../i18n/fr";
import { Rosette } from "./Rosette";
import { fr } from "../i18n/fr";
import { ar } from "../i18n/ar";

export function Envelope({
  language,
  chooseLanguage,
  t,
  onOpen,
}: {
  language: Language | null;
  chooseLanguage: (language: Language) => void;
  t: Translation;
  onOpen: () => void;
}) {
  const [opening, setOpening] = useState(false);

  const action = useRef<HTMLButtonElement>(null);
  const lang = language ?? "fr";
  const names = invitation.names[lang];
  function open() {
    if (opening) return;
    if (!language) {
      action.current?.focus();
      return;
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onOpen();
      return;
    }
    setOpening(true);
  }

  return (
    <main className={`ceremony-stage ${opening ? "unsealing" : ""}`}>
      <div
        className={language && !opening ? "folio can-open" : "folio"}
        onClick={(event) => {
          if (event.target === event.currentTarget && language) open();
        }}
      >
        <div
          className="paper-insert"
          onAnimationEnd={(event) => {
            if (
              event.target === event.currentTarget &&
              event.animationName === "unfold-card"
            )
              onOpen();
          }}
          aria-hidden="true"
        >
          <div className="painted-card" />
        </div>
        <div className="fold fold-left" aria-hidden="true" />
        <div className="fold fold-right" aria-hidden="true" />
        <div className="fold fold-base" aria-hidden="true" />
        <div className="lid">
          <div className="lid-face" />
          <div className="address-panel">
            <p className="eyebrow">{t.coverTitle}</p>
            <h1>
              {names[0]} <em>&</em> {names[1]}
            </h1>
            <div className="gold-rule" aria-hidden="true">
              ✦
            </div>
          </div>
        </div>
        {language && (
          <button
            className="gate-switch"
            disabled={opening}
            lang={lang === "fr" ? "ar" : "fr"}
            onClick={() => chooseLanguage(lang === "fr" ? "ar" : "fr")}
          >
            {lang === "fr" ? "العربية" : "Français"}
          </button>
        )}
        <button
          type="button"
          className="seal-trigger"
          disabled={opening}
          aria-label={language ? t.open : t.chooseNote}
          onClick={open}
        >
          <span className="wax-ring">
            <Rosette className="signet-flower" />
            <span>{invitation.initials[lang]}</span>
            <svg
              viewBox="0 0 100 35"
              className="signet-branch"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path d="M10 4Q50 48 90 4M29 19Q27 8 19 8Q20 17 29 19M41 24Q39 14 31 13Q32 21 41 24M51 25Q42 29 36 27M71 19Q73 8 81 8Q80 17 71 19M59 24Q61 14 69 13Q68 21 59 24M49 25Q58 29 64 27" />
            </svg>
          </span>
        </button>
        <div className="gate-actions">
          {!language ? (
            <>
              <p>
                {fr.chooseNote}
                <br />
                <span dir="rtl" lang="ar">
                  {ar.chooseNote}
                </span>
              </p>
              <div className="language-choices">
                <button
                  ref={action}
                  className="button"
                  onClick={() => chooseLanguage("fr")}
                  lang="fr"
                >
                  Français
                </button>
                <button
                  className="button button-outline"
                  onClick={() => chooseLanguage("ar")}
                  lang="ar"
                >
                  العربية
                </button>
              </div>
            </>
          ) : (
            <button
              className="button unseal-action"
              disabled={opening}
              onClick={open}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <path d="m3 6 9 7 9-7" />
              </svg>
              {opening ? t.opening : t.open}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
