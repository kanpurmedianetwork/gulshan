import { useState } from 'react';
import { Bell, CalendarDays, Check, Plus, Search, Trophy, X } from 'lucide-react';
import {
  BADMINTON_LEAGUE,
  type NoticeCategory,
  type NoticeItem,
  type NoticePriority,
  type ResidentEvent,
} from '../data/portalData';

interface EventsNoticesSectionProps {
  notices: NoticeItem[];
  acknowledgedNoticeIds: string[];
  onToggleAcknowledge: (id: string) => void;
  onAddNotice: (notice: Omit<NoticeItem, 'id' | 'acknowledgedCount'>) => void;
  events: ResidentEvent[];
  rsvpedEventIds: string[];
  onToggleRsvp: (id: string) => void;
}

export function EventsNoticesSection({
  notices,
  acknowledgedNoticeIds,
  onToggleAcknowledge,
  onAddNotice,
  events,
  rsvpedEventIds,
  onToggleRsvp,
}: EventsNoticesSectionProps) {
  const [viewMode, setViewMode] = useState<'all' | 'events' | 'notices'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [scheduleTab, setScheduleTab] = useState<'matches' | 'group-a' | 'group-b' | 'poster'>(
    'matches',
  );
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<NoticeCategory>('Community');
  const [priority, setPriority] = useState<NoticePriority>('Important');
  const [issuedBy, setIssuedBy] = useState('');
  const [summary, setSummary] = useState('');

  const q = searchQuery.trim().toLowerCase();

  const filteredNotices = notices.filter(
    (n) =>
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.summary.toLowerCase().includes(q) ||
      n.category.toLowerCase().includes(q),
  );

  const filteredEvents = events.filter(
    (e) =>
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.venue.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q),
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    onAddNotice({
      title: title.trim(),
      category,
      priority,
      date: new Date().toISOString().slice(0, 10),
      issuedBy: issuedBy.trim() || 'Resident Desk',
      referenceNo: `GD/RES/${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 899)}`,
      summary: summary.trim(),
      details: summary.trim(),
      pinned: priority === 'Urgent',
    });
    setTitle('');
    setIssuedBy('');
    setSummary('');
    setShowModal(false);
  };

  return (
    <div className="space-y-14">
      {/* Dark Obsidian Transparent-Nav Header */}
      <section className="relative overflow-hidden bg-[#0E0D0C] pb-14 pt-32 text-white">
        <img
          src="/images/banner-2.webp"
          alt="Events and Notices"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-[#0E0D0C]" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#FB9186]">
              Community Pulse
            </p>
            <h1 className="mt-2 font-serif text-3xl font-normal uppercase tracking-[0.14em] sm:text-4xl">
              Events & Notices
            </h1>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:bg-white hover:text-[#0E0D0C]"
          >
            <Plus className="h-3.5 w-3.5" />
            Post Notice
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-5 sm:px-8">
        {/* Featured Announcement Spotlight + Tournament Schedule */}
        {notices
          .filter((n) => n.bannerImage)
          .slice(0, 1)
          .map((featured) => {
            const isAck = acknowledgedNoticeIds.includes(featured.id);
            return (
              <section
                key={featured.id}
                className="overflow-hidden rounded-3xl border border-black/[0.08] bg-[#0E0D0C] text-white shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
              >
                <img
                  src={featured.bannerImage}
                  alt={featured.title}
                  className="max-h-[420px] w-full object-cover"
                />
                <div className="flex flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
                  <div className="space-y-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FB9186]">
                      Featured Announcement · {featured.referenceNo}
                    </p>
                    <h2 className="font-serif text-lg sm:text-xl">{featured.title}</h2>
                    <p className="text-xs text-white/65">{featured.summary}</p>
                  </div>
                  <button
                    onClick={() => onToggleAcknowledge(featured.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                      isAck
                        ? 'bg-[#16362E] text-white'
                        : 'bg-white text-[#0E0D0C] hover:bg-[#FB9186]'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                    {isAck ? 'Noted' : 'Acknowledge'} ({featured.acknowledgedCount})
                  </button>
                </div>

                {/* Match Sequence & Teams Schedule */}
                <div className="border-t border-white/10 bg-[#141311] px-6 py-6 sm:px-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FB9186]">
                      <Trophy className="h-3.5 w-3.5" />
                      Tournament Schedule & Teams
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { id: 'matches', label: 'Match Sequence (6)' },
                        { id: 'group-a', label: 'Group A (3 Teams)' },
                        { id: 'group-b', label: 'Group B (3 Teams)' },
                        { id: 'poster', label: 'Official Poster' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setScheduleTab(tab.id as typeof scheduleTab)}
                          className={`rounded-full px-3.5 py-1 text-[11px] font-medium transition ${
                            scheduleTab === tab.id
                              ? 'bg-white text-[#0E0D0C]'
                              : 'border border-white/15 text-white/70 hover:bg-white/10'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {scheduleTab === 'matches' && (
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {BADMINTON_LEAGUE.matches.map((m) => (
                        <div
                          key={m.matchNo}
                          className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                        >
                          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em]">
                            <span className="font-semibold text-[#FB9186]">Match {m.matchNo}</span>
                            <span className="text-white/50">{m.group}</span>
                          </div>
                          <p className="mt-2 font-serif text-sm text-white">{m.teamOne}</p>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">vs</p>
                          <p className="font-serif text-sm text-white">{m.teamTwo}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {(scheduleTab === 'group-a' || scheduleTab === 'group-b') && (
                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                      {BADMINTON_LEAGUE.teams
                        .filter((t) =>
                          scheduleTab === 'group-a' ? t.group === 'Group A' : t.group === 'Group B',
                        )
                        .map((team) => (
                          <div
                            key={team.id}
                            className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                          >
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FB9186]">
                              {team.code} · {team.group}
                            </p>
                            <h3 className="mt-1 font-serif text-base text-white">{team.name}</h3>
                            <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3 text-xs text-white/75">
                              {team.pairs.map((pair, idx) => (
                                <li key={idx} className="leading-snug">
                                  {idx + 1}. {pair}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                    </div>
                  )}

                  {scheduleTab === 'poster' && (
                    <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
                      <img
                        src={BADMINTON_LEAGUE.scheduleImage}
                        alt="Dynasty Badminton Champions League Group A, Group B and Match Sequence"
                        className="w-full object-contain"
                      />
                    </div>
                  )}
                </div>
              </section>
            );
          })}

        {/* Minimal Filter Strip */}
        <div className="flex flex-col justify-between gap-4 border-b border-black/[0.08] pb-5 sm:flex-row sm:items-center">
          <div className="flex gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'events', label: `Events (${events.length})` },
              { id: 'notices', label: `Notices (${notices.length})` },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setViewMode(t.id as typeof viewMode)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  viewMode === t.id
                    ? 'bg-[#0E0D0C] text-white'
                    : 'text-[#57534E] hover:bg-black/[0.05]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A746E]" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter..."
              className="w-full rounded-full border border-black/[0.08] bg-white py-1.5 pl-8 pr-4 text-xs focus:border-black/25 focus:outline-none"
            />
          </div>
        </div>

        {/* Notices Minimal Accordion List */}
        {(viewMode === 'all' || viewMode === 'notices') && (
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 font-serif text-lg uppercase tracking-[0.14em] text-[#171615]">
              <Bell className="h-4 w-4 text-[#C86D62]" />
              Notices
            </h2>

            <div className="divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.07] bg-white">
              {filteredNotices.map((n) => {
                const isAck = acknowledgedNoticeIds.includes(n.id);
                const isOpen = expandedId === n.id;
                return (
                  <div key={n.id} className="p-5 transition hover:bg-[#FAF9F7]">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <button
                        onClick={() => setExpandedId(isOpen ? null : n.id)}
                        className="text-left focus:outline-none"
                      >
                        <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-[#7A746E]">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              n.priority === 'Urgent'
                                ? 'bg-red-500'
                                : n.priority === 'Important'
                                  ? 'bg-[#C86D62]'
                                  : 'bg-[#A8A29E]'
                            }`}
                          />
                          <span className="uppercase tracking-[0.16em]">{n.category}</span>
                          <span>·</span>
                          <span>{n.date}</span>
                        </div>
                        <p className="mt-1 font-serif text-base text-[#171615]">{n.title}</p>
                      </button>

                      <button
                        onClick={() => onToggleAcknowledge(n.id)}
                        className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium transition ${
                          isAck
                            ? 'bg-[#16362E] text-white'
                            : 'border border-black/[0.1] text-[#171615] hover:bg-black/[0.04]'
                        }`}
                      >
                        <Check className="h-3 w-3" />
                        {isAck ? 'Noted' : 'Acknowledge'} ({n.acknowledgedCount})
                      </button>
                    </div>

                    {isOpen && (
                      <div className="mt-3 space-y-3 border-t border-black/[0.05] pt-3 text-xs leading-relaxed text-[#57534E]">
                        {n.bannerImage && (
                          <img
                            src={n.bannerImage}
                            alt={n.title}
                            className="max-h-64 w-full rounded-xl object-cover"
                          />
                        )}
                        <p>{n.details}</p>
                        <p className="text-[11px] text-[#8A847D]">
                          {n.referenceNo} · {n.issuedBy}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Minimal Gallery-Grade Event Cards */}
        {(viewMode === 'all' || viewMode === 'events') && (
          <section className="space-y-5">
            <h2 className="flex items-center gap-2 font-serif text-lg uppercase tracking-[0.14em] text-[#171615]">
              <CalendarDays className="h-4 w-4 text-[#C86D62]" />
              Upcoming Gatherings
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((ev) => {
                const isRsvped = rsvpedEventIds.includes(ev.id);
                return (
                  <article
                    key={ev.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.07] bg-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)]"
                  >
                    <div>
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE6E1]">
                        <img
                          src={ev.image}
                          alt={ev.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
                          {ev.date}
                        </span>
                      </div>
                      <div className="space-y-2 p-5">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C86D62]">
                          {ev.category} · {ev.venue}
                        </p>
                        <h3 className="font-serif text-lg leading-snug text-[#171615]">
                          {ev.title}
                        </h3>
                        <p className="text-xs text-[#7A746E]">{ev.time}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-black/[0.05] px-5 py-3.5">
                      <span className="text-xs text-[#7A746E]">
                        {ev.attendees}/{ev.capacity} going
                      </span>
                      <button
                        onClick={() => onToggleRsvp(ev.id)}
                        className={`rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                          isRsvped
                            ? 'bg-[#16362E] text-white'
                            : 'bg-[#0E0D0C] text-white hover:bg-[#2a2725]'
                        }`}
                      >
                        {isRsvped ? 'RSVP’d ✓' : 'RSVP'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-lg uppercase tracking-wider text-[#171615]">
                Post Notice
              </h3>
              <button onClick={() => setShowModal(false)} className="text-[#7A746E]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title *"
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as NoticeCategory)}
                  className="rounded-xl border border-black/10 px-3 py-2 text-xs focus:outline-none"
                >
                  <option value="Community">Community</option>
                  <option value="Circular">Circular</option>
                  <option value="Sustainability">Sustainability</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Security">Security</option>
                </select>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as NoticePriority)}
                  className="rounded-xl border border-black/10 px-3 py-2 text-xs focus:outline-none"
                >
                  <option value="General">General</option>
                  <option value="Important">Important</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
              <input
                value={issuedBy}
                onChange={(e) => setIssuedBy(e.target.value)}
                placeholder="Issued by (e.g. T1-2101)"
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              />
              <textarea
                required
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Notice details *"
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#0E0D0C] py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                Publish
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
