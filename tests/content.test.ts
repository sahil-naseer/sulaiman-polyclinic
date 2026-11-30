// Run with: npm test

import { test } from "node:test";
import assert from "node:assert/strict";
import { clinic, doctors, services } from "@/data/clinic";
import { faqs } from "@/data/faq";
import { formatTimeShort, formatProseItem } from "@/lib/schedule";

test("short times drop :00 only", () => {
  assert.equal(formatTimeShort("16:00"), "4 pm");
  assert.equal(formatTimeShort("08:00"), "8 am");
  assert.equal(formatTimeShort("16:20"), "4:20 pm");
});

test("FAQ answers common questions and uses real phone, with no placeholders", () => {
  const all = faqs.map((f) => f.question + " " + f.answer).join("\n");
  assert.match(all, new RegExp(clinic.phoneDisplay));
  assert.match(all, new RegExp(clinic.pharmacyPhoneDisplay));
  assert.doesNotMatch(all, /\[[^\]]*\]|TODO|lorem/i);
});

test("no doctor shows a [Name] placeholder", () => {
  for (const d of doctors) assert.ok(d.name === null || !/\[/.test(d.name), d.id);
});

test("map points at coordinates, never a name search", () => {
  assert.doesNotMatch(clinic.mapUrl, /search/i);
  assert.match(clinic.mapUrl, /destination=\d+\.\d+,\d+\.\d+/);
  assert.match(clinic.mapEmbedUrl, /q=\d+\.\d+,\d+\.\d+/);
});

test("address reflects Shah Mohalla, Nawabazar, Srinagar", () => {
  assert.match(clinic.address, /Shah Mohalla/i);
  assert.match(clinic.address, /Nawabazar/i);
  assert.match(clinic.address, /Srinagar/i);
});

test("calls and pharmacy use the clinic's verified numbers", () => {
  assert.equal(clinic.phone, "+918899991576");
  assert.equal(clinic.pharmacyPhone, "+916006919389");
  assert.equal(clinic.whatsapp, "918899991576");
  assert.equal(clinic.phoneDisplay.replace(/\s/g, ""), clinic.phone.slice(3));
  assert.equal(clinic.pharmacyPhoneDisplay.replace(/\s/g, ""), clinic.pharmacyPhone.slice(3));
  assert.equal(clinic.whatsappDisplay.replace(/\s/g, ""), clinic.whatsapp.slice(2));
});

test("map pin matches Nawabazar coordinates", () => {
  assert.equal(clinic.location.lat, 34.0886);
  assert.equal(clinic.location.lng, 74.7997);
  assert.ok(clinic.mapUrl.includes(`${clinic.location.lat},${clinic.location.lng}`));
  assert.ok(clinic.mapEmbedUrl.includes(`${clinic.location.lat},${clinic.location.lng}`));
});

test("formatProseItem preserves medical acronyms and proper nouns", () => {
  assert.equal(formatProseItem("Prostate enlargement (BPH)"), "prostate enlargement (BPH)");
  assert.equal(formatProseItem("Urinary tract infections (UTI)"), "urinary tract infections (UTI)");
  assert.equal(formatProseItem("Sexually transmitted diseases (STDs)"), "sexually transmitted diseases (STDs)");
  assert.equal(formatProseItem("Parkinson’s disease"), "Parkinson’s disease");
  assert.equal(formatProseItem("PCOS / PCOD management"), "PCOS / PCOD management");
  assert.equal(formatProseItem("Kidney stones & urinary tract scans (KUB)"), "kidney stones & urinary tract scans (KUB)");
  assert.equal(formatProseItem("Ultrasound (USG)"), "ultrasound (USG)");
});

test("core Sulaiman Polyclinic doctors and services are registered", () => {
  const peerzada = doctors.find((d) => d.id === "peerzada-sajad")!;
  assert.ok(peerzada);
  assert.equal(peerzada.degree, "MD (DVL)");
  assert.equal(peerzada.category, "skin");

  const shafiq = doctors.find((d) => d.id === "syed-shafiq-alam")!;
  assert.ok(shafiq);
  assert.equal(shafiq.category, "brain");

  const bashir = doctors.find((d) => d.id === "bashir-ahmad-bhat")!;
  assert.ok(bashir);
  assert.equal(bashir.category, "plastic");

  const laser = services.find((s) => s.id === "laser-room")!;
  assert.ok(laser);
  const pharmacy = services.find((s) => s.id === "pharmacy")!;
  assert.ok(pharmacy);
});
