import { Download, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import { GDWA_METADATA } from '../data/portalData';

const ORIGINAL_PDF_URL = '/docs/gdwa-membership-form.pdf';

export function MembershipSection() {
  return (
    <div className="space-y-12">
      {/* Obsidian Transparent-Nav Header */}
      <section className="relative overflow-hidden bg-[#0E0D0C] pb-14 pt-32 text-white">
        <img
          src="/images/banner-2.webp"
          alt="GDWA Membership Form"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-[#0E0D0C]" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#FB9186]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Reg. {GDWA_METADATA.registrationNo}
            </p>
            <h1 className="font-serif text-3xl font-normal uppercase tracking-[0.14em] sm:text-4xl">
              Membership Form
            </h1>
            <p className="text-xs text-white/60">
              {GDWA_METADATA.associationName} · {GDWA_METADATA.registeredOffice} ·{' '}
              {GDWA_METADATA.email}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={ORIGINAL_PDF_URL}
              download="GDWA-Membership-Form.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0D0C] transition hover:bg-[#FB9186]"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <a
              href={ORIGINAL_PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open Fullscreen
            </a>
          </div>
        </div>
      </section>

      {/* Original Official PDF Viewer */}
      <div className="mx-auto max-w-5xl space-y-4 px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#171615]">
            <FileText className="h-4 w-4 text-[#C86D62]" />
            Original Official GDWA Membership Form (2 Pages)
          </span>
          <span>
            Submit signed form & attachments to {GDWA_METADATA.email} or GDWA Office ({' '}
            {GDWA_METADATA.registeredOffice})
          </span>
        </div>

        <div className="overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[0_16px_48px_rgba(0,0,0,0.05)]">
          <iframe
            src={`${ORIGINAL_PDF_URL}#view=FitH`}
            title="GDWA Original Membership Form"
            className="h-[82vh] min-h-[680px] w-full bg-[#F2EFEA]"
          />
        </div>
      </div>
    </div>
  );
}
