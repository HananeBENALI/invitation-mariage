import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { invitation as config } from "./config/invitation";
import type { Language } from "./config/invitation";
import { fr } from "./i18n/fr";
import { ar } from "./i18n/ar";
import { Botanical, Icon } from "./components/Decorations";
import { RevealDate } from "./components/RevealDate";
import { Envelope } from "./components/Envelope";
import { Gifts, RsvpForm } from "./components/Forms";
import {
  countdown,
  downloadIcs,
  formatConfiguredDate,
  makeIcs,
  whatsappUrl,
} from "./utils/invitation";

const languageKey = "wedding-invitation-language";
function savedLanguage(): Language | null {
  try {
    const value = localStorage.getItem(languageKey);
    return value === "fr" || value === "ar" ? value : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language | null>(savedLanguage);
  const [opened, setOpened] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [shareStatus, setShareStatus] = useState<
    "copied" | "copyManual" | "shareError" | ""
  >("");
  const [playing, setPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lang = language || "fr";
  const t = lang === "fr" ? fr : ar;
  const names = config.names[lang];
  const expired = now >= new Date(config.expiresAt).getTime();
  const locale = lang === "fr" ? "fr-FR" : "ar-MA";
  const formatDate = (date: string, options: Intl.DateTimeFormatOptions) =>
    formatConfiguredDate(date, locale, options);
  const longDate = formatDate(config.date, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const remaining = countdown(config.date, now);
  const shareUrl =
    config.shareUrl || `${window.location.origin}${window.location.pathname}`;
  const theme = Object.fromEntries([
    ...Object.entries(config.colors).map(([key, value]) => [`--${key}`, value]),
    ...Object.entries(config.artwork).map(([key, path]) => [
      `--${key}`,
      `url("${new URL(path, document.baseURI).href}")`,
    ]),
  ]) as CSSProperties;

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = `${names[0]} & ${names[1]} · ${t.invitation}`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", config.texts.romantic[lang].replace("\n", " "));
  }, [lang, names, t]);
  useEffect(() => {
    if (!opened || expired) return;
    heading.current?.focus({ preventScroll: true });
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.add("reveal-ready");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [opened, expired]);
  useEffect(() => {
    if (expired) {
      audio.current?.pause();
      setPlaying(false);
    }
  }, [expired]);

  function chooseLanguage(next: Language) {
    setLanguage(next);
    setShareStatus("");
    try {
      localStorage.setItem(languageKey, next);
    } catch {
      /* Navigation privée : la session reste utilisable. */
    }
  }
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareStatus("copied");
    } catch {
      setShareStatus("copyManual");
    }
  }
  async function share() {
    if (!navigator.share) {
      await copyLink();
      return;
    }
    try {
      await navigator.share({
        title: `${names[0]} & ${names[1]}`,
        text: config.texts.romantic[lang],
        url: shareUrl,
      });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError"))
        setShareStatus("shareError");
    }
  }
  async function toggleMusic() {
    if (!audio.current) return;
    if (playing) {
      audio.current.pause();
      setPlaying(false);
      return;
    }
    try {
      audio.current.volume = config.music.volume;
      await audio.current.play();
      setPlaying(true);
      setMusicError(false);
    } catch {
      setMusicError(true);
    }
  }
  function calendar() {
    downloadIcs(
      makeIcs({
        id: config.id,
        start: config.date,
        end: config.endDate,
        title: `${t.wedding} · ${names.join(" & ")}`,
        location: `${config.venue.name[lang]}, ${config.venue.address[lang]}`,
        description: config.texts.romantic[lang],
      }),
    );
  }

  const header = (
    <header className="site-header">
      <a
        className="monogram"
        href={opened ? "#top" : "#main-content"}
        aria-label={names.join(" & ")}
      >
        {config.initials[lang]}
      </a>
      {opened && !expired && (
        <nav aria-label={t.invitation}>
          <a href="#day">{t.navDay}</a>
          {config.sections.schedule && <a href="#schedule">{t.navSchedule}</a>}
          {config.sections.rsvp && (
            <a href="#rsvp" className="nav-rsvp">
              {t.navRsvp}
            </a>
          )}
        </nav>
      )}
      <div className="language-switch" role="group" aria-label={t.language}>
        <button
          lang="fr"
          aria-pressed={lang === "fr"}
          onClick={() => chooseLanguage("fr")}
        >
          FR
        </button>
        <span aria-hidden="true">/</span>
        <button
          lang="ar"
          aria-pressed={lang === "ar"}
          onClick={() => chooseLanguage("ar")}
        >
          عربي
        </button>
      </div>
    </header>
  );
  return (
    <div
      className={`app ${!opened && !expired ? "at-gate" : "in-album"}`}
      style={theme}
    >
      <a href="#main-content" className="skip-link">
        {t.skip}
      </a>
      {expired && header}
      {expired ? (
        <main id="main-content" className="expired">
          <Botanical />
          <p className="eyebrow">{t.withLove}</p>
          <h1>{t.expiredTitle}</h1>
          <p>{t.expired}</p>
          <span className="signature">{names.join(" & ")}</span>
        </main>
      ) : !opened ? (
        <div id="main-content">
          <Envelope
            language={language}
            chooseLanguage={chooseLanguage}
            t={t}
            onOpen={() => {
              setOpened(true);
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
          />
        </div>
      ) : (
        <main id="main-content">
          <section className="palace-cover" id="top">
            <div className="lanterns" aria-hidden="true" />
            <div className="palace-copy">
              <p className="eyebrow">{t.wedding}</p>
              <h1 ref={heading} tabIndex={-1}>
                {names[0]} <em>&</em> {names[1]}
              </h1>
              <p className="love-line">{config.texts.romantic[lang]}</p>
              <a href="#date" className="button">
                <Icon name="calendar" />
                {t.discoverDate}
              </a>
            </div>
          </section>
          {header}
          <RevealDate t={t} locale={locale} onCalendar={calendar} />
          {config.sections.countdown && (
            <section className="countdown-section reveal">
              <p className="eyebrow">{t.countdownTitle}</p>
              {remaining.finished ? (
                <h2>{config.texts.celebration[lang]}</h2>
              ) : (
                <div className="countdown" role="timer" aria-live="off">
                  {(["days", "hours", "minutes", "seconds"] as const).map(
                    (unit) => (
                      <div key={unit}>
                        <span className="count-number">
                          {remaining[unit].toLocaleString(locale, {
                            minimumIntegerDigits: 2,
                          })}
                        </span>
                        <span className="count-unit">{t[unit]}</span>
                      </div>
                    ),
                  )}
                </div>
              )}
            </section>
          )}
          <section className="couple-spread reveal">
            <div className="portrait">
              <img
                src={config.photo}
                alt={config.photoAlt[lang]}
                loading="lazy"
              />
            </div>
            <div className="letter-copy">
              <p className="eyebrow">{t.together}</p>
              <h2>{names.join(" & ")}</h2>
              <p className="album-date">{longDate}</p>
              {config.sections.story && (
                <>
                  <p>{config.texts.story[lang]}</p>
                  <p className="story-closing">
                    {config.texts.storyClosing[lang]}
                  </p>
                </>
              )}
              {config.sections.rsvp && (
                <a className="button" href="#rsvp">
                  <Icon name="heart" />
                  {t.navRsvp}
                </a>
              )}
            </div>
          </section>
          <section id="day" className="day-section section reveal">
            <div className="section-heading">
              <p className="eyebrow">{t.detailsEyebrow}</p>
              <h2>{t.detailsTitle}</h2>
            </div>
            <div className="details-grid">
              <div>
                <Icon name="calendar" size={30} />
                <span className="eyebrow">{t.dateLabel}</span>
                <h3>{formatDate(config.date, { weekday: "long" })}</h3>
                <p>{longDate}</p>
              </div>
              <div>
                <Icon name="clock" size={30} />
                <span className="eyebrow">{t.timeLabel}</span>
                <h3>
                  {formatDate(config.date, {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false,
                  })}
                </h3>
                <p>{config.timeZoneLabel[lang]}</p>
              </div>
              <div>
                <Icon name="pin" size={30} />
                <span className="eyebrow">{t.venueLabel}</span>
                <h3>{config.venue.name[lang]}</h3>
                <p>{config.venue.address[lang]}</p>
              </div>
            </div>
            {config.venue.dressCode[lang] && (
              <p className="dress-code">
                <Icon name="sparkles" />
                {t.dressCode} : {config.venue.dressCode[lang]}
              </p>
            )}
            <button className="button button-outline" onClick={calendar}>
              <Icon name="calendar" />
              {t.calendar}
            </button>
          </section>
          {config.sections.schedule && (
            <section id="schedule" className="schedule-section section reveal">
              <div className="section-heading">
                <p className="eyebrow">{t.scheduleEyebrow}</p>
                <h2>{t.scheduleTitle}</h2>
              </div>
              <ol className="timeline">
                {config.schedule.map((item) => (
                  <li key={item.time}>
                    <time dir="ltr">{item.time}</time>
                    <span className="timeline-icon">
                      <Icon name={item.icon} />
                    </span>
                    <div>
                      <h3>{item.title[lang]}</h3>
                      <p>{item.detail[lang]}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Botanical className="timeline-sprig" />
            </section>
          )}
          {config.sections.location && (
            <section className="location-section reveal" id="location">
              <div
                className="garden-illustration"
                role="img"
                aria-label={t.mapLabel}
              />
              <div className="location-copy">
                <p className="eyebrow">{t.locationEyebrow}</p>
                <h2>{t.locationTitle}</h2>
                <h3>{config.venue.name[lang]}</h3>
                <p>{config.venue.address[lang]}</p>
                <p>{config.venue.note[lang]}</p>
                <a
                  className="button button-outline"
                  href={config.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="pin" />
                  {t.directions}
                </a>
              </div>
            </section>
          )}
          {config.sections.gifts && <Gifts language={lang} t={t} />}
          {config.sections.rsvp && (
            <RsvpForm
              t={t}
              deadline={formatDate(config.rsvpDeadline, {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
              closed={now > new Date(config.rsvpDeadline).getTime()}
            />
          )}
          {config.sections.contact && (
            <section className="contact-section section reveal">
              <p className="eyebrow">{t.contactTitle}</p>
              <div className="contact-buttons">
                <a
                  className="text-button"
                  href={whatsappUrl(config.whatsappNumber, t.waContact)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="chat" />
                  {t.contact}
                </a>
                <button className="text-button" onClick={share}>
                  <Icon name="share" />
                  {t.share}
                </button>
                <button className="text-button" onClick={copyLink}>
                  <Icon name="copy" />
                  {t.copy}
                </button>
              </div>
              <div role="status">
                {shareStatus && <p>{t[shareStatus]}</p>}
                {shareStatus === "copyManual" && (
                  <input
                    aria-label={t.copy}
                    value={shareUrl}
                    readOnly
                    onFocus={(e) => e.target.select()}
                  />
                )}
              </div>
            </section>
          )}
          <footer className="footer">
            <Botanical />
            <p className="eyebrow">{t.withLove}</p>
            <h2>{config.texts.thanks[lang]}</h2>
            <p>{config.texts.thanksNote[lang]}</p>
            <span className="signature">{names.join(" & ")}</span>
            <div className="footer-bottom">
              <span>{longDate}</span>
              <a href="#top">{t.backTop}</a>
            </div>
          </footer>
        </main>
      )}
      {config.sections.music &&
        config.music.src &&
        language &&
        opened &&
        !expired && (
          <>
            <audio
              ref={audio}
              src={config.music.src}
              loop
              preload="none"
              onError={() => {
                setMusicError(true);
                setPlaying(false);
              }}
            />
            <button
              className="music-toggle"
              aria-label={playing ? t.musicPause : t.musicPlay}
              aria-pressed={playing}
              onClick={toggleMusic}
            >
              <Icon name={playing ? "pause" : "music"} />
            </button>
            {musicError && (
              <p className="music-error" role="status">
                {t.musicError}
              </p>
            )}
          </>
        )}
    </div>
  );
}
