import Link from "next/link";
import { clinic } from "@/data/clinic";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export function HairTransplantSpotlight() {
  return (
    <section
      aria-labelledby="hair-transplant-spotlight"
      className="relative overflow-hidden bg-gradient-to-br from-[#06281E] via-[#071F2E] to-[#070D19] py-16 text-white sm:py-24"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-emerald-500/15 blur-3xl"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="reveal lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-mint ring-1 ring-emerald-400/30">
            Thousands of Patients Treated Since 2021
          </span>
          <h2 id="hair-transplant-spotlight" className="mt-4 ep-headline text-white">
            Hair Transplant &amp; <em className="text-mint">Aesthetic Wing</em>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Led by <strong className="text-white">Dr. Peerzada Sajad (Dermatologist, MD DVL)</strong> and{" "}
            <strong className="text-white">Dr. Bashir Ahmad Bhat (Plastic Surgeon, MCh)</strong> alongside an experienced
            surgical team from Delhi for scheduled restoration camps.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Advanced FUE & DHT Technique",
              "Experienced Surgical Team",
              "US-FDA Grade Laser Room",
              "Restore • Regain • Rejoice",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-100">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-mint/20 text-mint">
                  <CheckIcon className="size-3.5" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/book?doctor=peerzada-sajad"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-mint px-6 text-sm font-bold text-ink transition-transform hover:scale-[1.02] sm:text-base"
            >
              <span>Book Consultation</span>
              <span aria-hidden="true">→</span>
            </Link>
            <a
              href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(
                "Hello Sulaiman Polyclinic, I would like to book an appointment for Hair Transplant / Laser consultation.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-bold text-white transition-colors hover:bg-white/20 sm:text-base"
            >
              <WhatsAppIcon className="size-4 text-mint" />
              <span>WhatsApp {clinic.whatsappDisplay}</span>
            </a>
            <a
              href={`tel:${clinic.phone}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-slate-200 hover:border-white/40 hover:text-white"
            >
              <PhoneIcon className="size-4" />
              <span>Call</span>
            </a>
          </div>
        </div>

        <div className="reveal reveal-scale lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/hair-transplant-camp.jpg"
              alt="Sulaiman Polyclinic Hair Transplant team featuring Dr. Peerzada Sajad and Dr. Bashir Ahmad Bhat"
              className="w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
