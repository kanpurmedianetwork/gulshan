import { useState } from 'react';
import { Phone, Plus, Search, X } from 'lucide-react';
import type { ResidentEntry } from '../data/portalData';

interface DirectorySectionProps {
  residents: ResidentEntry[];
  onAddResident: (resident: Omit<ResidentEntry, 'id'>) => void;
}

export function DirectorySection({ residents, onAddResident }: DirectorySectionProps) {
  const [search, setSearch] = useState('');
  const [towerFilter, setTowerFilter] = useState<'All' | 'Tower 1' | 'Tower 2' | 'Tower 3'>('All');
  const [showAdd, setShowAdd] = useState(false);

  const [familyName, setFamilyName] = useState('');
  const [primaryResident, setPrimaryResident] = useState('');
  const [tower, setTower] = useState<'Tower 1' | 'Tower 2' | 'Tower 3'>('Tower 1');
  const [floor, setFloor] = useState('14');
  const [unitNumber, setUnitNumber] = useState('');
  const [intercom, setIntercom] = useState('');
  const [occupation, setOccupation] = useState('');

  const q = search.trim().toLowerCase();
  const filtered = residents.filter((r) => {
    if (towerFilter !== 'All' && r.tower !== towerFilter) return false;
    if (!q) return true;
    return (
      r.familyName.toLowerCase().includes(q) ||
      r.primaryResident.toLowerCase().includes(q) ||
      r.unitNumber.toLowerCase().includes(q) ||
      r.clubs.some((c) => c.toLowerCase().includes(q))
    );
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!familyName.trim() || !primaryResident.trim() || !unitNumber.trim()) return;
    onAddResident({
      familyName: familyName.trim(),
      primaryResident: primaryResident.trim(),
      tower,
      floor: Math.min(34, Math.max(1, Number(floor) || 1)),
      unitNumber: unitNumber.trim().toUpperCase(),
      unitType: '4 BHK Residence',
      intercom: intercom.trim() || '1000',
      occupation: occupation.trim() || 'Resident',
      clubs: ['Dynasty Community'],
      badges: ['Verified'],
      since: '2026',
    });
    setFamilyName('');
    setPrimaryResident('');
    setUnitNumber('');
    setIntercom('');
    setOccupation('');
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
              Towers 1 – 3 · 34 Floors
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
            Add Household
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8">
        {/* Filter + Search */}
        <div className="flex flex-col justify-between gap-4 border-b border-black/[0.08] pb-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Tower 1', 'Tower 2', 'Tower 3'] as const).map((tw) => (
              <button
                key={tw}
                onClick={() => setTowerFilter(tw)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  towerFilter === tw
                    ? 'bg-[#0E0D0C] text-white'
                    : 'text-[#57534E] hover:bg-black/[0.05]'
                }`}
              >
                {tw}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A746E]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, unit, club..."
              className="w-full rounded-full border border-black/[0.08] bg-white py-1.5 pl-8 pr-4 text-xs focus:border-black/25 focus:outline-none"
            />
          </div>
        </div>

        {/* Minimal Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((res) => (
            <div
              key={res.id}
              className="flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-[#7A746E]">
                  <span className="font-semibold uppercase tracking-[0.18em] text-[#C86D62]">
                    {res.unitNumber}
                  </span>
                  <span>
                    {res.tower} · Fl {res.floor}
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-lg text-[#171615]">{res.familyName}</h2>
                <p className="text-xs text-[#57534E]">{res.primaryResident}</p>
                <p className="mt-1 text-[11px] text-[#8A847D]">{res.occupation}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-black/[0.05] pt-3.5 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#171615]">
                  <Phone className="h-3 w-3 text-[#C86D62]" />
                  Ext. {res.intercom}
                </span>
                <span className="text-[11px] text-[#7A746E]">{res.clubs[0]}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-[#8A847D]">
          Sample resident entries shown for demonstration across Towers 1–3; profiles added here
          save locally in your browser.
        </p>
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-lg uppercase tracking-wider text-[#171615]">
                Add Household
              </h3>
              <button onClick={() => setShowAdd(false)} className="text-[#7A746E]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                required
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
                placeholder="Family Title *"
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              />
              <input
                required
                value={primaryResident}
                onChange={(e) => setPrimaryResident(e.target.value)}
                placeholder="Resident Names *"
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              />
              <div className="grid grid-cols-3 gap-2">
                <select
                  value={tower}
                  onChange={(e) => setTower(e.target.value as typeof tower)}
                  className="rounded-xl border border-black/10 px-2.5 py-2 text-xs focus:outline-none"
                >
                  <option value="Tower 1">Tower 1</option>
                  <option value="Tower 2">Tower 2</option>
                  <option value="Tower 3">Tower 3</option>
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
                  placeholder="Unit *"
                  className="rounded-xl border border-black/10 px-3 py-2 text-xs focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={intercom}
                  onChange={(e) => setIntercom(e.target.value)}
                  placeholder="Intercom"
                  className="rounded-xl border border-black/10 px-3.5 py-2 text-xs focus:outline-none"
                />
                <input
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  placeholder="Profession"
                  className="rounded-xl border border-black/10 px-3.5 py-2 text-xs focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#0E0D0C] py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                Save Profile
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
