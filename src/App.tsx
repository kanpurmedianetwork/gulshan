import { useState } from 'react';
import { AnnouncementModal } from './components/AnnouncementModal';
import { CausesSection } from './components/CausesSection';
import { CouncilSection } from './components/CouncilSection';
import { DirectorySection } from './components/DirectorySection';
import { EstateSection } from './components/EstateSection';
import { EventsNoticesSection } from './components/EventsNoticesSection';
import { Footer } from './components/Footer';
import { MembershipSection } from './components/MembershipSection';
import { Navbar, type PortalTab } from './components/Navbar';
import { OverviewSection } from './components/OverviewSection';
import { MANAGING_COMMITTEE_CANDIDATES, OFFICE_BEARER_CANDIDATES } from './data/portalData';
import { usePortalState } from './hooks/usePortalState';

const ANNOUNCEMENT_DISMISSED_KEY = 'gdwa_announcement_popup_seen_v1';

export function App() {
  const [activeTab, setActiveTab] = useState<PortalTab>('overview');
  const portal = usePortalState();

  const pinnedAnnouncements = portal.notices.filter(
    (n) => n.pinned || n.priority === 'Urgent',
  );

  const [announcementOpen, setAnnouncementOpen] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem(ANNOUNCEMENT_DISMISSED_KEY);
    } catch {
      return true;
    }
  });

  const handleCloseAnnouncement = () => {
    setAnnouncementOpen(false);
    try {
      sessionStorage.setItem(ANNOUNCEMENT_DISMISSED_KEY, '1');
    } catch {
      // ignore storage issues
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F2] text-[#171615]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        urgentNoticesCount={pinnedAnnouncements.length}
        onOpenAnnouncements={() => setAnnouncementOpen(true)}
      />

      <main className="flex-1">
        {activeTab === 'overview' && (
          <OverviewSection
            notices={portal.notices}
            events={portal.events}
            causes={portal.causes}
            residentCount={portal.residents.length}
            councilCount={OFFICE_BEARER_CANDIDATES.length + MANAGING_COMMITTEE_CANDIDATES.length}
            onSelectTab={setActiveTab}
          />
        )}

        {activeTab === 'events-notices' && (
          <EventsNoticesSection
            notices={portal.notices}
            acknowledgedNoticeIds={portal.acknowledgedNoticeIds}
            onToggleAcknowledge={portal.toggleAcknowledgeNotice}
            onAddNotice={portal.addNotice}
            events={portal.events}
            rsvpedEventIds={portal.rsvpedEventIds}
            onToggleRsvp={portal.toggleRsvpEvent}
          />
        )}

        {activeTab === 'council' && (
          <CouncilSection
            inquiries={portal.councilInquiries}
            onSubmitInquiry={portal.submitCouncilInquiry}
          />
        )}

        {activeTab === 'directory' && (
          <DirectorySection
            residents={portal.residents}
            onAddResident={portal.addResident}
          />
        )}

        {activeTab === 'causes' && (
          <CausesSection
            causes={portal.causes}
            pledgedCauseIds={portal.pledgedCauseIds}
            onTogglePledge={portal.togglePledgeCause}
            onAddCause={portal.addCause}
          />
        )}

        {activeTab === 'membership' && <MembershipSection />}

        {activeTab === 'estate' && (
          <EstateSection
            bookings={portal.amenityBookings}
            onBookAmenity={portal.bookAmenity}
          />
        )}
      </main>

      <Footer onSelectTab={setActiveTab} />

      <AnnouncementModal
        isOpen={announcementOpen}
        announcements={pinnedAnnouncements}
        acknowledgedNoticeIds={portal.acknowledgedNoticeIds}
        onToggleAcknowledge={portal.toggleAcknowledgeNotice}
        onViewAll={() => {
          handleCloseAnnouncement();
          setActiveTab('events-notices');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onClose={handleCloseAnnouncement}
      />
    </div>
  );
}

export default App;
