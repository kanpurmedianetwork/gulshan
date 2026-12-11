import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AMENITIES, ESTATE_IDENTITY } from '../data/estateData';
import type { CommunityCause, NoticeItem, ResidentEvent } from '../data/portalData';
import { EstateIcon } from './EstateIcon';
import type { PortalTab } from './Navbar';

interface OverviewSectionProps {
  notices: NoticeItem[];
  events: ResidentEvent[];
  causes: CommunityCause[];
  residentCount: number;
  councilCount: number;
  onSelectTab: (tab: PortalTab) => void;
}

const HERO_SLIDES = [
  {
    image: '/images/banner-1.webp',
    overline: ESTATE_IDENTITY.taglines[0].overline,
    headline: ESTATE_IDENTITY.taglines[0].headline,
  },
  {
    image: '/images/banner-2.webp',
    overline: ESTATE_IDENTITY.taglines[1].overline,
    headline: ESTATE_IDENTITY.taglines[1].headline,
  },
  {
    image: '/images/banner-3.webp',
    overline: ESTATE_IDENTITY.taglines[2].overline,
    headline: ESTATE_IDENTITY.taglines[2].headline,
  },
];

export function OverviewSection({
  notices,
  events,
  causes,
  residentCount,
  councilCount,
  onSelectTab,
}: OverviewSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length), 6500);
    return () => clearInterval(id);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const featuredAnnouncement = notices.find((n) => n.bannerImage);
  const topNotice = notices.find((n) => n.pinned) ?? notices[0];
  const nextEvent = events[0];
  const leadCause = causes[0];

  const go = (tab: PortalTab) => {
    onSelectTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-24">
      {/* Full-Bleed Architectural Hero */}
      <section className="relative flex min-h-[90svh] items-end overflow-hidden bg-[#0E0D0C]">
        <img
          src={currentSlide.image}
          alt={currentSlide.headline}
          className="absolute inset-0 h-full w-full object-cover opacity-85 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/40 to-black/30" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-white/90 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FB9186]" />
                {ESTATE_IDENTITY.certification}
              </div>

              <p className="font-serif text-xs uppercase tracking-[0.3em] text-white/75 sm:text-sm">
                {currentSlide.overline}
              </p>

              <h1 className="font-serif text-4xl font-normal uppercase tracking-[0.14em] text-white sm:text-6xl">
                {currentSlide.headline}
              </h1>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => go('events-notices')}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0D0C] transition hover:bg-[#FB9186]"
                >
                  Events & Notices
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => go('membership')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:bg-white/15"
                >
                  GDWA Membership
                </button>
              </div>
            </div>

            {/* Minimal Carousel Arrows */}
            <div className="flex items-center gap-2 self-start lg:self-end">
              <button
                onClick={() => setSlideIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                aria-label="Previous slide"
                className="rounded-full border border-white/20 bg-white/10 p-2.5 text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="rounded-full border border-white/20 bg-white/10 p-2.5 text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Floating Glass Stats Strip */}
          <div className="mt-12 grid grid-cols-2 divide-y divide-white/10 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xl sm:grid-cols-5 sm:divide-x sm:divide-y-0">
            {ESTATE_IDENTITY.stats.map((stat) => (
              <div key={stat.label} className="px-5 py-4 text-center sm:text-left">
                <p className="font-serif text-2xl font-medium text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-[#FB9186]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI-Era Minimal Bento: 4 Core Community Pillars */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C86D62]">
              Resident Pulse
            </p>
            <h2 className="mt-2 font-serif text-2xl font-normal uppercase tracking-[0.12em] text-[#171615] sm:text-3xl">
              Living at Dynasty
            </h2>
          </div>
          <span className="text-xs uppercase tracking-[0.16em] text-[#7A746E]">
            {ESTATE_IDENTITY.statusBadge}
          </span>
        </div>

        {featuredAnnouncement?.bannerImage && (
          <button
            onClick={() => go('events-notices')}
            className="group mb-6 block w-full overflow-hidden rounded-3xl border border-black/[0.08] bg-[#0E0D0C] text-left shadow-[0_18px_48px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5"
          >
            <div className="relative overflow-hidden">
              <img
                src={featuredAnnouncement.bannerImage}
                alt={featuredAnnouncement.title}
                className="max-h-[340px] w-full object-cover transition duration-500 group-hover:scale-[1.01]"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0E0D0C] px-6 py-4 text-white">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FB9186]">
                    Announcement · 12th & 13th Dec 2026
                  </span>
                  <p className="mt-0.5 font-serif text-base sm:text-lg">
                    {featuredAnnouncement.title}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] text-white group-hover:bg-white group-hover:text-[#0E0D0C]">
                  View Announcement <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </button>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Notice */}
          <button
            onClick={() => go('events-notices')}
            className="group flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white p-6 text-left transition duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)]"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Bell className="h-4 w-4 text-[#C86D62]" />
                <ArrowUpRight className="h-4 w-4 text-[#9C958E] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#171615]" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A746E]">
                  Latest Notice · {notices.length}
                </p>
                <h3 className="mt-2 font-serif text-lg leading-snug text-[#171615]">
                  {topNotice?.title}
                </h3>
              </div>
            </div>
            <p className="mt-6 text-xs text-[#7A746E]">{topNotice?.date} · Circular</p>
          </button>

          {/* Upcoming Event */}
          <button
            onClick={() => go('events-notices')}
            className="group flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white p-6 text-left transition duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)]"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <CalendarDays className="h-4 w-4 text-[#C86D62]" />
                <ArrowUpRight className="h-4 w-4 text-[#9C958E] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#171615]" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A746E]">
                  Next Gathering · {events.length} Upcoming
                </p>
                <h3 className="mt-2 font-serif text-lg leading-snug text-[#171615]">
                  {nextEvent?.title}
                </h3>
              </div>
            </div>
            <p className="mt-6 text-xs text-[#7A746E]">
              {nextEvent?.date} · {nextEvent?.venue}
            </p>
          </button>

          {/* Council of Dynasty */}
          <button
            onClick={() => go('council')}
            className="group flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white p-6 text-left transition duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)]"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <ShieldCheck className="h-4 w-4 text-[#171615]" />
                <ArrowUpRight className="h-4 w-4 text-[#9C958E] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#171615]" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A746E]">
                  GDWA · Reg. GBN/07120/2025-2026
                </p>
                <h3 className="mt-2 font-serif text-lg leading-snug text-[#171615]">
                  Council of Dynasty
                </h3>
              </div>
            </div>
            <p className="mt-6 text-xs text-[#7A746E]">
              {councilCount} Ballot Nominees · Towers A, B & C
            </p>
          </button>

          {/* Causes & Directory */}
          <div className="grid grid-rows-2 gap-4">
            <button
              onClick={() => go('causes')}
              className="group flex items-center justify-between rounded-2xl border border-black/[0.07] bg-[#16362E] p-5 text-left text-white transition hover:bg-[#1b4339]"
            >
              <div>
                <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-emerald-300">
                  <HeartHandshake className="h-3.5 w-3.5" />
                  Causes ({causes.length})
                </p>
                <p className="mt-1 font-serif text-sm">{leadCause?.title}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-emerald-200" />
            </button>

            <button
              onClick={() => go('directory')}
              className="group flex items-center justify-between rounded-2xl border border-black/[0.07] bg-[#0E0D0C] p-5 text-left text-white transition hover:bg-[#1d1b19]"
            >
              <div>
                <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#FB9186]">
                  <Users className="h-3.5 w-3.5" />
                  Resident Directory
                </p>
                <p className="mt-1 font-serif text-sm">{residentCount} Listed · Towers A, B & C</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FB9186]" />
            </button>
          </div>
        </div>
      </section>

      {/* Minimal Architectural Editorial Split */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img
              src="/images/overview.webp"
              alt="Horizon Embracing Opulence"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
            />
          </div>
          <div className="space-y-6 lg:col-span-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C86D62]">
              Art Deco · Hindon Vistas · Sector 144
            </p>
            <h2 className="font-serif text-3xl font-normal uppercase tracking-[0.12em] text-[#171615]">
              {ESTATE_IDENTITY.overviewHeading}
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E]">
              {ESTATE_IDENTITY.overviewCopy[1]}
            </p>

            {/* 4 Clean Connectivity Pills */}
            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {ESTATE_IDENTITY.connectivity.map((c) => (
                <div
                  key={c.title}
                  className="flex flex-col items-center rounded-2xl border border-black/[0.06] bg-white p-4 text-center"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#C86D62]">
                    <EstateIcon name={c.iconKey} className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#171615]">
                    {c.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Signature Amenities Whisper Strip */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C86D62]">
              Curated Spaces
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-normal uppercase tracking-[0.12em] text-[#171615]">
              Estate Highlights
            </h2>
          </div>
          <button
            onClick={() => go('estate')}
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#171615] hover:text-[#C86D62]"
          >
            All 15 Amenities & Site Plan <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {AMENITIES.slice(0, 6).map((am) => (
            <button
              key={am.id}
              onClick={() => go('estate')}
              className="group flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white p-5 text-left transition duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:shadow-[0_14px_32px_rgba(0,0,0,0.05)] focus:outline-none"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E0D0C] text-[#FB9186] transition duration-300 group-hover:scale-105 group-hover:bg-[#16362E] group-hover:text-emerald-200">
                <EstateIcon name={am.iconKey} className="h-5 w-5" strokeWidth={1.4} />
              </div>
              <div className="mt-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8A847D]">
                  {am.category.split(' ')[0]}
                </p>
                <p className="mt-1 font-serif text-sm font-medium text-[#171615]">{am.name}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
