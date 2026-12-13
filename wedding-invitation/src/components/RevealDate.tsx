import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import type { Translation } from "../i18n/fr";
import { invitation } from "../config/invitation";
import { formatConfiguredDate } from "../utils/invitation";
import { Icon } from "./Decorations";
import { Rosette } from "./Rosette";

function Foil({
  label,
  value,
  revealed,
  onReveal,
}: {
  label: string;
  value: string;
  revealed: boolean;
  onReveal: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const distance = useRef(0);

  function draw(event: PointerEvent<HTMLButtonElement>) {
    const layer = canvas.current;
    if (!layer || revealed) return;
    const context = layer.getContext("2d");
    if (!context) return;
    const box = layer.getBoundingClientRect();
    const x = ((event.clientX - box.left) * layer.width) / box.width;
    const y = ((event.clientY - box.top) * layer.height) / box.height;
    const from = last.current ?? { x, y };
    context.globalCompositeOperation = "destination-out";
    context.lineWidth = 54;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(x, y);
    context.stroke();
    distance.current += Math.hypot(x - from.x, y - from.y);
    last.current = { x, y };
    if (distance.current > 155) onReveal();
  }

  function paint(layer: HTMLCanvasElement | null) {
    if (!layer || canvas.current === layer) return;
    canvas.current = layer;
    const context = layer.getContext("2d");
    if (!context) return;
    const gold = context.createLinearGradient(10, 15, 165, 195);
    ["#a95a26", "#e8ad59", "#ffde99", "#f5c171", "#bd6b2c"].forEach(
      (color, i) => gold.addColorStop(i / 4, color),
    );
    context.fillStyle = gold;
    context.fillRect(0, 0, 200, 200);
    // A speckled layer of foil, drawn once and erased under the finger.
    for (let i = 0; i < 2300; i++) {
      context.fillStyle = i % 2 ? "#fff6cc55" : "#703a1626";
      context.fillRect(Math.random() * 200, Math.random() * 200, 1.4, 1.4);
    }
  }

  return (
    <div className="date-part">
      <button
        type="button"
        className={revealed ? "coin uncovered" : "coin"}
        aria-label={revealed ? label + " " + value : label}
        aria-pressed={revealed}
        onPointerDown={(event) => {
          if (revealed || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          last.current = null;
          draw(event);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId))
            draw(event);
        }}
        onLostPointerCapture={() => {
          last.current = null;
        }}
        onClick={onReveal}
      >
        <span>{value}</span>
        <canvas width="200" height="200" ref={paint} aria-hidden="true" />
        <Rosette />
      </button>
      <span>{label}</span>
    </div>
  );
}

export function RevealDate({
  locale,
  t,
  onCalendar,
}: {
  locale: string;
  t: Translation;
  onCalendar: () => void;
}) {
  const [shown, setShown] = useState([false, false, false]);
  const complete = shown.every(Boolean);
  const parts = [t.day, t.month, t.year];
  const options: Intl.DateTimeFormatOptions[] = [
    { day: "2-digit" },
    { month: "long" },
    { year: "numeric" },
  ];
  return (
    <section className="reveal-date reveal" id="date">
      <p className="eyebrow">{t.saveDate}</p>
      <h2>{t.dateSecret}</h2>
      <p className="scratch-hint" aria-live="polite">
        {complete
          ? formatConfiguredDate(invitation.date, locale, {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          : t.scratch}
      </p>
      <div className="coins">
        {parts.map((label, index) => (
          <Foil
            key={index}
            label={label}
            value={formatConfiguredDate(
              invitation.date,
              locale,
              options[index],
            )}
            revealed={shown[index]}
            onReveal={() =>
              setShown((old) => old.map((v, i) => i === index || v))
            }
          />
        ))}
      </div>
      {complete ? (
        <button className="button calendar-reward" onClick={onCalendar}>
          <Icon name="calendar" />
          {t.calendar}
        </button>
      ) : (
        <button
          className="show-all"
          onClick={() => setShown([true, true, true])}
        >
          {t.showDate}
        </button>
      )}
    </section>
  );
}
