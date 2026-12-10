import { useState } from 'react';
import { HeartHandshake, Leaf, Plus, X } from 'lucide-react';
import type { CommunityCause } from '../data/portalData';

interface CausesSectionProps {
  causes: CommunityCause[];
  pledgedCauseIds: string[];
  onTogglePledge: (id: string) => void;
  onAddCause: (cause: Omit<CommunityCause, 'id' | 'supporters' | 'currentProgress'>) => void;
}

export function CausesSection({
  causes,
  pledgedCauseIds,
  onTogglePledge,
  onAddCause,
}: CausesSectionProps) {
  const [catFilter, setCatFilter] = useState<'All' | CommunityCause['category']>('All');
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CommunityCause['category']>('IGBC Sustainability');
  const [venue, setVenue] = useState('');
  const [summary, setSummary] = useState('');

  const filtered = causes.filter((c) => catFilter === 'All' || c.category === catFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    onAddCause({
      title: title.trim(),
      category,
      lead: 'Resident Circle',
      venue: venue.trim() || 'Central Lawn',
      nextDriveDate: '2026-12-26',
      targetLabel: '50 Households',
      targetGoal: 50,
      unitLabel: 'households pledged',
      summary: summary.trim(),
      impactHighlights: ['Community-proposed initiative'],
      image: '/images/overview.webp',
    });
    setTitle('');
    setVenue('');
    setSummary('');
    setShowModal(false);
  };

  return (
    <div className="space-y-14">
      {/* Emerald-Obsidian Header */}
      <section className="relative overflow-hidden bg-[#0E1D18] pb-14 pt-32 text-white">
        <img
          src="/images/overview.webp"
          alt="Dynasty Causes"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-[#0E1D18]" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-emerald-300">
              <Leaf className="h-3.5 w-3.5" />
              IGBC Platinum Green Community
            </p>
            <h1 className="mt-2 font-serif text-3xl font-normal uppercase tracking-[0.14em] sm:text-4xl">
              Dynasty Causes
            </h1>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:bg-white hover:text-[#0E1D18]"
          >
            <Plus className="h-3.5 w-3.5" />
            Propose Cause
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8">
        <div className="flex flex-wrap gap-2 border-b border-black/[0.08] pb-5">
          {(
            ['All', 'IGBC Sustainability', 'Community Welfare', 'Pet & Nature Care', 'Senior Wellness'] as const
          ).map((cat) => (
            <button
              key={cat}
              onClick={() => setCatFilter(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                catFilter === cat
                  ? 'bg-[#0E0D0C] text-white'
                  : 'text-[#57534E] hover:bg-black/[0.05]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cause) => {
            const isPledged = pledgedCauseIds.includes(cause.id);
            const pct = Math.min(100, Math.round((cause.currentProgress / cause.targetGoal) * 100));

            return (
              <article
                key={cause.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.07] bg-white"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE6E1]">
                    <img
                      src={cause.image}
                      alt={cause.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
                      {cause.category}
                    </span>
                  </div>
                  <div className="space-y-2.5 p-5">
                    <h2 className="font-serif text-lg leading-snug text-[#171615]">
                      {cause.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-[#57534E]">{cause.summary}</p>
                    <p className="text-[11px] text-[#8A847D]">
                      {cause.venue} · {cause.nextDriveDate}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-black/[0.05] px-5 py-4">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-[#EAE6E1]">
                    <div
                      className="h-full rounded-full bg-[#16362E] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#7A746E]">
                      {cause.supporters} pledged · {pct}%
                    </span>
                    <button
                      onClick={() => onTogglePledge(cause.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                        isPledged
                          ? 'bg-[#16362E] text-white'
                          : 'bg-[#0E0D0C] text-white hover:bg-[#2a2725]'
                      }`}
                    >
                      <HeartHandshake className="h-3 w-3" />
                      {isPledged ? 'Pledged ✓' : 'Pledge'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-lg uppercase tracking-wider text-[#171615]">
                Propose Cause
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
                placeholder="Cause Title *"
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CommunityCause['category'])}
                className="w-full rounded-xl border border-black/10 px-3 py-2 text-xs focus:outline-none"
              >
                <option value="IGBC Sustainability">IGBC Sustainability</option>
                <option value="Community Welfare">Community Welfare</option>
                <option value="Pet & Nature Care">Pet & Nature Care</option>
                <option value="Senior Wellness">Senior Wellness</option>
              </select>
              <input
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="Estate Zone / Venue"
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              />
              <textarea
                required
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Brief objective *"
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#16362E] py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                Launch Cause
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
