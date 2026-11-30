import type { Metadata } from "next";
import { clinic, serviceActions, services } from "@/data/clinic";
import { PageIntro } from "@/components/SiteChrome";
import { PhoneIcon, ServiceIcon, WhatsAppIcon } from "@/components/Icons";
import { ReportCollectionSection } from "@/components/ReportCollectionSection";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Laser Suite, Hair Transplant, Pharmacy & Services",
  description: `${services.map((s) => s.name).join(", ")} at ${clinic.name}, Shah Mohalla, Nawabazar, Srinagar.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Laser Suite, Pharmacy &amp; Services">
        Specialist treatments, US-FDA grade medical lasers, hair restoration, and a 7-day registered pharmacy under one roof.
      </PageIntro>
      <section aria-label="Services" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 sm:pb-16">
        <div
          aria-label="Jump to service"
          className="sm:hidden -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]"
        >
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex min-h-10 shrink-0 items-center rounded-full border border-line-strong bg-white px-3.5 text-xs font-semibold text-ink hover:border-brand"
            >
              {s.short}
            </a>
          ))}
          <a
            href="#digital-reports"
            className="inline-flex min-h-10 shrink-0 items-center rounded-full border border-brand-line bg-brand-tint px-3.5 text-xs font-bold text-brand"
          >
            PDF Reports
          </a>
        </div>

        <ul className="reveal-group grid gap-4 sm:gap-6 sm:grid-cols-2">
          {services.map((service) => {
            const actions = serviceActions(service);
            return (
              <li
                key={service.id}
                id={service.id}
                data-draw=""
                className="reveal card card-hover scroll-mt-24 overflow-hidden rounded-3xl flex flex-col justify-between"
              >
                {service.photo && (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-ground">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.photo}
                      alt={service.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand ring-1 ring-brand-line/70">
                        <ServiceIcon id={service.id} className="size-5" />
                      </span>
                      <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-ink font-display">
                        {service.name}
                      </h2>
                    </div>
                    <p className="mt-3 text-sm sm:text-[15px] text-muted leading-relaxed">{service.description}</p>
                    {service.lead && (
                      <p className="mt-3 text-xs font-bold text-ink">
                        Lead: <span className="font-medium text-brand">{service.lead}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <a
                      href={actions.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-brand px-4 text-xs sm:text-sm font-bold text-white hover:bg-brand-dark transition-colors"
                    >
                      <WhatsAppIcon className="size-3.5" />
                      <span>{actions.whatsappLabel}</span>
                    </a>
                    <a
                      href={actions.phoneHref}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 text-xs sm:text-sm font-semibold text-ink hover:border-brand transition-colors tabular-nums lining-nums"
                    >
                      <PhoneIcon className="size-3.5 text-brand" />
                      <span>{actions.phoneLabel}</span>
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="reveal mt-8">
          <ReportCollectionSection />
        </div>
      </section>
    </>
  );
}
