import type { Translation } from "../i18n/fr.ts";

// L’heure civile et le décalage ISO configurés font autorité. Évite les écarts
// des bases de fuseaux anciennes ou des navigateurs qui masquent le fuseau.
// Le compteur et l’ICS continuent d’utiliser l’instant absolu avec son décalage.
export function formatConfiguredDate(
  value: string,
  locale: string,
  options: Intl.DateTimeFormatOptions,
) {
  const wallClock = new Date(value.replace(/(?:Z|[+-]\d{2}:\d{2})$/, "Z"));
  return new Intl.DateTimeFormat(locale, {
    ...options,
    timeZone: "UTC",
  }).format(wallClock);
}

export function countdown(target: string, now = Date.now()) {
  const total = Math.max(
    0,
    Math.ceil((new Date(target).getTime() - now) / 1000),
  );
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
    finished: total === 0,
  };
}

export type Rsvp = {
  name: string;
  attendance: "" | "yes" | "no";
  companions: number;
  message: string;
};
export function validateRsvp(data: Rsvp, max: number) {
  const errors: Partial<
    Record<keyof Rsvp, "required" | "attendanceRequired" | "companionsInvalid">
  > = {};
  if (!data.name.trim()) errors.name = "required";
  if (!["yes", "no"].includes(data.attendance))
    errors.attendance = "attendanceRequired";
  if (
    data.attendance === "yes" &&
    (!Number.isInteger(data.companions) ||
      data.companions < 0 ||
      data.companions > max)
  )
    errors.companions = "companionsInvalid";
  return errors;
}

export function rsvpMessage(data: Rsvp, t: Translation) {
  return [
    t.waGreeting,
    t.waRsvp,
    "",
    `${t.waName} : ${data.name.trim()}`,
    `${t.waAttendance} : ${data.attendance === "yes" ? t.waYes : t.waNo}`,
    `${t.waCompanions} : ${data.attendance === "yes" ? data.companions : 0}`,
    ...(data.message.trim() ? [`${t.waMessage} : ${data.message.trim()}`] : []),
  ].join("\n");
}

export function whatsappUrl(number: string, message: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

function escapeIcs(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}
function utcDate(value: string | Date) {
  return new Date(value)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}
// RFC 5545: chaque ligne doit rester <= 75 octets, même en arabe.
function foldLine(value: string) {
  let line = "",
    bytes = 0;
  const lines: string[] = [];
  for (const char of value) {
    const size = new TextEncoder().encode(char).length;
    if (bytes + size > 75) {
      lines.push(line);
      line = " ";
      bytes = 1;
    }
    line += char;
    bytes += size;
  }
  lines.push(line);
  return lines.join("\r\n");
}
export function makeIcs(event: {
  id: string;
  start: string;
  end: string;
  title: string;
  location: string;
  description: string;
}) {
  return (
    [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Wedding Invitation//FR",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${escapeIcs(event.id)}@wedding-invitation`,
      `DTSTAMP:${utcDate(new Date())}`,
      `DTSTART:${utcDate(event.start)}`,
      `DTEND:${utcDate(event.end)}`,
      `SUMMARY:${escapeIcs(event.title)}`,
      `LOCATION:${escapeIcs(event.location)}`,
      `DESCRIPTION:${escapeIcs(event.description)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ]
      .map(foldLine)
      .join("\r\n") + "\r\n"
  );
}

export function downloadIcs(contents: string) {
  const url = URL.createObjectURL(
    new Blob([contents], { type: "text/calendar;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "invitation-mariage.ics";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
