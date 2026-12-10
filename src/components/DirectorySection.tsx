import { useState } from 'react';
import { Building2, Plus, Search, X } from 'lucide-react';
import type { ResidentEntry } from '../data/portalData';

interface DirectorySectionProps {
  residents: ResidentEntry[];
  onAddResident: (resident: Omit<ResidentEntry, 'id'>) => void;
}

export function DirectorySection({ residents, onAddResident }: DirectorySectionProps) {
  const [search, setSearch] = useState('');
  const [towerFilter, setTowerFilter] = useState<'All' | 'Tower A' | 'Tower B' | 'Tower C'>('All');
  const [showAdd, setShowAdd] = useState(false);

  const [name, setName] = useState('');
  const [tower, setTower] = useState<'Tower A' | 'Tower B' | 'Tower C'>('Tower A');
  const [floor, setFloor] = useState('14');
  const [unitNumber, setUnitNumber] = useState('');
  const [roleNote, setRoleNote] = useState('');

  const q = search.trim().toLowerCase();
  const filtered = residents.filter((r) => {
    if (towerFilter !== 'All' && r.tower !== towerFilter) return false;
    if (!q) return true;
    return (
      r.name.toLowerCase().includes(q) ||
      r.unitNumber.toLowerCase().includes(q) ||
      r.gdwaRoles.some((role) => role.toLowerCase().includes(q))
    );
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !unitNumber.trim()) return;
    onAddResident({
      name: name.trim(),
      tower,
      floor: Math.min(34, Math.max(1, Number(floor) || 1)),
      unitNumber: unitNumber.trim().toUpperCase(),
      gdwaRoles: roleNote.trim() ? [roleNote.trim()] : ['Resident Member'],
    });
    setName('');
    setUnitNumber('');
    setRoleNote('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-14">
      {/* Obsidian Header */}
      <section className="relative overflow-hidden bg-[#0E0D0C] pb-14 pt-32 text-white">
        <img
          src="/images/banner-1.webp"
          alt="Resident Directory"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-[#0E0D0C]" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#FB9186]">
              Towers A · B · C — 34 Floors
            </p>
            <h1 className="mt-2 font-serif text-3xl font-normal uppercase tracking-[0.14em] sm:text-4xl">
              Resident Directory
            </h1>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:bg-white hover:text-[#0E0D0C]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Resident
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8">
        {/* Filter + Search */}
        <div className="flex flex-col justify-between gap-4 border-b border-black/[0.08] pb-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Tower A', 'Tower B', 'Tower C'] as const).map((tw) => (
              <button
                key={tw}
                onClick={() => setTowerFilter(tw)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  towerFilter === tw
                    ? 'bg-[#0E0D0C] text-white'
                    : 'text-[#57534E] hover:bg-black/[0.05]'
                }`}
              >
                {tw} (
                {tw === 'All'
                  ? residents.length
                  : residents.filter((r) => r.tower === tw).length}
                )
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A746E]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, apt (e.g. B-902)..."
              className="w-full rounded-full border border-black/[0.08] bg-white py-1.5 pl-8 pr-4 text-xs focus:border-black/25 focus:outline-none"
            />
          </div>
        </div>

        {/* Minimal Verified Resident Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((res) => (
            <div
              key={res.id}
              className="flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white p-5"
            >
              <div className="flex items-center gap-3.5">
                {res.photo ? (
                  <img
                    src={res.photo}
                    alt={res.name}
                    className="h-12 w-12 shrink-0 rounded-full object-cover object-top ring-1 ring-black/10"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0E0D0C] font-serif text-xs font-medium text-[#FB9186]">
                    {res.name
                      .split(/\s+/)
                      .map((p) => p[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[11px] text-[#7A746E]">
                    <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.18em] text-[#C86D62]">
                      <Building2 className="h-3 w-3" />
                      {res.unitNumber}
                    </span>
                    <span>
                      {res.tower} · Fl {res.floor}
                    </span>
                  </div>
                  <h2 className="mt-1 truncate font-serif text-lg text-[#171615]">{res.name}</h2>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-black/[0.05] pt-3">
                {res.gdwaRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-[10px] font-medium text-[#57534E] ring-1 ring-black/[0.06]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-[#8A847D]">
          Directory records compiled from Gulshan Dynasty Welfare Association (Reg.
          GBN/07120/2025-2026) election ballot rosters dated 3rd May 2026. Additional profiles added
          here save locally in your browser.
        </p>
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-lg uppercase tracking-wider text-[#171615]">
                Add Resident
              </h3>
              <button onClick={() => setShowAdd(false)} className="text-[#7A746E]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Resident Name *"
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              />
              <div className="grid grid-cols-3 gap-2">
                <select
                  value={tower}
                  onChange={(e) => setTower(e.target.value as typeof tower)}
                  className="rounded-xl border border-black/10 px-2.5 py-2 text-xs focus:outline-none"
                >
                  <option value="Tower A">Tower A</option>
                  <option value="Tower B">Tower B</option>
                  <option value="Tower C">Tower C</option>
                </select>
                <input
                  type="number"
                  min={1}
                  max={34}
                  value={floor}
                  onChange={(e) => setFloor(e.target.value)}
                  placeholder="Floor"
                  className="rounded-xl border border-black/10 px-3 py-2 text-xs focus:outline-none"
                />
                <input
                  required
                  value={unitNumber}
                  onChange={(e) => setUnitNumber(e.target.value)}
                  placeholder="Apt (A-1201) *"
                  className="rounded-xl border border-black/10 px-3 py-2 text-xs focus:outline-none"
                />
              </div>
              <input
                value={roleNote}
                onChange={(e) => setRoleNote(e.target.value)}
                placeholder="Committee / Club Tag (optional)"
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-xs focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#0E0D0C] py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                Save Resident
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
