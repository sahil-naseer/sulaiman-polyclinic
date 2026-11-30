"use client";

// Interactive Virtual Tour of Sulaiman Polyclinic's real clinical spaces.

import { useState } from "react";
import Link from "next/link";
import { clinic } from "@/data/clinic";
import { CheckIcon, WhatsAppIcon } from "./Icons";

type FacilityRoom = {
  id: string;
  tab: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  highlights: string[];
  ctaHref: string;
  ctaLabel: string;
};

const ROOMS: FacilityRoom[] = [
  {
    id: "laser",
    tab: "Laser Suite",
    eyebrow: "Healthy Skin... Confident You...",
    title: "Dedicated Medical Laser & Aesthetic Room",
    description:
      "Equipped with multi-platform medical lasers for safe, dermatologist-supervised hair reduction, acne scar resurfacing, and pigmentation correction.",
    image: "/photos/laser-room.jpg",
    alt: "Sulaiman Polyclinic Laser Room with medical laser machines",
    highlights: [
      "Diode Laser Hair Reduction (Painless Cooling)",
      "Fractional CO2 Laser for Acne & Traumatic Scars",
      "HydraFacial MD & Q-Switch Pigmentation Care",
    ],
    ctaHref: "/book?doctor=peerzada-sajad",
    ctaLabel: "Book Laser Consultation",
  },
  {
    id: "dermo",
    tab: "Dermatology Cabin",
    eyebrow: "MD (DVL) Skin & Hair Care",
    title: "Dr. Peerzada Sajad Consultation Chamber",
    description:
      "Private clinical dermatology and trichology suite for comprehensive skin, nail, and hair diagnosis with digital dermoscopy and treatment planning.",
    image: "/photos/cabin-dermo.jpg",
    alt: "Dr. Peerzada Sajad Dermatology consultation room",
    highlights: [
      "Clinical Dermatology (Psoriasis, Eczema, Vitiligo)",
      "PRP & GFC Hair Restoration Protocols",
      "Custom Prescription Skincare Dispensed In-House",
    ],
    ctaHref: "/doctors/peerzada-sajad",
    ctaLabel: "View Dr. Peerzada Sajad",
  },
  {
    id: "neuro",
    tab: "Neurosurgery Suite",
    eyebrow: "Expert Care... Better Tomorrow",
    title: "Dr. Syed Shafiq Alam Neurosurgery Chamber",
    description:
      "Specialized brain and spine consultation suite led by Senior Neurosurgeon Dr. Syed Shafiq Alam for MRI review, spine evaluation, and surgical follow-ups.",
    image: "/photos/cabin-neuro.jpg",
    alt: "Dr. Syed Shafiq Alam Neurosurgeon consultation room",
    highlights: [
      "Slipped Disc, Sciatica & Cervical Spondylosis",
      "Brain & Spine Tumor / Trauma Evaluation",
      "Steps away from SMHS / Superspeciality Hospital",
    ],
    ctaHref: "/doctors/syed-shafiq-alam",
    ctaLabel: "View Dr. Syed Shafiq Alam",
  },
  {
    id: "pharmacy",
    tab: "Pharmacy Desk",
    eyebrow: "Health Today... Health Tomorrow",
    title: "Sulaiman Polyclinic Chemists & Druggists",
    description:
      "Full-line registered pharmacy inside the polyclinic stocking specialist dermatological, neurosurgical, urological, pediatric, and general formulations.",
    image: "/photos/pharmacy.jpg",
    alt: "Sulaiman Polyclinic & Pharmacy interior counter",
    highlights: [
      "Open Daily 8:00 AM – 10:00 PM (All 7 Days)",
      "Genuine Prescriptions & Temperature-Controlled Stock",
      `Direct Pharmacy Line: ${clinic.pharmacyPhoneDisplay}`,
    ],
    ctaHref: "/services#pharmacy",
    ctaLabel: "Explore Pharmacy Services",
  },
  {
    id: "exterior",
    tab: "Clinic Exterior",
    eyebrow: "Shah Mohalla, Nawabazar",
    title: "Easy Access Near Superspeciality Hospital",
    description:
      "Located prominently on Shah Mohalla, Nawabazar (near Superspeciality / SMHS Hospital corridor) with clear specialist signage and walk-in reception.",
    image: "/photos/storefront-panel.jpg",
    alt: "Sulaiman Polyclinic exterior showing full panel of visiting specialist doctors",
    highlights: [
      "10+ Visiting Super-Specialists on Panel",
      "Walk-In Reception & Online 60-Second Tokens",
      "Dedicated Hair Transplant & Aesthetic Wing",
    ],
    ctaHref: "/contact",
    ctaLabel: "Get Map & Directions",
  },
];

export function FacilityTour() {
  const [selectedId, setSelectedId] = useState(ROOMS[0].id);
  const room = ROOMS.find((r) => r.id === selectedId) ?? ROOMS[0];

  return (
    <section aria-labelledby="facility-tour" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-accent">Inside Our Facility</p>
            <h2 id="facility-tour" className="mt-2 ep-headline text-ink">
              Take a tour of <em className="ep-mark">our clinical spaces</em>
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted sm:text-base">
            Real photos of our Laser Suite, specialist consultation chambers, and registered pharmacy in Nawabazar.
          </p>
        </div>

        {/* Interactive Room Tabs */}
        <div
          role="tablist"
          aria-label="Clinic rooms"
          className="mt-7 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {ROOMS.map((r) => {
            const on = r.id === room.id;
            return (
              <button
                key={r.id}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => setSelectedId(r.id)}
                className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-all cursor-pointer ${
                  on
                    ? "bg-brand text-white shadow-sm"
                    : "border border-line-strong bg-ground text-charcoal hover:border-brand hover:text-brand"
                }`}
              >
                {r.tab}
              </button>
            );
          })}
        </div>

        {/* Active Room Stage */}
        <div
          key={room.id}
          className="ep-day-swap mt-5 grid items-center gap-6 overflow-hidden rounded-3xl border border-line bg-ground p-4 sm:p-7 lg:grid-cols-12 lg:gap-10"
        >
          <div className="overflow-hidden rounded-2xl border border-line/80 bg-white lg:col-span-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={room.image}
              alt={room.alt}
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          <div className="flex flex-col justify-center gap-4 lg:col-span-5">
            <span className="inline-flex w-fit items-center rounded-full bg-brand-tint px-3 py-1 text-xs font-bold text-brand ring-1 ring-brand-line">
              {room.eyebrow}
            </span>
            <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {room.title}
            </h3>
            <p className="text-sm leading-relaxed text-charcoal sm:text-base">{room.description}</p>

            <ul className="mt-1 flex flex-col gap-2.5">
              {room.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-accent">
                    <CheckIcon className="size-3.5" />
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-2 flex flex-wrap gap-3">
              <Link
                href={room.ctaHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
              >
                <span>{room.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(
                  `Hello Sulaiman Polyclinic, I would like to ask about ${room.title}.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong bg-white px-5 text-sm font-bold text-ink transition-colors hover:border-brand"
              >
                <WhatsAppIcon className="size-4 text-accent" />
                <span>Ask Desk</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
