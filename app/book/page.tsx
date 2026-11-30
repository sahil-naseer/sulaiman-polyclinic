import type { Metadata } from "next";
import { Suspense } from "react";
import { clinic } from "@/data/clinic";
import { PageIntro } from "@/components/SiteChrome";
import { EmergencyNote } from "@/components/EmergencyNote";
import { BookingSection, BookingSkeleton } from "@/components/BookingSection";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { formatTime } from "@/lib/schedule";

export const metadata: Metadata = {
  alternates: { canonical: "/book" },
  title: "Book an Appointment",
  description: `Book a visiting super-specialist, laser session, or hair transplant consultation at ${clinic.name}, Shah Mohalla, Nawabazar, Srinagar.`,
};

export default function BookPage() {
  return (
    <>
      <PageIntro title="Book an appointment">
        Pick your specialist, sitting day, and time slot in under 60 seconds — no account required.
      </PageIntro>

      <div className="mx-auto max-w-6xl px-5 pb-4 sm:px-6">
        <EmergencyNote />
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-6 sm:pb-16">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <Suspense fallback={<BookingSkeleton />}>
              <BookingSection />
            </Suspense>
          </div>

          <aside className="flex flex-col gap-4 lg:col-span-4">
            <div className="card rounded-3xl p-5 sm:p-6">
              <p className="eyebrow text-brand">Direct Help Desk</p>
              <h2 className="mt-2 font-display text-xl font-bold text-ink">
                Prefer to book by phone?
              </h2>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Reception and Pharmacy desk are open daily {formatTime(clinic.hours.open)} – {formatTime(clinic.hours.close)}.
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={`https://wa.me/${clinic.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-bold text-white hover:bg-brand-dark transition-colors"
                >
                  <WhatsAppIcon className="size-4" />
                  <span>WhatsApp {clinic.whatsappDisplay}</span>
                </a>
                <a
                  href={`tel:${clinic.phone}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong bg-white px-5 text-sm font-bold text-ink hover:border-brand transition-colors tabular-nums lining-nums"
                >
                  <PhoneIcon className="size-4 text-brand" />
                  <span>Call {clinic.phoneDisplay}</span>
                </a>
                <a
                  href={`tel:${clinic.pharmacyPhone}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-ground px-5 text-xs font-semibold text-charcoal hover:border-brand transition-colors tabular-nums lining-nums"
                >
                  <PhoneIcon className="size-3.5 text-accent" />
                  <span>Pharmacy: {clinic.pharmacyPhoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-sand p-5 sm:p-6">
              <p className="eyebrow text-muted">What to bring</p>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                Please bring old prescriptions, any MRI/CT or blood test reports, and a list of the medicines you currently take.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
