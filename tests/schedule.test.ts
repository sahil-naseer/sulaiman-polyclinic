// Run with: npm test
// Instants are written with +05:30 so they read as India time.

import { test } from "node:test";
import assert from "node:assert/strict";
import { doctors } from "@/data/clinic";
import {
  clinicClock,
  dateLabel,
  doctorsInToday,
  formatTime,
  isOpenNow,
  nextSlot,
  opdShort,
  slotLabel,
  nextOpdDates,
  nextSpecialist,
  opdSummary,
  sessionStatus,
  timeSlots,
  weekdayOf,
} from "@/lib/schedule";

const byId = (id: string) => doctors.find((d) => d.id === id)!;
const sajad = byId("peerzada-sajad"); // Mon(1), Wed(3), Thu(4), Sat(6) 16:00-20:00
const shafiq = byId("syed-shafiq-alam"); // Tue(2), Thu(4), Sat(6) 16:00-20:00
const nishi = byId("nishi-singh"); // Visiting camps only (opd: [])
const at = (iso: string) => new Date(iso);

test("weekdays and labels", () => {
  assert.equal(weekdayOf("2026-10-23"), 5);
  assert.equal(weekdayOf("2026-10-25"), 0);
  assert.equal(dateLabel("2026-10-24"), "Saturday, 24 October");
});

test("clinic clock uses India time, not the server's", () => {
  const c = clinicClock(at("2026-10-24T01:30:00+05:30"));
  assert.equal(c.dateKey, "2026-10-24");
  assert.equal(c.weekday, 6);
  assert.equal(c.minutes, 90);
});

test("who's in today and who's next", () => {
  const ids = (iso: string) => doctorsInToday(doctors, at(iso)).map((x) => x.doctor.id);
  assert.ok(ids("2026-10-23T10:00:00+05:30").includes("bashir-ahmad-bhat")); // Friday
  assert.ok(ids("2026-10-23T10:00:00+05:30").includes("nadia-bashir"));
  assert.ok(ids("2026-10-24T10:00:00+05:30").includes("peerzada-sajad")); // Saturday
  assert.ok(ids("2026-10-24T10:00:00+05:30").includes("syed-shafiq-alam"));
  assert.ok(ids("2026-10-25T11:00:00+05:30").includes("riyaz-ahmad-daga")); // Sunday
  const next = nextSpecialist(doctors, at("2026-10-23T21:00:00+05:30"))!;
  assert.equal(next.daysAhead, 1);
});

test("next OPD dates follow each doctor's days", () => {
  const dates = (doc = sajad, iso = "2026-10-23T10:00:00+05:30") => nextOpdDates(doc, at(iso)).map((d) => d.date);
  assert.deepEqual(dates(), ["2026-10-24", "2026-10-26", "2026-10-28", "2026-10-29"]);
  assert.equal(dates(sajad, "2026-10-24T19:50:00+05:30")[0], "2026-10-26"); // last slot on Sat (7:40 pm) passed
  assert.equal(dates(sajad, "2026-10-24T19:30:00+05:30")[0], "2026-10-24"); // 7:40 pm slot still open
  assert.deepEqual(dates(nishi), []);
});

test("time slots", () => {
  const satSlots = timeSlots(sajad, "2026-10-24", at("2026-10-23T10:00:00+05:30"));
  assert.equal(satSlots.length, 12); // 4 pm to 8 pm = 4 hrs * 3 = 12 slots
  assert.equal(satSlots[0], "16:00");
  assert.equal(satSlots.at(-1), "19:40");
  assert.equal(timeSlots(sajad, "2026-10-24", at("2026-10-24T16:15:00+05:30"))[0], "16:20");
  assert.deepEqual(timeSlots(sajad, "2026-10-25", at("2026-10-23T10:00:00+05:30")), []);
});

test("display helpers", () => {
  assert.equal(formatTime("16:20"), "4:20 pm");
  assert.equal(formatTime("12:40"), "12:40 pm");
  assert.equal(
    opdSummary(shafiq),
    "Tuesday, Thursday and Saturday, 4:00 pm – 8:00 pm",
  );
  assert.equal(opdSummary(nishi), null);
  const s = sajad.opd[0];
  assert.equal(sessionStatus(s, at("2026-10-26T15:00:00+05:30")), "upcoming");
  assert.equal(sessionStatus(s, at("2026-10-26T17:00:00+05:30")), "in");
  assert.equal(sessionStatus(s, at("2026-10-26T20:00:00+05:30")), "done");
  const hours = { open: "08:00", close: "22:00" };
  assert.equal(isOpenNow(hours, at("2026-10-23T07:59:00+05:30")), false);
  assert.equal(isOpenNow(hours, at("2026-10-23T08:00:00+05:30")), true);
  assert.equal(isOpenNow(hours, at("2026-10-23T22:00:00+05:30")), false);
});

test("opdShort gives a compact line for cards", () => {
  assert.equal(opdShort(shafiq), "Tue, Thu, Sat · 4 pm–8 pm");
  assert.equal(opdShort(nishi), null);
});

test("late in a sitting no slots are left today, so the home card offers the next visit", () => {
  const sat750pm = new Date("2026-10-24T19:50:00+05:30");
  assert.deepEqual(timeSlots(sajad, "2026-10-24", sat750pm), []);
  assert.equal(nextOpdDates(sajad, sat750pm, 1)[0].date, "2026-10-26");
});

test("nextSlot and slotLabel: the next free slot in patient words", () => {
  const fri = new Date("2026-10-23T11:00:00+05:30");
  const slot = nextSlot(sajad, fri)!;
  assert.deepEqual(slot, { date: "2026-10-24", time: "16:00" });
  assert.equal(slotLabel(slot, fri), "Tomorrow, 4:00 pm");
  const sat415 = new Date("2026-10-24T16:15:00+05:30");
  assert.equal(slotLabel(nextSlot(sajad, sat415)!, sat415), "Today, 4:20 pm");
  const sun = new Date("2026-10-25T10:00:00+05:30");
  assert.equal(slotLabel(nextSlot(sajad, sun)!, sun), "Tomorrow, 4:00 pm");
  assert.equal(nextSlot(nishi, fri), null);
});

test("every doctor lists common reasons to visit", () => {
  for (const d of doctors) assert.ok(d.concerns.length >= 3, d.id);
});

test("slotLabel short form fits small cards", () => {
  const fri = new Date("2026-10-23T11:00:00+05:30");
  assert.equal(slotLabel({ date: "2026-10-24", time: "16:00" }, fri, true), "Tomorrow, 4 pm");
  assert.equal(slotLabel({ date: "2026-10-25", time: "08:00" }, fri, true), "Sun, 8 am");
  assert.equal(slotLabel({ date: "2026-11-01", time: "08:00" }, fri, true), "Sun 1 Nov, 8 am");
});
