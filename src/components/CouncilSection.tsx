import { useState } from 'react';
import { Check, ChevronDown, ShieldCheck } from 'lucide-react';
import {
  COUNCIL_MINUTES,
  GDWA_METADATA,
  MANAGING_COMMITTEE_CANDIDATES,
  OFFICE_BEARER_CANDIDATES,
} from '../data/portalData';
import type { CouncilInquiry } from '../hooks/usePortalState';

interface CouncilSectionProps {
  inquiries: CouncilInquiry[];
  onSubmitInquiry: (inquiry: Omit<CouncilInquiry, 'id' | 'submittedAt'>) => void;
}

export function CouncilSection({ inquiries, onSubmitInquiry }: CouncilSectionProps) {
  const [towerFilter, setTowerFilter] = useState<'All' | 'A' | 'B' | 'C'>('All');
  const [senderName, setSenderName] = useState('');
  const [unitNumber, setUnitNumber] = useState('');
  const [topic, setTopic] = useState('Sustainability & IGBC');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [showMinutes, setShowMinutes] = useState(false);

  const filteredMC = MANAGING_COMMITTEE_CANDIDATES.filter(
    (c) => towerFilter === 'All' || c.tower === towerFilter,
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !unitNumber.trim() || !message.trim()) return;
    onSubmitInquiry({
      senderName: senderName.trim(),
      unitNumber: unitNumber.trim().toUpperCase(),
      topic,
      message: message.trim(),
    });
    setSenderName('');
    setUnitNumber('');
    setMessage('');
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <div className="space-y-14">
      {/* Obsidian Header */}
      <section className="relative overflow-hidden bg-[#0E0D0C] pb-14 pt-32 text-white">
        <img
          src="/images/banner-3.webp"
          alt="Council of Dynasty"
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
              Council of Dynasty
            </h1>
            <p className="text-xs text-white/60">
              {GDWA_METADATA.associationName} · Office: {GDWA_METADATA.registeredOffice}
            </p>
          </div>
          <div className="text-xs uppercase tracking-[0.16em] text-white/60 md:text-right">
            <p>Election Ballot Roster</p>
            <p className="mt-0.5 text-[#FB9186]">{GDWA_METADATA.electionDate}</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8">
        {/* Office Bearers Ballot Slate */}
        <section className="space-y-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C86D62]">
              Office Bearer Nominations · {GDWA_METADATA.electionDate}
            </p>
            <h2 className="mt-1 font-serif text-2xl uppercase tracking-[0.12em] text-[#171615]">
              President · Secretary · Joint Secretary
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {(['President', 'Secretary', 'Joint Secretary'] as const).map((post) => {
              const nominees = OFFICE_BEARER_CANDIDATES.filter((c) => c.post === post);
              return (
                <div
                  key={post}
                  className="rounded-2xl border border-black/[0.07] bg-white p-6"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C86D62]">
                    {post}
                  </p>
                  <div className="mt-4 space-y-3">
                    {nominees.map((nom) => (
                      <div
                        key={nom.id}
                        className="flex items-center justify-between rounded-xl border border-black/[0.05] bg-[#FAF9F7] px-3.5 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={nom.photo}
                            alt={nom.name}
                            className="h-11 w-11 shrink-0 rounded-full object-cover object-top ring-1 ring-black/10"
                          />
                          <div>
                            <p className="font-serif text-sm font-medium text-[#171615]">
                              {nom.name}
                            </p>
                            <p className="text-[11px] text-[#7A746E]">Apt {nom.aptNo}</p>
                          </div>
                        </div>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#57534E] ring-1 ring-black/[0.07]">
                          {nom.ballotNo}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Managing Committee Members (MC-1 to MC-25) */}
        <section className="space-y-5">
          <div className="flex flex-col justify-between gap-4 border-b border-black/[0.08] pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C86D62]">
                Managing Committee · GDWA Council
              </p>
              <h2 className="mt-1 font-serif text-2xl uppercase tracking-[0.12em] text-[#171615]">
                Committee Candidates ({filteredMC.length})
              </h2>
            </div>

            <div className="flex gap-2">
              {(['All', 'A', 'B', 'C'] as const).map((tw) => (
                <button
                  key={tw}
                  onClick={() => setTowerFilter(tw)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    towerFilter === tw
                      ? 'bg-[#0E0D0C] text-white'
                      : 'text-[#57534E] hover:bg-black/[0.05]'
                  }`}
                >
                  {tw === 'All' ? 'All Towers' : `Tower ${tw}`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMC.map((mc) => (
              <div
                key={mc.id}
                className="flex items-center justify-between rounded-2xl border border-black/[0.07] bg-white px-5 py-4"
              >
                <div className="flex items-center gap-3.5">
                  {mc.photo ? (
                    <img
                      src={mc.photo}
                      alt={mc.name}
                      className="h-11 w-11 shrink-0 rounded-full object-cover object-top ring-1 ring-black/10"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0E0D0C] font-serif text-xs font-medium text-[#FB9186]">
                      {mc.initials}
                    </div>
                  )}
                  <div>
                    <p className="font-serif text-base text-[#171615]">{mc.name}</p>
                    <p className="text-xs text-[#7A746E]">
                      {mc.aptNo && mc.tower
                        ? `Apt ${mc.aptNo} · Tower ${mc.tower}`
                        : 'Managing Committee'}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#FAF8F5] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#C86D62] ring-1 ring-black/[0.06]">
                  {mc.ballotNo}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Split: Resolutions Drawer + Concise Message Form */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <button
              onClick={() => setShowMinutes((v) => !v)}
              className="flex w-full items-center justify-between rounded-2xl border border-black/[0.07] bg-white px-6 py-4 text-left"
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C86D62]">
                  GDWA Archive
                </p>
                <p className="mt-0.5 font-serif text-base text-[#171615]">
                  Association Records & Minutes ({COUNCIL_MINUTES.length})
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 text-[#7A746E] transition ${showMinutes ? 'rotate-180' : ''}`}
              />
            </button>

            {showMinutes && (
              <div className="space-y-3">
                {COUNCIL_MINUTES.map((min) => (
                  <div
                    key={min.id}
                    className="rounded-2xl border border-black/[0.07] bg-white p-5 text-xs"
                  >
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#C86D62]">
                      {min.date}
                    </p>
                    <p className="mt-1 font-serif text-base text-[#171615]">{min.meetingTitle}</p>
                    <ul className="mt-3 space-y-1.5 text-[#57534E]">
                      {min.resolutions.map((r, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16362E]" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-black/[0.07] bg-white p-6 lg:col-span-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C86D62]">
              GDWA Desk
            </p>
            <h2 className="mt-1 font-serif text-xl text-[#171615]">Message the Council</h2>

            {sent && (
              <p className="mt-3 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs text-emerald-800">
                Logged for the GDWA Council docket.
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Name *"
                  className="rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2 text-xs focus:outline-none"
                />
                <input
                  required
                  value={unitNumber}
                  onChange={(e) => setUnitNumber(e.target.value)}
                  placeholder="Apt (e.g. A-2402) *"
                  className="rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2 text-xs focus:outline-none"
                />
              </div>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2 text-xs focus:outline-none"
              >
                <option value="Sustainability & IGBC">Sustainability & IGBC</option>
                <option value="Security & Mobility">7-Tier Security & Golf Carts</option>
                <option value="Clubhouse & Sports">Clubhouse & Sports</option>
                <option value="GDWA Governance">GDWA Governance & CAM</option>
              </select>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your note or agenda item *"
                className="w-full rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2 text-xs focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#0E0D0C] py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#272422]"
              >
                Send to Council
              </button>
            </form>

            {inquiries.length > 0 && (
              <p className="mt-3 text-[11px] text-[#7A746E]">
                {inquiries.length} submission(s) recorded locally.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
