import { useEffect, useState } from 'react';
import {
  type CommunityCause,
  INITIAL_CAUSES,
  INITIAL_EVENTS,
  INITIAL_NOTICES,
  INITIAL_RESIDENTS,
  type NoticeItem,
  type ResidentEntry,
  type ResidentEvent,
} from '../data/portalData';

export interface CouncilInquiry {
  id: string;
  senderName: string;
  unitNumber: string;
  topic: string;
  message: string;
  submittedAt: string;
}

export interface AmenityBooking {
  id: string;
  amenityName: string;
  residentName: string;
  unitNumber: string;
  date: string;
  slot: string;
}

export interface MembershipApplication {
  id: string;
  referenceNo: string;
  membershipType: 'Life Member' | 'Yearly Member';
  feeAmount: number;
  applicantName: string;
  fatherOrHusbandName: string;
  gulshanAddress: string;
  correspondenceAddress: string;
  dob: string;
  occupation: string;
  phone: string;
  email: string;
  pan: string;
  idProofType: string;
  idProofFileName: string;
  ownershipProofType: string;
  ownershipProofFileName: string;
  paymentMode: 'UPI / Scan & Pay' | 'Cheque / DD' | 'Cash';
  paymentReference: string;
  paymentDate: string;
  place: string;
  declarationAccepted: boolean;
  submittedAt: string;
  photoDataUrl?: string;
}

interface StoredPortalState {
  notices: NoticeItem[];
  acknowledgedNoticeIds: string[];
  events: ResidentEvent[];
  rsvpedEventIds: string[];
  residents: ResidentEntry[];
  causes: CommunityCause[];
  pledgedCauseIds: string[];
  councilInquiries: CouncilInquiry[];
  amenityBookings: AmenityBooking[];
  membershipApplications: MembershipApplication[];
}

const STORAGE_KEY = 'gulshan_dynasty_portal_v3';

const DEFAULT_STATE: StoredPortalState = {
  notices: INITIAL_NOTICES,
  acknowledgedNoticeIds: ['not-2'],
  events: INITIAL_EVENTS,
  rsvpedEventIds: ['evt-1'],
  residents: INITIAL_RESIDENTS,
  causes: INITIAL_CAUSES,
  pledgedCauseIds: ['cause-1'],
  councilInquiries: [],
  amenityBookings: [],
  membershipApplications: [],
};

function loadInitialState(): StoredPortalState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredPortalState>;
    return {
      notices: parsed.notices ?? DEFAULT_STATE.notices,
      acknowledgedNoticeIds: parsed.acknowledgedNoticeIds ?? DEFAULT_STATE.acknowledgedNoticeIds,
      events: parsed.events ?? DEFAULT_STATE.events,
      rsvpedEventIds: parsed.rsvpedEventIds ?? DEFAULT_STATE.rsvpedEventIds,
      residents: parsed.residents ?? DEFAULT_STATE.residents,
      causes: parsed.causes ?? DEFAULT_STATE.causes,
      pledgedCauseIds: parsed.pledgedCauseIds ?? DEFAULT_STATE.pledgedCauseIds,
      councilInquiries: parsed.councilInquiries ?? [],
      amenityBookings: parsed.amenityBookings ?? [],
      membershipApplications: parsed.membershipApplications ?? [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function usePortalState() {
  const [state, setState] = useState<StoredPortalState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const toggleAcknowledgeNotice = (id: string) => {
    setState((prev) => {
      const already = prev.acknowledgedNoticeIds.includes(id);
      return {
        ...prev,
        acknowledgedNoticeIds: already
          ? prev.acknowledgedNoticeIds.filter((x) => x !== id)
          : [...prev.acknowledgedNoticeIds, id],
        notices: prev.notices.map((n) =>
          n.id === id
            ? { ...n, acknowledgedCount: Math.max(0, n.acknowledgedCount + (already ? -1 : 1)) }
            : n,
        ),
      };
    });
  };

  const addNotice = (notice: Omit<NoticeItem, 'id' | 'acknowledgedCount'>) => {
    setState((prev) => ({
      ...prev,
      notices: [
        {
          ...notice,
          id: `not-${Date.now()}`,
          acknowledgedCount: 1,
        },
        ...prev.notices,
      ],
    }));
  };

  const toggleRsvpEvent = (id: string) => {
    setState((prev) => {
      const already = prev.rsvpedEventIds.includes(id);
      return {
        ...prev,
        rsvpedEventIds: already
          ? prev.rsvpedEventIds.filter((x) => x !== id)
          : [...prev.rsvpedEventIds, id],
        events: prev.events.map((e) =>
          e.id === id
            ? {
                ...e,
                attendees: Math.min(e.capacity, Math.max(0, e.attendees + (already ? -1 : 1))),
              }
            : e,
        ),
      };
    });
  };

  const addResident = (resident: Omit<ResidentEntry, 'id'>) => {
    setState((prev) => ({
      ...prev,
      residents: [
        {
          ...resident,
          id: `res-${Date.now()}`,
        },
        ...prev.residents,
      ],
    }));
  };

  const togglePledgeCause = (id: string) => {
    setState((prev) => {
      const already = prev.pledgedCauseIds.includes(id);
      return {
        ...prev,
        pledgedCauseIds: already
          ? prev.pledgedCauseIds.filter((x) => x !== id)
          : [...prev.pledgedCauseIds, id],
        causes: prev.causes.map((c) => {
          if (c.id !== id) return c;
          const increment = c.unitLabel === 'INR raised' ? 5000 : 1;
          return {
            ...c,
            supporters: Math.max(0, c.supporters + (already ? -1 : 1)),
            currentProgress: Math.max(0, c.currentProgress + (already ? -increment : increment)),
          };
        }),
      };
    });
  };

  const addCause = (cause: Omit<CommunityCause, 'id' | 'supporters' | 'currentProgress'>) => {
    setState((prev) => ({
      ...prev,
      causes: [
        {
          ...cause,
          id: `cause-${Date.now()}`,
          supporters: 1,
          currentProgress: 1,
        },
        ...prev.causes,
      ],
    }));
  };

  const submitCouncilInquiry = (inquiry: Omit<CouncilInquiry, 'id' | 'submittedAt'>) => {
    setState((prev) => ({
      ...prev,
      councilInquiries: [
        {
          ...inquiry,
          id: `inq-${Date.now()}`,
          submittedAt: new Date().toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short',
          }),
        },
        ...prev.councilInquiries,
      ],
    }));
  };

  const bookAmenity = (booking: Omit<AmenityBooking, 'id'>) => {
    setState((prev) => ({
      ...prev,
      amenityBookings: [
        {
          ...booking,
          id: `bk-${Date.now()}`,
        },
        ...prev.amenityBookings,
      ],
    }));
  };

  const submitMembershipApplication = (
    app: Omit<MembershipApplication, 'id' | 'referenceNo' | 'submittedAt'>,
  ) => {
    const newApp: MembershipApplication = {
      ...app,
      id: `mem-${Date.now()}`,
      referenceNo: `GDWA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setState((prev) => ({
      ...prev,
      membershipApplications: [newApp, ...prev.membershipApplications],
    }));
    return newApp;
  };

  return {
    ...state,
    toggleAcknowledgeNotice,
    addNotice,
    toggleRsvpEvent,
    addResident,
    togglePledgeCause,
    addCause,
    submitCouncilInquiry,
    bookAmenity,
    submitMembershipApplication,
  };
}
