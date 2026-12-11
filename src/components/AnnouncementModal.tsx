import { useEffect, useState } from 'react';
import { ArrowUpRight, Bell, Check, ChevronLeft, ChevronRight, Trophy, X } from 'lucide-react';
import { BADMINTON_LEAGUE, type NoticeItem } from '../data/portalData';

interface AnnouncementModalProps {
  isOpen: boolean;
  announcements: NoticeItem[];
  acknowledgedNoticeIds: string[];
  onToggleAcknowledge: (id: string) => void;
  onViewAll: () => void;
  onClose: () => void;
}

export function AnnouncementModal({
  isOpen,
  announcements,
  acknowledgedNoticeIds,
  onToggleAcknowledge,
  onViewAll,
  onClose,
}: AnnouncementModalProps) {
  const [index, setIndex] = useState(0);
  const [showSchedule, setShowSchedule] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || announcements.length === 0) return null;

  const safeIndex = index % announcements.length;
  const current = announcements[safeIndex];
  const isAck = acknowledgedNoticeIds.includes(current.id);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0E0D0C] text-white shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close announcement"
          className="absolute right-4 top-4 z-20 rounded-full border border-white/20 bg-black/55 p-2 text-white backdrop-blur-md transition hover:bg-white hover:text-[#0E0D0C]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Banner Image (if present) */}
        {current.bannerImage && (
          <div className="relative bg-black">
            <img
              src={current.bannerImage}
              alt={current.title}
              className="max-h-[340px] w-full object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="space-y-4 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#FB9186]">
              <Bell className="h-3.5 w-3.5" />
              {current.priority} Announcement · {current.referenceNo}
            </span>
            <span className="text-[11px] text-white/50">{current.date}</span>
          </div>

          <h2 className="font-serif text-xl leading-snug text-white sm:text-2xl">
            {current.title}
          </h2>

          <p className="text-xs leading-relaxed text-white/75 sm:text-sm">{current.details}</p>

          {current.id === 'not-badminton-2026' && (
            <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FB9186]">
                  <Trophy className="h-3.5 w-3.5" />
                  Match Sequence · Groups A & B
                </span>
                <button
                  onClick={() => setShowSchedule((s) => !s)}
                  className="text-[11px] text-white/65 underline hover:text-white"
                >
                  {showSchedule ? 'Hide Schedule' : 'Show Schedule'}
                </button>
              </div>
              {showSchedule && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {BADMINTON_LEAGUE.matches.map((m) => (
                      <div
                        key={m.matchNo}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-[11px]"
                      >
                        <span className="font-semibold text-[#FB9186]">M{m.matchNo}</span>
                        <span className="truncate px-2 text-white">
                          {m.teamOne} <span className="text-white/45">vs</span> {m.teamTwo}
                        </span>
                        <span className="text-[10px] text-white/45">{m.group}</span>
                      </div>
                    ))}
                  </div>
                  <img
                    src={BADMINTON_LEAGUE.scheduleImage}
                    alt="Dynasty Badminton Match Sequence and Teams"
                    className="w-full rounded-xl border border-white/10 object-contain"
                  />
                </div>
              )}
            </div>
          )}

          <p className="text-[11px] text-white/45">Issued by {current.issuedBy}</p>

          {/* Actions & Carousel Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => onToggleAcknowledge(current.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  isAck
                    ? 'bg-[#16362E] text-white'
                    : 'bg-white text-[#0E0D0C] hover:bg-[#FB9186]'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
                {isAck ? 'Noted' : 'Acknowledge'} ({current.acknowledgedCount})
              </button>

              <button
                onClick={onViewAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
              >
                All Events & Notices
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {announcements.length > 1 && (
              <div className="flex items-center gap-2 text-xs text-white/60">
                <button
                  onClick={() =>
                    setIndex((i) => (i - 1 + announcements.length) % announcements.length)
                  }
                  aria-label="Previous announcement"
                  className="rounded-full border border-white/15 p-1.5 text-white hover:bg-white/10"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span>
                  {safeIndex + 1} / {announcements.length}
                </span>
                <button
                  onClick={() => setIndex((i) => (i + 1) % announcements.length)}
                  aria-label="Next announcement"
                  className="rounded-full border border-white/15 p-1.5 text-white hover:bg-white/10"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
