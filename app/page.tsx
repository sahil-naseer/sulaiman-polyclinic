import type { Metadata } from "next";
import Link from "next/link";
import { clinic, services } from "@/data/clinic";
import { DayPicker } from "@/components/DayPicker";
import { HeroShowcase } from "@/components/HeroShowcase";
import { FacilityTour } from "@/components/FacilityTour";
import { HairTransplantSpotlight } from "@/components/HairTransplantSpotlight";
import { LegacyBookingLink } from "@/components/LegacyBookingLink";
import { StorefrontPhoto } from "@/components/ClinicPhoto";
import { TodayLine } from "@/components/TodayLine";
import { CalendarCheckIcon, MapPinIcon, PhoneIcon, ServiceIcon } from "@/components/Icons";
import { formatTimeShort } from "@/lib/schedule";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const primaryBtn =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 sm:px-7 text-[15px] sm:text-base font-semibold text-white shadow-[var(--shadow-subtle)] hover:bg-brand-dark whitespace-nowrap";
const secondaryBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-strong bg-white px-6 sm:px-7 text-[15px] sm:text-base font-semibold text-ink hover:border-brand hover:text-brand whitespace-nowrap tabular-nums lining-nums";

export default function Home() {
  return (
    <>
      <LegacyBookingLink />

      {/* Animated Medical Hero + Interactive Clinic Bento Stage */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-5 pt-10 text-center sm:px-8 sm:pt-16 lg:pt-20">
          <div className="rise rise-1 inline-flex items-center gap-2 rounded-full border border-brand-line bg-brand-tint/80 px-3.5 py-1.5 text-xs font-bold text-brand sm:text-sm">
            <span className="relative flex size-2 text-accent">
              <span className="sp-pulse-beacon size-2 rounded-full bg-accent" />
            </span>
            <span>{clinic.legalName} • Shah Mohalla, Nawabazar</span>
          </div>

          <h1 className="rise rise-1 ep-display mt-4 max-w-full text-ink">
            Super-Specialty Care,{" "}
            <span className="whitespace-nowrap">
              Laser &amp; <span className="ep-mark ep-mark-hero text-brand">Pharmacy</span>
            </span>
          </h1>

          <p className="rise rise-2 mt-4 max-w-2xl text-base text-muted sm:text-xl leading-relaxed">
            Dermatology, Neurosurgery, Plastic Surgery, Urology, Pediatrics &amp; Gynaecology — plus an advanced Laser
            Suite, Hair Transplant Center, and 7-day Pharmacy in Nawabazar, Srinagar.
          </p>

          <TodayLine className="rise rise-2 mt-4 justify-center text-left sm:text-center" />

          <div className="rise rise-3 mt-7 flex w-full flex-col items-stretch gap-3 min-[460px]:w-auto min-[460px]:flex-row min-[460px]:items-center">
            <Link href="/book" className={primaryBtn}>
              <CalendarCheckIcon className="size-4 shrink-0" />
              <span>Book Appointment</span>
              <span aria-hidden="true" className="btn-arrow">→</span>
            </Link>
            <a href={`tel:${clinic.phone}`} className={secondaryBtn}>
              <PhoneIcon className="size-4 shrink-0 text-brand" />
              <span>Call {clinic.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <HeroShowcase />
      </section>

      {/* Day-First Live OPD Schedule Picker */}
      <DayPicker />

      {/* Virtual Tour of Real Clinic Facilities */}
      <FacilityTour />

      {/* Hair Transplant & Aesthetic Spotlight */}
      <HairTransplantSpotlight />

      {/* In-House Wings & Pharmacy Band */}
      <section aria-labelledby="services" className="ep-on-dark bg-night text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-6 sm:py-24 lg:py-28">
          <div className="reveal">
            <h2 id="services" className="ep-headline text-white">
              Laser Suite, Pharmacy &amp; <em className="ep-mark">Diagnostics</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-night-muted sm:mt-5 sm:text-xl">
              Complete specialist consultations, clinical lasers, hair restoration, and authentic medicines under one roof.
            </p>
            <div className="mt-7 flex justify-center sm:mt-9">
              <Link
                href="/services"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-[15px] sm:text-base font-semibold text-ink hover:bg-blue-50"
              >
                <span>Explore all services</span>
                <span aria-hidden="true" className="btn-arrow">→</span>
              </Link>
            </div>
          </div>
          <ul className="reveal-group mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {services.map((s) => (
              <li key={s.id} className="reveal reveal-scale">
                <Link
                  href={`/services#${s.id}`}
                  className="ep-tile group flex h-full min-h-28 flex-col items-center justify-center gap-3 rounded-3xl border border-night-line bg-[#0F172A] px-3 py-6 sm:min-h-36"
                >
                  <ServiceIcon
                    id={s.id}
                    className="size-7 shrink-0 text-mint transition-transform duration-300 group-hover:-translate-y-0.5 sm:size-8"
                  />
                  <span className="text-[15px] font-semibold leading-snug text-white sm:text-base">{s.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Visit Us Band */}
      <section aria-labelledby="visit" className="bg-white">
        <div className="mx-auto max-w-5xl px-5 pt-16 text-center sm:px-6 sm:pt-24 lg:pt-28">
          <div className="reveal">
            <h2 id="visit" className="ep-headline text-ink">
              Shah Mohalla, <em className="ep-mark">Nawabazar</em>
            </h2>
            <p className="mx-auto mt-4 flex max-w-xl items-start justify-center gap-2 text-left text-base text-ink sm:mt-5 sm:text-center sm:text-xl">
              <MapPinIcon className="mt-1 size-5 shrink-0 text-brand" />
              <span>
                {clinic.address}
                <span className="block text-sm text-muted sm:text-base">
                  Open daily {formatTimeShort(clinic.hours.open)} – {formatTimeShort(clinic.hours.close)} · Pharmacy Desk {clinic.pharmacyPhoneDisplay}
                </span>
              </span>
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-9">
              <a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
                <MapPinIcon className="size-4 shrink-0" />
                <span>Get directions</span>
              </a>
              <Link href="/contact" className={secondaryBtn}>
                <span>Contact &amp; Map</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-5xl px-5 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:pb-28">
          <Link href="/contact" aria-label="Map and directions" className="block">
            <span className="ep-scroll-scale block overflow-hidden rounded-3xl border border-line shadow-[var(--shadow-elevated)]">
              <StorefrontPhoto
                className="aspect-[4/5] object-[50%_40%] sm:aspect-[16/10] transition-transform duration-700 ease-out hover:scale-[1.02]"
                sizes="(min-width: 1024px) 960px, calc(100vw - 40px)"
              />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
