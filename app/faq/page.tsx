import type { Metadata } from "next";
import { clinic } from "@/data/clinic";
import { Faq } from "@/components/Faq";
import { PageIntro } from "@/components/SiteChrome";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  alternates: { canonical: "/faq" },
  title: "Frequently Asked Questions",
  description: `Answers regarding specialist bookings, laser treatments, hair transplants, pharmacy hours, and directions at ${clinic.name}, Nawabazar, Srinagar.`,
};

export default function FaqPage() {
  return (
    <>
      <PageIntro title="Frequently Asked Questions">
        Answers about visiting super-specialists, laser procedures, pharmacy hours, and online booking.
      </PageIntro>

      <section aria-label="Questions and answers" className="mx-auto max-w-6xl px-4 sm:px-6 pb-24 sm:pb-16">
        <div className="max-w-3xl">
          <Faq />

          <div className="reveal mt-8 card rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-ink">
                Have a question not covered above?
              </h2>
              <p className="text-base text-muted mt-1 leading-relaxed">
                Our reception and pharmacy desk are available daily from 8:00 AM to 10:00 PM.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={`tel:${clinic.phone}`}
                className="group inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-ink bg-transparent px-4 text-sm font-bold text-ink hover:bg-ink hover:text-white transition-colors"
              >
                <PhoneIcon className="size-3.5 text-brand group-hover:text-white transition-colors" />
                <span>Call {clinic.phoneDisplay}</span>
              </a>

              <a
                href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent("Hello Sulaiman Polyclinic, I have a query regarding clinical services.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-brand px-4 text-sm font-bold text-white hover:bg-brand-dark transition-colors"
              >
                <WhatsAppIcon className="size-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
