import { ArrowUpRight } from 'lucide-react';
import { ESTATE_IDENTITY } from '../data/estateData';
import type { PortalTab } from './Navbar';

interface FooterProps {
  onSelectTab: (tab: PortalTab) => void;
}

export function Footer({ onSelectTab }: FooterProps) {
  const go = (tab: PortalTab) => {
    onSelectTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-24 border-t border-black/[0.06] bg-[#0E0D0C] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <img src="/images/logo.webp" alt="Gulshan Dynasty" className="h-9 object-contain" />
            <p className="max-w-sm text-xs leading-relaxed text-white/60">
              {ESTATE_IDENTITY.contact.associationName} · Reg. {ESTATE_IDENTITY.contact.registrationNo}
              <br />
              {ESTATE_IDENTITY.contact.registeredOffice}
            </p>
            <div className="flex flex-wrap gap-5 text-xs text-white/75">
              <a href={`mailto:${ESTATE_IDENTITY.contact.associationEmail}`} className="hover:text-[#FB9186]">
                {ESTATE_IDENTITY.contact.associationEmail}
              </a>
              <a href={`tel:${ESTATE_IDENTITY.contact.phone}`} className="hover:text-[#FB9186]">
                {ESTATE_IDENTITY.contact.phone}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 text-xs md:col-span-4">
            <div className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Portal</p>
              <button onClick={() => go('events-notices')} className="block text-white/75 hover:text-white">
                Events & Notices
              </button>
              <button onClick={() => go('council')} className="block text-white/75 hover:text-white">
                Council of Dynasty
              </button>
              <button onClick={() => go('directory')} className="block text-white/75 hover:text-white">
                Resident Directory
              </button>
              <button onClick={() => go('causes')} className="block text-white/75 hover:text-white">
                Causes
              </button>
              <button onClick={() => go('membership')} className="block text-white/75 hover:text-white">
                GDWA Membership Form
              </button>
            </div>
            <div className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Estate</p>
              <button onClick={() => go('estate')} className="block text-white/75 hover:text-white">
                Amenities & Site Plan
              </button>
              <a
                href={ESTATE_IDENTITY.contact.officialWebsite}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-white/75 hover:text-white"
              >
                Official Site <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={ESTATE_IDENTITY.contact.officialNewsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-white/75 hover:text-white"
              >
                News <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={ESTATE_IDENTITY.contact.officialEventsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-white/75 hover:text-white"
              >
                Gulshan Events <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="space-y-3 text-xs text-white/55 md:col-span-3 md:text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#FB9186]">
              IGBC Platinum Certified
            </p>
            <p>RERA · {ESTATE_IDENTITY.contact.reraNumber}</p>
            <p className="text-[11px] text-white/40">{ESTATE_IDENTITY.statusBadge}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.18em] text-white/40">
          <span>Gulshan Dynasty · Sector 144 Noida</span>
          <span>Data sourced from gulshandynasty.com</span>
        </div>
      </div>
    </footer>
  );
}
