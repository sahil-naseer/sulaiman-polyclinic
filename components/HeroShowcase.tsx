"use client";

// Dribbble-inspired interactive clinic showcase bento grid for the hero.
// Displays real clinic photography (Laser Suite, Pharmacy, Specialist Cabins, Storefront)
// with floating glassmorphic telemetry badges and smooth hover/tap transitions.

import { useState } from "react";
import Link from "next/link";
import { clinic } from "@/data/clinic";

type ShowcaseSlide = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  href: string;
  stat: string;
};

const SLIDES: ShowcaseSlide[] = [
  {
    id: "laser",
    badge: "US-FDA Grade Laser Suite",
    title: "Sulaiman Polyclinic Laser Room",
    subtitle: "Diode Laser Hair Reduction, CO2 Fractional & HydraFacial",
    image: "/photos/laser-room.jpg",
    alt: "Sulaiman Polyclinic Laser Room with medical laser machines",
    href: "/services#laser-room",
    stat: "Healthy Skin • Confident You",
  },
  {
    id: "dermo",
    badge: "Dermatology & Aesthetics",
    title: "Dr. Peerzada Sajad (MD DVL)",
    subtitle: "Consultant Dermatologist, Skin & Hair Transplant Specialist",
    image: "/photos/cabin-dermo.jpg",
    alt: "Dr. Peerzada Sajad Dermatology consultation cabin",
    href: "/doctors/peerzada-sajad",
    stat: "12+ Years Clinical Excellence",
  },
  {
    id: "neuro",
    badge: "Brain & Spine Wing",
    title: "Dr. Syed Shafiq Alam (MCh)",
    subtitle: "Senior Consultant Neurosurgeon • Expert Care, Better Tomorrow",
    image: "/photos/cabin-neuro.jpg",
    alt: "Dr. Syed Shafiq Alam Neurosurgery consultation cabin",
    href: "/doctors/syed-shafiq-alam",
    stat: "20+ Years Neurosurgery",
  },
  {
    id: "pharmacy",
    badge: "Chemists & Druggists",
    title: "In-House Registered Pharmacy",
    subtitle: "Authentic medicines, expert advice • Open 8 AM – 10 PM daily",
    image: "/photos/pharmacy.jpg",
    alt: "Sulaiman Polyclinic Pharmacy counter",
    href: "/services#pharmacy",
    stat: "Desk: 60069 19389",
  },
];

export function HeroShowcase() {
  const [active, setActive] = useState(0);
  const current = SLIDES[active];

  return (
    <div className="relative mx-auto w-full max-w-6xl px-5 pb-12 pt-6 sm:px-6 sm:pb-20 sm:pt-10">
      {/* Subtle radial glow behind bento */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-1/2 h-72 w-4/5 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/10 via-emerald-400/10 to-sky-400/10 blur-3xl"
      />

      <div className="relative grid gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Main Feature Stage */}
        <div className="group relative overflow-hidden rounded-3xl border border-line bg-night shadow-[var(--shadow-elevated)] lg:col-span-8">
          <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[16/10]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current.image}
              src={current.image}
              alt={current.alt}
              className="ep-day-swap h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#070D19]/90 via-[#070D19]/25 to-transparent"
            />
          </div>

          {/* Floating Top-Left Live ECG Telemetry Badge */}
          <div className="sp-float-card sp-glass-dark absolute left-4 top-4 hidden items-center gap-2.5 rounded-2xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-white shadow-lg sm:flex">
            <span className="relative flex size-2.5 text-mint">
              <span className="sp-pulse-beacon size-2.5 rounded-full bg-mint" />
            </span>
            <span>Nawabazar, Srinagar • Open Daily</span>
            <svg viewBox="0 0 60 18" className="h-4 w-12 text-mint" fill="none" aria-hidden="true">
              <path
                d="M1 10h12l4-7 5 13 4-9 3 3h30"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="sp-ecg-line"
              />
            </svg>
          </div>

          {/* Floating Bottom Info Bar */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-end sm:p-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-mint ring-1 ring-mint/30">
                {current.badge}
              </span>
              <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                {current.title}
              </h2>
              <p className="mt-0.5 text-xs text-slate-200 sm:text-sm">{current.subtitle}</p>
            </div>
            <Link
              href={current.href}
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-white px-4 text-xs font-bold text-ink transition-all hover:bg-blue-50 sm:text-sm"
            >
              <span>Explore Wing</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Right Side Interactive Bento Column */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-4 lg:grid-cols-1">
          {/* Interactive Selector Stack */}
          <div className="col-span-2 flex flex-col gap-2 rounded-3xl border border-line bg-white p-3.5 shadow-[var(--shadow-card)] sm:p-4 lg:col-span-1">
            <div className="flex items-center justify-between px-1">
              <span className="eyebrow text-brand">Inside Sulaiman Polyclinic</span>
              <span className="text-[11px] font-semibold text-muted">{active + 1} / {SLIDES.length}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {SLIDES.map((slide, idx) => {
                const isOn = idx === active;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-pressed={isOn}
                    className={`group flex items-center gap-3 rounded-2xl border p-2 text-left transition-all cursor-pointer ${
                      isOn
                        ? "border-brand bg-brand-tint/80 shadow-xs"
                        : "border-line/70 bg-ground/60 hover:border-brand-line hover:bg-white"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={slide.image}
                      alt=""
                      className="size-11 shrink-0 rounded-xl object-cover ring-1 ring-black/5"
                    />
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-xs font-bold sm:text-sm ${isOn ? "text-brand" : "text-ink"}`}>
                        {slide.title}
                      </span>
                      <span className="block truncate text-[11px] font-medium text-muted">
                        {slide.stat}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Storefront & Trust Card */}
          <Link
            href="/contact"
            className="col-span-2 group relative flex items-center gap-3.5 overflow-hidden rounded-3xl border border-brand-line/80 bg-gradient-to-br from-[#0B3B8C] to-[#0F172A] p-4 text-white shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-0.5 lg:col-span-1"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/storefront-modern.jpg"
              alt="Sulaiman Polyclinic storefront"
              className="size-16 shrink-0 rounded-2xl object-cover ring-2 ring-white/25 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                Shah Mohalla, Nawabazar
              </span>
              <p className="mt-1 font-display text-sm font-bold leading-snug text-white">
                {clinic.tagline}
              </p>
              <p className="mt-0.5 text-xs text-blue-100/85">
                Near Superspeciality Hospital • Directions →
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Animated Clinic Telemetry Strip */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {clinic.metrics.map((m, i) => (
          <div
            key={m.label}
            style={{ "--mo-i": i } as React.CSSProperties}
            className="ep-stagger-item flex flex-col justify-center rounded-2xl border border-line bg-white px-4 py-3.5 shadow-[var(--shadow-subtle)]"
          >
            <span className="font-display text-lg font-bold tracking-tight text-brand sm:text-xl tabular-nums lining-nums">
              {m.value}
            </span>
            <span className="mt-0.5 text-xs font-semibold text-muted">{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
