import { clinic } from "@/data/clinic";
import { PhoneIcon, ReportIcon, ShieldCheckIcon, WhatsAppIcon } from "@/components/Icons";

export function ReportCollectionSection({ className = "" }: { className?: string }) {
  return (
    <div
      id="digital-reports"
      className={`card relative scroll-mt-24 overflow-hidden rounded-3xl border border-line bg-white p-4 sm:p-9 ${className}`}
    >
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5 sm:gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-ink">
            <span className="flex size-7 items-center justify-center rounded-lg bg-brand-tint ring-1 ring-brand-line/70">
              <ReportIcon className="size-4 text-brand" />
            </span>
            <span className="eyebrow text-muted">Encrypted Patient Portal • Digital Reports</span>
          </div>

          <h2 className="mt-2.5 sm:mt-3 text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-ink font-display">
            Collect your diagnostic reports <em className="ep-mark">securely online</em>
          </h2>

          <p className="mt-2 sm:mt-2.5 text-sm sm:text-base text-charcoal leading-relaxed">
            Had blood tests or skin/pathology panels done at Sulaiman Polyclinic? Request your encrypted PDF link on
            WhatsApp and open it securely with the last 4 digits of your registered mobile number.
          </p>

          <div className="reveal-group mt-4 sm:mt-6 grid gap-2 sm:gap-3 sm:grid-cols-3">
            {[
              {
                num: "1",
                title: "Keep Receipt Ready",
                desc: "Have your bill or token number from the reception desk.",
              },
              {
                num: "2",
                title: "Message Lab Desk",
                desc: `WhatsApp ${clinic.whatsappDisplay} or call ${clinic.labTechPhoneDisplay}.`,
              },
              {
                num: "3",
                title: "Unlock PDF",
                desc: "Open your private report link with your mobile's last 4 digits.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="reveal rounded-2xl border border-line/70 bg-white/80 p-2.5 sm:p-3.5 backdrop-blur-xs flex items-center gap-3 sm:flex-col sm:items-start sm:justify-between sm:gap-0"
              >
                <span className="flex size-7 sm:size-6 shrink-0 items-center justify-center rounded-md bg-brand-tint text-xs font-bold text-brand tabular-nums lining-nums">
                  {step.num}
                </span>
                <div className="min-w-0">
                  <strong className="block sm:mt-2 text-sm font-bold text-ink">{step.title}</strong>
                  <p className="mt-0.5 text-xs text-muted leading-snug sm:leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs text-muted">
            <ShieldCheckIcon className="size-3.5 text-accent shrink-0" />
            <span>Reports expire after 30 days and lock automatically after repeated wrong verification attempts.</span>
          </p>
        </div>

        <div className="flex flex-col justify-center gap-3 shrink-0 lg:w-72 lg:border-l lg:border-line/70 lg:pl-8">
          <span className="text-xs font-bold uppercase tracking-wider text-muted hidden lg:block">
            Diagnostic &amp; Report Desk
          </span>

          <a
            href={clinic.reportRequestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm sm:text-base font-bold text-white shadow-subtle hover:bg-brand-dark transition-all text-center"
          >
            <WhatsAppIcon className="size-5 shrink-0" />
            <span>WhatsApp Report Desk</span>
          </a>

          <a
            href={`tel:${clinic.labTechPhone}`}
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong bg-white px-5 text-sm font-bold text-ink hover:border-brand hover:text-brand transition-colors text-center"
          >
            <PhoneIcon className="size-4 text-brand group-hover:scale-110 transition-transform" />
            <span>Call Desk: {clinic.labTechPhoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
