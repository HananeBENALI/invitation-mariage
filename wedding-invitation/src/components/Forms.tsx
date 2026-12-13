import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { invitation } from "../config/invitation";
import type { Gift, Language } from "../config/invitation";
import type { Translation } from "../i18n/fr";
import { rsvpMessage, validateRsvp, whatsappUrl } from "../utils/invitation";
import type { Rsvp } from "../utils/invitation";
import { Icon } from "./Decorations";

function openWhatsApp(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}
function Prepared({ url, t }: { url: string; t: Translation }) {
  return url ? (
    <div className="prepared" role="status">
      <p>{t.whatsappReady}</p>
      <a href={url} target="_blank" rel="noopener noreferrer">
        {t.popupBlocked}
      </a>
    </div>
  ) : null;
}

export function Gifts({ language, t }: { language: Language; t: Translation }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState<"required" | "giftRequired" | "">("");
  const [url, setUrl] = useState("");
  useEffect(() => {
    setUrl("");
  }, [language]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected.length) {
      setError("giftRequired");
      document.getElementById(`gift-${invitation.gifts[0]?.id}`)?.focus();
      return;
    }
    if (!name.trim()) {
      setError("required");
      document.getElementById("gift-name")?.focus();
      return;
    }
    setError("");
    const names = invitation.gifts
      .filter((gift) => selected.includes(gift.id))
      .map((gift) => `• ${gift.name[language]}`)
      .join("\n");
    const link = whatsappUrl(
      invitation.whatsappNumber,
      `${t.waGreeting}\n${t.waName} : ${name.trim()}\n${t.waGifts}\n${names}\n\n${t.waGiftEnd}`,
    );
    setUrl(link);
    openWhatsApp(link);
  }
  return (
    <section id="gifts" className="section gifts-section reveal">
      <div className="section-heading">
        <p className="eyebrow">{t.giftsEyebrow}</p>
        <h2>{t.giftsTitle}</h2>
        <p>{t.giftsIntro}</p>
      </div>
      <form onSubmit={submit} noValidate>
        <fieldset className="gift-grid">
          <legend className="sr-only">{t.giftsTitle}</legend>
          {invitation.gifts.map((item, index) => {
            const gift: Gift = item;
            return (
              <label
                className={`gift-card ${selected.includes(gift.id) ? "selected" : ""}`}
                key={gift.id}
              >
                <input
                  id={`gift-${gift.id}`}
                  type="checkbox"
                  checked={selected.includes(gift.id)}
                  onChange={(event) => {
                    setSelected(
                      event.target.checked
                        ? [...selected, gift.id]
                        : selected.filter((id) => id !== gift.id),
                    );
                    setUrl("");
                    setError("");
                  }}
                  aria-describedby={
                    error === "giftRequired" ? "gift-error" : undefined
                  }
                />
                <div className={`gift-art gift-art-${index}`}>
                  {gift.image ? (
                    <img src={gift.image} alt="" loading="lazy" />
                  ) : (
                    <Icon
                      name={["sun", "glass", "leaf"][index % 3]}
                      size={54}
                    />
                  )}
                </div>
                <div className="gift-body">
                  <h3>{gift.name[language]}</h3>
                  {gift.description && <p>{gift.description[language]}</p>}
                  {gift.price && <span>{gift.price[language]}</span>}
                </div>
              </label>
            );
          })}
        </fieldset>
        <div className="gift-action">
          <label htmlFor="gift-name">
            {t.giftName}
            <input
              id="gift-name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setUrl("");
              }}
              placeholder={t.giftNamePlaceholder}
              autoComplete="name"
              maxLength={100}
              required
              aria-invalid={error === "required"}
              aria-describedby={error === "required" ? "gift-error" : undefined}
            />
          </label>
          <button className="button" type="submit">
            <Icon name="chat" />
            {t.giftButton}
          </button>
        </div>
        {error && (
          <p className="error" id="gift-error" role="alert">
            {t[error]}
          </p>
        )}
        <p className="fine-print">{t.giftsNote}</p>
        <Prepared url={url} t={t} />
      </form>
    </section>
  );
}

export function RsvpForm({
  t,
  deadline,
  closed,
}: {
  t: Translation;
  deadline: string;
  closed: boolean;
}) {
  const [data, setData] = useState<Rsvp>({
    name: "",
    attendance: "",
    companions: 0,
    message: "",
  });
  const [errors, setErrors] = useState<ReturnType<typeof validateRsvp>>({});
  const [url, setUrl] = useState("");
  useEffect(() => {
    setUrl("");
  }, [t]);
  function update<K extends keyof Rsvp>(key: K, value: Rsvp[K]) {
    setData((old) => ({
      ...old,
      [key]: value,
      ...(key === "attendance" && value === "no" ? { companions: 0 } : {}),
    }));
    setUrl("");
    setErrors((old) => ({ ...old, [key]: undefined }));
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (closed) return;
    const nextErrors = validateRsvp(data, invitation.maxCompanions);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const key = Object.keys(nextErrors)[0];
      document
        .getElementById(key === "attendance" ? "attendance-yes" : `rsvp-${key}`)
        ?.focus();
      return;
    }
    const link = whatsappUrl(invitation.whatsappNumber, rsvpMessage(data, t));
    setUrl(link);
    openWhatsApp(link);
  }
  return (
    <section id="rsvp" className="rsvp-section reveal">
      <div className="rsvp-intro">
        <p className="eyebrow">{t.rsvpEyebrow}</p>
        <h2>{t.rsvpTitle}</h2>
        <p>{t.rsvpIntro}</p>
        <div className="deadline">
          <Icon name="calendar" />
          <span>
            {t.deadline}
            <strong>{deadline}</strong>
          </span>
        </div>
        <Icon name="leaf" size={90} />
      </div>
      {closed ? (
        <div className="rsvp-form">
          <p>{t.deadlinePassed}</p>
          <a
            className="button"
            href={whatsappUrl(invitation.whatsappNumber, t.waContact)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.contact}
          </a>
        </div>
      ) : (
        <form className="rsvp-form" onSubmit={submit} noValidate>
          <label htmlFor="rsvp-name">
            {t.name}
            <input
              id="rsvp-name"
              value={data.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder={t.namePlaceholder}
              autoComplete="name"
              maxLength={100}
              required
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
          </label>
          {errors.name && (
            <p id="name-error" className="error" role="alert">
              {t[errors.name]}
            </p>
          )}
          <fieldset
            className="attendance"
            aria-describedby={
              errors.attendance ? "attendance-error" : undefined
            }
          >
            <legend>{t.attendance}</legend>
            {(["yes", "no"] as const).map((value) => (
              <label
                key={value}
                className={data.attendance === value ? "chosen" : ""}
              >
                <input
                  id={`attendance-${value}`}
                  type="radio"
                  name="attendance"
                  value={value}
                  checked={data.attendance === value}
                  onChange={() => update("attendance", value)}
                  required
                  aria-invalid={!!errors.attendance}
                />
                {t[value]}
              </label>
            ))}
          </fieldset>
          {errors.attendance && (
            <p id="attendance-error" className="error" role="alert">
              {t[errors.attendance]}
            </p>
          )}
          {data.attendance === "yes" && (
            <label htmlFor="rsvp-companions">
              {t.companions}
              <select
                id="rsvp-companions"
                value={data.companions}
                onChange={(e) => update("companions", Number(e.target.value))}
                aria-invalid={!!errors.companions}
                aria-describedby="companions-hint"
              >
                {Array.from(
                  { length: invitation.maxCompanions + 1 },
                  (_, i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ),
                )}
              </select>
              <span className="field-hint" id="companions-hint">
                {invitation.maxCompanions} {t.companionHint}
              </span>
            </label>
          )}
          {errors.companions && (
            <p className="error" role="alert">
              {t[errors.companions]}
            </p>
          )}
          <label htmlFor="rsvp-message">
            {t.message} <span className="optional">{t.optional}</span>
            <textarea
              id="rsvp-message"
              rows={3}
              value={data.message}
              onChange={(e) => update("message", e.target.value)}
              placeholder={t.messagePlaceholder}
              maxLength={1000}
            />
          </label>
          <button className="button" type="submit">
            <Icon name="chat" />
            {t.rsvpButton}
          </button>
          <p className="fine-print">{t.whatsappNote}</p>
          <Prepared url={url} t={t} />
        </form>
      )}
    </section>
  );
}
