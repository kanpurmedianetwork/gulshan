import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PortalTab =
  | 'overview'
  | 'events-notices'
  | 'council'
  | 'directory'
  | 'causes'
  | 'membership'
  | 'estate';

interface NavbarProps {
  activeTab: PortalTab;
  onSelectTab: (tab: PortalTab) => void;
  urgentNoticesCount: number;
  onOpenAnnouncements: () => void;
}

const NAV_ITEMS: { id: PortalTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'events-notices', label: 'Events & Notices' },
  { id: 'council', label: 'Council' },
  { id: 'directory', label: 'Directory' },
  { id: 'causes', label: 'Causes' },
  { id: 'membership', label: 'Membership' },
  { id: 'estate', label: 'Estate' },
];

export function Navbar({
  activeTab,
  onSelectTab,
  urgentNoticesCount,
  onOpenAnnouncements,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (tab: PortalTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-[#0E0D0C]/75 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.22)] backdrop-blur-2xl'
          : 'bg-gradient-to-b from-black/55 via-black/25 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Minimalist Transparent Crest */}
        <button
          onClick={() => handleNav('overview')}
          className="group flex items-center gap-3.5 text-left focus:outline-none"
        >
          <img
            src="/images/logo.webp"
            alt="Gulshan Dynasty"
            className="h-9 w-auto object-contain brightness-110 transition duration-300 group-hover:opacity-90"
          />
          <div className="hidden border-l border-white/20 pl-3.5 sm:block">
            <span className="block font-serif text-xs uppercase tracking-[0.26em] text-white">
              Dynasty
            </span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-white/60">
              Residents · Sec 144
            </span>
          </div>
        </button>

        {/* Ultra-Clean Transparent Luxury Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`group relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                  isActive ? 'text-white' : 'text-white/65 hover:text-white'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {item.label}
                  {item.id === 'events-notices' && urgentNoticesCount > 0 && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FB9186]" />
                  )}
                </span>
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#FB9186] transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-75'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Minimal Pill + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenAnnouncements}
            className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md transition hover:border-[#FB9186]/60 hover:bg-white/15 sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#FB9186]" />
            {urgentNoticesCount} Pinned
          </button>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle Menu"
            className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 text-white backdrop-blur-md lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Frosted Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-4 mt-3 rounded-2xl border border-white/15 bg-[#121110]/90 p-3 backdrop-blur-2xl lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`rounded-xl px-3.5 py-2.5 text-left text-xs uppercase tracking-[0.16em] transition ${
                    isActive
                      ? 'bg-white text-[#0E0D0C] font-semibold'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
