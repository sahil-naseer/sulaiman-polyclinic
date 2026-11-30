import type { Metadata } from "next";
import { clinic } from "@/data/clinic";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Notice",
  description: `How ${clinic.name} handles the details you share when you book an appointment or collect lab reports.`,
};

const LAST_UPDATED = "30 November 2026";

export default function PrivacyPage() {
  const tel = `tel:${clinic.phone}`;
  return (
    <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 pt-8 pb-24 sm:py-12">
      <div className="card rounded-3xl p-6 sm:p-10">
        <h1 className="font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl text-ink">
          Privacy Notice
        </h1>
        <p className="mt-1 text-xs text-muted">Last updated {LAST_UPDATED} · {clinic.name}, Nawabazar, Srinagar</p>

        <div className="mt-8 flex flex-col gap-8 text-xs sm:text-sm text-charcoal leading-relaxed [&_h2]:mb-2.5 [&_h2]:text-base sm:[&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ink [&_h2]:font-display [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-5">
          <section>
            <h2>In short</h2>
            <p>
              To book, you share your name, mobile number, the doctor, and the day and time you want. You receive your
              appointment token on screen and can manage or cancel it with your phone number. We never ask why you are
              visiting on any public form.
            </p>
          </section>

          <section>
            <h2>Who we are</h2>
            <p>
              {clinic.legalName}, {clinic.address}. For any question about your details, call{" "}
              <a href={tel} className="font-semibold text-brand underline whitespace-nowrap">
                {clinic.phoneDisplay}
              </a>{" "}
              or WhatsApp{" "}
              <a href={`https://wa.me/${clinic.whatsapp}`} className="font-semibold text-brand underline whitespace-nowrap">
                {clinic.whatsappDisplay}
              </a>
              .
            </p>
          </section>

          <section>
            <h2>What the booking form collects</h2>
            <ul>
              <li>Your name and 10-digit mobile number</li>
              <li>Your locality or area (optional, to tell apart patients who share a name)</li>
              <li>The doctor you chose, and the day and time you want</li>
            </ul>
            <p className="mt-3">
              When you confirm an appointment, we store your token number, name, mobile number, optional locality,
              doctor, and slot time in our encrypted clinic register hosted on Cloudflare D1 &amp; KV, accessible only to
              authenticated clinic staff. Public pages never expose any patient&apos;s name, number, or token.
            </p>
          </section>

          <section>
            <h2>Lab reports</h2>
            <p>
              Diagnostic PDF reports are stored privately on Cloudflare KV without public URLs. Private report links use
              hashed cryptographic tokens, expire automatically after 30 days, require the last 4 digits of your
              verified mobile number, and lock after 8 failed attempts.
            </p>
          </section>

          <section>
            <h2>Visitor statistics</h2>
            <p>
              We use cookie-free Cloudflare Web Analytics to measure aggregate page traffic without tracking individual
              visitors or recording form inputs.
            </p>
          </section>

          <section>
            <h2>Your choices</h2>
            <p>
              You may request access to, correction of, or deletion of your clinic contact records at any time by calling{" "}
              <a href={tel} className="font-semibold text-brand underline whitespace-nowrap">
                {clinic.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
