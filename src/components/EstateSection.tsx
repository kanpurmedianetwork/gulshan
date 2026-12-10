import { useState } from 'react';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import {
  AMENITIES,
  type AmenityItem,
  ESTATE_IDENTITY,
  GALLERY_IMAGES,
  SITE_PLAN_COMMERCIAL,
  SITE_PLAN_RESIDENTIAL,
} from '../data/estateData';
import type { AmenityBooking } from '../hooks/usePortalState';
import { EstateIcon } from './EstateIcon';

interface EstateSectionProps {
  bookings: AmenityBooking[];
  onBookAmenity: (booking: Omit<AmenityBooking, 'id'>) => void;
}

export function EstateSection({ bookings, onBookAmenity }: EstateSectionProps) {
  const [subTab, setSubTab] = useState<'amenities' | 'site-plan' | 'location' | 'gallery'>(
    'amenities',
  );
  const [legendSearch, setLegendSearch] = useState('');
  const [bookingTarget, setBookingTarget] = useState<AmenityItem | null>(null);
  const [residentName, setResidentName] = useState('');
  const [unitNumber, setUnitNumber] = useState('');
  const [bookDate, setBookDate] = useState('2026-12-20');
  const [slot, setSlot] = useState('06:00 PM – 07:30 PM');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const lq = legendSearch.trim().toLowerCase();
  const filteredPoints = SITE_PLAN_RESIDENTIAL.filter(
    (p) => !lq || p.name.toLowerCase().includes(lq) || p.code.includes(lq),
  );

  const activeImage = lightboxIdx !== null ? GALLERY_IMAGES[lightboxIdx] : null;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingTarget || !residentName.trim() || !unitNumber.trim()) return;
    onBookAmenity({
      amenityName: bookingTarget.name,
      residentName: residentName.trim(),
      unitNumber: unitNumber.trim().toUpperCase(),
      date: bookDate,
      slot,
    });
    setResidentName('');
    setUnitNumber('');
    setBookingTarget(null);
  };

  return (
    <div className="space-y-14">
      {/* Obsidian Header */}
      <section className="relative overflow-hidden bg-[#0E0D0C] pb-14 pt-32 text-white">
        <img
          src="/images/project-information.webp"
          alt="Gulshan Dynasty Estate"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-[#0E0D0C]" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#FB9186]">
              From gulshandynasty.com
            </p>
            <h1 className="mt-2 font-serif text-3xl font-normal uppercase tracking-[0.14em] sm:text-4xl">
              Estate & Architecture
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'amenities', label: `Amenities (${AMENITIES.length})` },
              { id: 'site-plan', label: 'Site Plan (41)' },
              { id: 'location', label: 'Location' },
              { id: 'gallery', label: 'Gallery' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setSubTab(t.id as typeof subTab)}
                className={`rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition ${
                  subTab === t.id
                    ? 'bg-white text-[#0E0D0C]'
                    : 'border border-white/20 text-white/75 hover:bg-white/10'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* AMENITIES */}
        {subTab === 'amenities' && (
          <div className="space-y-6">
            {bookings.length > 0 && (
              <p className="text-xs text-[#16362E]">
                {bookings.length} resident slot request(s) recorded locally.
              </p>
            )}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {AMENITIES.map((am) => (
                <div
                  key={am.id}
                  className="group flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(0,0,0,0.05)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E0D0C] text-[#FB9186] transition group-hover:bg-[#16362E] group-hover:text-emerald-200">
                        <EstateIcon name={am.iconKey} className="h-5 w-5" strokeWidth={1.4} />
                      </div>
                      <span className="rounded-full bg-[#FAF8F5] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7A746E]">
                        {am.category}
                      </span>
                    </div>
                    <div>
                      <h2 className="font-serif text-lg text-[#171615]">{am.name}</h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                        {am.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-black/[0.05] pt-3.5 text-xs">
                    <span className="text-[#7A746E]">{am.timings}</span>
                    {am.bookable && (
                      <button
                        onClick={() => setBookingTarget(am)}
                        className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C86D62] hover:text-[#171615]"
                      >
                        Request Slot →
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SITE PLAN */}
        {subTab === 'site-plan' && (
          <div className="space-y-10">
            <div className="overflow-hidden rounded-3xl border border-black/[0.07] bg-white p-3">
              <img
                src="/images/site-plan.webp"
                alt="Gulshan Dynasty Site Plan"
                className="w-full rounded-2xl object-contain"
              />
            </div>

            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <h2 className="font-serif text-xl uppercase tracking-[0.12em] text-[#171615]">
                  41-Point Residential & Commercial Legend
                </h2>
                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A746E]" />
                  <input
                    value={legendSearch}
                    onChange={(e) => setLegendSearch(e.target.value)}
                    placeholder="Find zone..."
                    className="w-full rounded-full border border-black/[0.08] bg-white py-1.5 pl-8 pr-4 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredPoints.map((pt) => (
                  <div
                    key={pt.code}
                    className="flex items-center gap-3 rounded-xl border border-black/[0.06] bg-white px-3.5 py-2.5"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0E0D0C] text-[10px] font-semibold text-[#FB9186]">
                      {pt.code}
                    </span>
                    <span className="text-xs text-[#171615]">{pt.name}</span>
                  </div>
                ))}
                {SITE_PLAN_COMMERCIAL.map((pt) => (
                  <div
                    key={pt.code}
                    className="flex items-center gap-3 rounded-xl border border-[#F1D5D1] bg-[#FFF9F8] px-3.5 py-2.5"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C86D62] text-[10px] font-semibold text-white">
                      {pt.code}
                    </span>
                    <span className="text-xs text-[#171615]">{pt.name} (Commercial)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* LOCATION */}
        {subTab === 'location' && (
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="overflow-hidden rounded-3xl border border-black/[0.07] bg-white p-3 lg:col-span-7">
              <img
                src="/images/locationmap.webp"
                alt="Sector 144 Location Map"
                className="w-full rounded-2xl object-contain"
              />
            </div>
            <div className="space-y-5 lg:col-span-5">
              <h2 className="font-serif text-2xl uppercase tracking-[0.12em] text-[#171615]">
                Sector 144, Noida
              </h2>
              <p className="text-xs leading-relaxed text-[#57534E]">
                {ESTATE_IDENTITY.architectureCopy[1]}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {ESTATE_IDENTITY.connectivity.map((c) => (
                  <div
                    key={c.title}
                    className="flex flex-col items-center rounded-2xl border border-black/[0.06] bg-white p-4 text-center"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#C86D62]">
                      <EstateIcon name={c.iconKey} className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <p className="mt-2.5 text-xs font-semibold uppercase tracking-wider text-[#171615]">
                      {c.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* GALLERY */}
        {subTab === 'gallery' && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_IMAGES.map((img, idx) => (
              <div
                key={img.id}
                onClick={() => setLightboxIdx(idx)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-black/[0.07] bg-white"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#EAE6E1]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="px-4 py-3">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#C86D62]">
                    {img.collection}
                  </p>
                  <p className="mt-0.5 text-xs text-[#171615]">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {bookingTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-black/10 bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-base uppercase tracking-wider text-[#171615]">
                Book {bookingTarget.name}
              </h3>
              <button onClick={() => setBookingTarget(null)} className="text-[#7A746E]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleBook} className="space-y-3">
              <input
                required
                value={residentName}
                onChange={(e) => setResidentName(e.target.value)}
                placeholder="Resident Name *"
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              />
              <input
                required
                value={unitNumber}
                onChange={(e) => setUnitNumber(e.target.value)}
                placeholder="Unit (e.g. T1-2101) *"
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              />
              <input
                type="date"
                value={bookDate}
                onChange={(e) => setBookDate(e.target.value)}
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              />
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="w-full rounded-xl border border-black/10 px-3.5 py-2 text-sm focus:outline-none"
              >
                <option value="06:30 AM – 08:00 AM">06:30 AM – 08:00 AM</option>
                <option value="06:00 PM – 07:30 PM">06:00 PM – 07:30 PM</option>
                <option value="07:30 PM – 09:30 PM">07:30 PM – 09:30 PM</option>
              </select>
              <button
                type="submit"
                className="w-full rounded-full bg-[#0E0D0C] py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                Request Slot
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {activeImage && lightboxIdx !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm">
          <button
            onClick={() => setLightboxIdx(null)}
            className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            onClick={() =>
              setLightboxIdx((lightboxIdx - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)
            }
            className="absolute left-4 rounded-full bg-white/10 p-2.5 text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="max-w-4xl text-center">
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="mx-auto max-h-[75vh] rounded-xl object-contain"
            />
            <p className="mt-3 font-serif text-sm text-white">{activeImage.caption}</p>
          </div>
          <button
            onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY_IMAGES.length)}
            className="absolute right-4 rounded-full bg-white/10 p-2.5 text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
