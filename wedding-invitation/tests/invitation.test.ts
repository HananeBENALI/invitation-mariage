import test from "node:test";
import assert from "node:assert/strict";
import {
  countdown,
  formatConfiguredDate,
  makeIcs,
  rsvpMessage,
  validateRsvp,
  whatsappUrl,
} from "../src/utils/invitation.ts";
import { fr } from "../src/i18n/fr.ts";
import { ar } from "../src/i18n/ar.ts";
import { invitation } from "../src/config/invitation.ts";

test("compte à rebours : décalage UTC, décomposition et passage à zéro", () => {
  const target = "2027-06-19T18:00:00+01:00";
  assert.equal(countdown(target, Date.parse(target) - 1).finished, false);
  assert.deepEqual(countdown(target, Date.parse("2027-06-18T15:57:56Z")), {
    days: 1,
    hours: 1,
    minutes: 2,
    seconds: 4,
    finished: false,
  });
  for (const time of ["2027-06-19T17:00:00Z", "2027-06-20T17:00:00Z"]) {
    assert.deepEqual(countdown(target, Date.parse(time)), {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      finished: true,
    });
  }
});

test("heure du faire-part stable même si le navigateur impose un autre fuseau", () => {
  assert.equal(
    formatConfiguredDate(invitation.date, "fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }),
    "18:00",
  );
  assert.equal(
    formatConfiguredDate("2027-06-20T00:30:00+01:00", "fr-FR", {
      day: "numeric",
      month: "long",
    }),
    "20 juin",
  );
});

test("RSVP : champs obligatoires et limites réelles des accompagnants", () => {
  assert.deepEqual(
    validateRsvp({ name: "  ", attendance: "", companions: 0, message: "" }, 3),
    { name: "required", attendance: "attendanceRequired" },
  );
  for (const companions of [-1, 4, 1.5, NaN]) {
    assert.equal(
      validateRsvp(
        { name: "Invité", attendance: "yes", companions, message: "" },
        3,
      ).companions,
      "companionsInvalid",
    );
  }
  assert.deepEqual(
    validateRsvp(
      { name: "Invité", attendance: "yes", companions: 3, message: "" },
      3,
    ),
    {},
  );
  assert.deepEqual(
    validateRsvp(
      { name: "Invité", attendance: "no", companions: 0, message: "" },
      3,
    ),
    {},
  );
});

test("WhatsApp : contenu français/arabe et encodage sans perte", () => {
  for (const t of [fr, ar]) {
    const message = rsvpMessage(
      {
        name: "  آية & Inès  ",
        attendance: "no",
        companions: 3,
        message: "Merci !\nشكرًا ❤️",
      },
      t,
    );
    assert.ok(message.includes(`${t.waName} : آية & Inès`));
    assert.ok(message.includes(`${t.waCompanions} : 0`));
    assert.ok(message.includes(`${t.waAttendance} : ${t.waNo}`));
    const url = new URL(whatsappUrl("+212 600 000 000", message));
    assert.equal(url.hostname, "wa.me");
    assert.equal(url.pathname, "/212600000000");
    assert.equal(url.searchParams.get("text"), message);
  }
});

test("ICS : UTC, échappement, CRLF et pliage Unicode à 75 octets", () => {
  const title = "حفل زفاف إيناس وآدم ".repeat(15);
  const ics = makeIcs({
    id: "test",
    start: invitation.date,
    end: invitation.endDate,
    title,
    location: "Jardin, Marrakech; Maroc",
    description: "Une ligne\nUne autre \\ fin",
  });
  assert.ok(ics.includes("DTSTART:20270619T170000Z\r\n"));
  assert.ok(ics.includes("DTEND:20270620T010000Z\r\n"));
  assert.ok(ics.includes("LOCATION:Jardin\\, Marrakech\\; Maroc"));
  assert.ok(ics.includes("DESCRIPTION:Une ligne\\nUne autre \\\\ fin"));
  assert.ok(ics.replace(/\r\n /g, "").includes(`SUMMARY:${title}`));
  assert.ok(ics.endsWith("END:VCALENDAR\r\n"));
  for (const line of ics.split("\r\n"))
    assert.ok(Buffer.byteLength(line) <= 75);
});

test("toutes les traductions sont présentes dans les deux langues", () => {
  assert.deepEqual(Object.keys(ar).sort(), Object.keys(fr).sort());
  for (const value of [...Object.values(ar), ...Object.values(fr)])
    assert.ok(value.trim());
});

test("configuration de démonstration : dates ordonnées et identifiants uniques", () => {
  assert.ok(Date.parse(invitation.rsvpDeadline) < Date.parse(invitation.date));
  assert.ok(Date.parse(invitation.date) < Date.parse(invitation.endDate));
  assert.ok(Date.parse(invitation.endDate) < Date.parse(invitation.expiresAt));
  assert.equal(
    new Set(invitation.gifts.map((g) => g.id)).size,
    invitation.gifts.length,
  );
  assert.doesNotThrow(() =>
    new Intl.DateTimeFormat("ar-MA", { timeZone: invitation.timeZone }).format(
      new Date(invitation.date),
    ),
  );
});
