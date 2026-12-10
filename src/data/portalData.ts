export type NoticeCategory =
  | 'Circular'
  | 'Maintenance'
  | 'Security'
  | 'Sustainability'
  | 'Community';

export type NoticePriority = 'Urgent' | 'Important' | 'General';

export interface NoticeItem {
  id: string;
  title: string;
  category: NoticeCategory;
  priority: NoticePriority;
  date: string;
  issuedBy: string;
  referenceNo: string;
  summary: string;
  details: string;
  pinned?: boolean;
  acknowledgedCount: number;
}

export interface ResidentEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  sitePlanZone: string;
  category: 'Wellness' | 'Sports' | 'Culture' | 'Family & Pets' | 'Sustainability';
  host: string;
  capacity: number;
  attendees: number;
  description: string;
  image: string;
}

export interface CouncilMember {
  id: string;
  name: string;
  role: string;
  committee: string;
  towerUnit: string;
  term: string;
  officeHours: string;
  intercom: string;
  email: string;
  mandate: string;
  initials: string;
  isCoreExecutive: boolean;
}

export interface CouncilMinute {
  id: string;
  meetingTitle: string;
  date: string;
  quorum: string;
  resolutions: string[];
}

export interface ResidentEntry {
  id: string;
  familyName: string;
  primaryResident: string;
  tower: 'Tower 1' | 'Tower 2' | 'Tower 3';
  floor: number;
  unitNumber: string;
  unitType: '4 BHK Residence' | 'Sky Duplex';
  intercom: string;
  occupation: string;
  clubs: string[];
  badges: string[];
  since: string;
  emergencyBloodGroup?: string;
}

export interface CommunityCause {
  id: string;
  title: string;
  category: 'IGBC Sustainability' | 'Community Welfare' | 'Pet & Nature Care' | 'Senior Wellness';
  lead: string;
  venue: string;
  nextDriveDate: string;
  targetLabel: string;
  currentProgress: number;
  targetGoal: number;
  unitLabel: string;
  supporters: number;
  summary: string;
  impactHighlights: string[];
  image: string;
}

export const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: 'not-1',
    title: 'Annual IGBC Platinum Sustainability & Solar Micro-Grid Audit',
    category: 'Sustainability',
    priority: 'Important',
    date: '2026-12-12',
    issuedBy: 'Council of Dynasty · Sustainability Desk',
    referenceNo: 'GD/RWA/2026-114',
    pinned: true,
    acknowledgedCount: 142,
    summary:
      'External IGBC Platinum verification inspection across Towers 1–3, rainwater harvesting pits, and STP recycling lines.',
    details:
      'Inspectors will verify rooftop solar output, greywater treatment metrics, and organic waste composter logs between 10:00 AM and 4:00 PM. Residents are requested to continue wet/dry/e-waste 3-bin segregation at service lobbies.',
  },
  {
    id: 'not-2',
    title: '7-Tier Security Upgrade: Digital Guest QR Pass & Service Entry Protocol',
    category: 'Security',
    priority: 'Urgent',
    date: '2026-12-10',
    issuedBy: 'Estate Security & Facility Office',
    referenceNo: 'GD/SEC/2026-089',
    pinned: true,
    acknowledgedCount: 176,
    summary:
      'All delivery partners and domestic staff must route through the dedicated contactless service entry and verify via Gate Complex QR.',
    details:
      'In line with Gulshan Dynasty contactless service corridor standards, main arrival courts (Zone 2) remain exclusive to residents and pre-approved visitors. Please generate guest QR codes before 9:00 PM for late-evening arrivals.',
  },
  {
    id: 'not-3',
    title: 'Winter Heated Pool & Kids’ Pool Timings + Maintenance Window',
    category: 'Maintenance',
    priority: 'General',
    date: '2026-12-15',
    issuedBy: 'Clubhouse Operations',
    referenceNo: 'GD/CLB/2026-052',
    acknowledgedCount: 98,
    summary:
      'Pool Deck (Zone 32) filtration backwash scheduled every Tuesday 11:00 AM–2:00 PM; morning lap hours extended from 6:30 AM.',
    details:
      'Main Swimming Pool (Zone 33) and Kids’ Pool (Zone 35) thermal balancing is active for December mornings. Open Showers (Zone 37) have warm water enabled.',
  },
  {
    id: 'not-4',
    title: 'Golf Cart Shuttle Winter Schedule & Basement EV Charging Etiquette',
    category: 'Circular',
    priority: 'Important',
    date: '2026-12-18',
    issuedBy: 'Council of Dynasty · Mobility Desk',
    referenceNo: 'GD/RWA/2026-118',
    acknowledgedCount: 119,
    summary:
      'Electric golf carts operate every 12 minutes along Route Zone 7 connecting Gate Complex, Commercial Plaza, and all 3 Tower foyers.',
    details:
      'Residents using Basement B1/B2 EV bays are kindly requested to release charging bays within 30 minutes of full charge so neighbouring households can charge seamlessly.',
  },
  {
    id: 'not-5',
    title: 'Fresh Hydroponic Greens Distribution — Winter Harvest #08',
    category: 'Community',
    priority: 'General',
    date: '2026-12-13',
    issuedBy: 'Dynasty Kitchen Garden Collective',
    referenceNo: 'GD/COM/2026-034',
    acknowledgedCount: 84,
    summary:
      'Complimentary pesticide-free basil, lettuce, and baby spinach baskets available at Club Entrance Plaza (Zone 29) from 8:30 AM.',
    details:
      'Bring your reusable cloth tote to the Club Entrance Plaza. Surplus harvest is shared with our Senior Citizens’ Park morning circle and estate staff.',
  },
];

export const INITIAL_EVENTS: ResidentEvent[] = [
  {
    id: 'evt-1',
    title: 'Sunrise Pranayama & Sound Bath at Meditation Garden',
    date: '2026-12-13',
    time: '07:00 AM – 08:15 AM',
    venue: 'Meditation Garden',
    sitePlanZone: 'Zone 26 · Flanking Water Features',
    category: 'Wellness',
    host: 'Dr. Kavita Malhotra (Wellness Chair)',
    capacity: 45,
    attendees: 34,
    description:
      'Guided breathwork and Tibetan singing-bowl meditation amidst the aromatic herbs and tranquil water channels of the Meditation Garden.',
    image: '/images/gulshan-dynasty-gallery-1.webp',
  },
  {
    id: 'evt-2',
    title: 'Dynasty Winter Premier Cricket Nets & Tennis Mixer',
    date: '2026-12-19',
    time: '04:00 PM – 07:00 PM',
    venue: 'Cricket Net Practice & Tennis Courts',
    sitePlanZone: 'Zones 18 & 19 · Tensile Canopy Tiers',
    category: 'Sports',
    host: 'Vikramaditya & Tower Sports Captains',
    capacity: 60,
    attendees: 47,
    description:
      'Friendly inter-tower 8-over net challenges and mixed doubles at Tennis Courts (2 Nos.) with hot masala chai served under the tensile canopies.',
    image: '/images/gulshan-dynasty-gallery-2.webp',
  },
  {
    id: 'evt-3',
    title: 'Starlight Cinema Night: Classic Family Screening',
    date: '2026-12-20',
    time: '06:30 PM – 09:30 PM',
    venue: 'Open Air Theatre & Central Lawn',
    sitePlanZone: 'Zones 13 & 14',
    category: 'Culture',
    host: 'Council Cultural Committee',
    capacity: 140,
    attendees: 108,
    description:
      'Blankets, acoustic lounge seating, artisanal popcorn from the Commercial Plaza café, and an outdoor movie under the Sector 144 sky.',
    image: '/images/gulshan-dynasty-gallery-4.webp',
  },
  {
    id: 'evt-4',
    title: 'Paws & Play Winter Social + Vet Wellness Camp',
    date: '2026-12-22',
    time: '09:30 AM – 11:30 AM',
    venue: 'Pet Garden (Pet Stead)',
    sitePlanZone: 'Zone 28',
    category: 'Family & Pets',
    host: 'Paws of Dynasty Collective',
    capacity: 40,
    attendees: 29,
    description:
      'Complimentary winter coat checkup by a visiting Noida veterinarian, obedience games, and pet nutrition Q&A.',
    image: '/images/gulshan-dynasty-gallery-5.webp',
  },
  {
    id: 'evt-5',
    title: 'Year-End Dynasty Gala & Acoustic Symphony',
    date: '2026-12-27',
    time: '07:30 PM – 11:00 PM',
    venue: 'Banquet Hall & Banquet Lawn',
    sitePlanZone: 'Zone 38 · Lotus Pond Promenade',
    category: 'Culture',
    host: 'Council of Dynasty',
    capacity: 220,
    attendees: 164,
    description:
      'Annual black-tie & festive community dinner celebrating our first year post-handover, featuring live Sufi acoustic sets and children’s showcase.',
    image: '/images/banner-2.webp',
  },
  {
    id: 'evt-6',
    title: 'Zero-Waste Composting & Balcony Hydroponics Workshop',
    date: '2026-12-28',
    time: '10:30 AM – 12:30 PM',
    venue: 'Garden Pavilion & Pergola Walkway',
    sitePlanZone: 'Zones 11 & 23',
    category: 'Sustainability',
    host: 'IGBC Platinum Green Team',
    capacity: 35,
    attendees: 22,
    description:
      'Hands-on session for residents on vertical herb towers, winter balcony blooms, and reducing household landfill output.',
    image: '/images/overview.webp',
  },
];

export const COUNCIL_MEMBERS: CouncilMember[] = [
  {
    id: 'c-1',
    name: 'Rajeshwar Singhania',
    role: 'President · Council of Dynasty',
    committee: 'Executive Governance & RERA/Builder Liaison',
    towerUnit: 'Tower 1 · Duplex 3301',
    term: '2026 – 2028 Term',
    officeHours: 'Sat 11:00 AM – 1:00 PM (Club Boardroom)',
    intercom: 'Ext. 1001',
    email: 'president@dynastycouncil.in',
    mandate:
      'Leads overall resident governance, vendor SLAs, and ensures seamless upkeep of all 5.8-acre common estates.',
    initials: 'RS',
    isCoreExecutive: true,
  },
  {
    id: 'c-2',
    name: 'Meenakshi Oberoi',
    role: 'Vice President',
    committee: 'IGBC Platinum Sustainability & Horticulture',
    towerUnit: 'Tower 2 · 1802',
    term: '2026 – 2028 Term',
    officeHours: 'Wed 5:00 PM – 6:30 PM',
    intercom: 'Ext. 2002',
    email: 'vp@dynastycouncil.in',
    mandate:
      'Champions zero-waste compliance, rainwater harvesting audits, Lotus Pond ecology, and native boundary plantation.',
    initials: 'MO',
    isCoreExecutive: true,
  },
  {
    id: 'c-3',
    name: 'Arvind Krishnamurthy',
    role: 'General Secretary',
    committee: 'Notices, Bylaws & Resident Communications',
    towerUnit: 'Tower 3 · 2401',
    term: '2026 – 2028 Term',
    officeHours: 'Tue & Fri 6:00 PM – 7:30 PM',
    intercom: 'Ext. 3001',
    email: 'secretary@dynastycouncil.in',
    mandate:
      'Manages official circulars, AGM agendas, digital portal records, and resident onboarding welcome kits.',
    initials: 'AK',
    isCoreExecutive: true,
  },
  {
    id: 'c-4',
    name: 'CA Siddharth Bansal',
    role: 'Honorary Treasurer',
    committee: 'CAM Budget, Reserve Corpus & Audits',
    towerUnit: 'Tower 1 · 1202',
    term: '2026 – 2028 Term',
    officeHours: 'Sat 4:00 PM – 5:30 PM',
    intercom: 'Ext. 1122',
    email: 'treasury@dynastycouncil.in',
    mandate:
      'Publishes monthly CAM transparency statements, vendor procurement tenders, and sinking fund allocations.',
    initials: 'SB',
    isCoreExecutive: true,
  },
  {
    id: 'c-5',
    name: 'Col. Harpreet Gill (Retd.)',
    role: 'Security & Mobility Chair',
    committee: '7-Tier Security & Golf Cart Operations',
    towerUnit: 'Tower 2 · 0901',
    term: '2026 – 2028 Term',
    officeHours: 'Mon & Thu 10:00 AM – 11:30 AM',
    intercom: 'Ext. 2091',
    email: 'security@dynastycouncil.in',
    mandate:
      'Oversees Gate Complex access, contactless service entries, CCTV grids, EV bay safety, and internal golf cart fleet.',
    initials: 'HG',
    isCoreExecutive: false,
  },
  {
    id: 'c-6',
    name: 'Dr. Kavita Malhotra',
    role: 'Wellness & Clubhouse Chair',
    committee: 'Pools, Meditation Garden & Senior Care',
    towerUnit: 'Tower 3 · 1502',
    term: '2026 – 2028 Term',
    officeHours: 'Sun 10:00 AM – 11:30 AM',
    intercom: 'Ext. 3152',
    email: 'wellness@dynastycouncil.in',
    mandate:
      'Curates yoga/sound-bath sessions, senior citizen park programs, spa/gym standards, and Banquet Hall bookings.',
    initials: 'KM',
    isCoreExecutive: false,
  },
  {
    id: 'c-7',
    name: 'Ananya & Kabir Kapoor',
    role: 'Youth, Sports & Pet Stead Leads',
    committee: 'Sports Courts, Skate Park & Pet Garden',
    towerUnit: 'Tower 1 · 2101',
    term: '2026 – 2028 Term',
    officeHours: 'Sat 5:00 PM – 6:30 PM',
    intercom: 'Ext. 1211',
    email: 'sports.pets@dynastycouncil.in',
    mandate:
      'Coordinates Cricket Net slots, Tennis Court tournaments, Open Air Theatre movie nights, and Pet Garden etiquette.',
    initials: 'AK',
    isCoreExecutive: false,
  },
];

export const COUNCIL_MINUTES: CouncilMinute[] = [
  {
    id: 'min-1',
    meetingTitle: 'Q4 Council Review & IGBC Re-Certification Prep',
    date: '2026-11-29',
    quorum: '7 / 7 Council Members + 14 Tower Invitees',
    resolutions: [
      'Approved solar micro-inverter preventive maintenance ahead of the Dec 12 IGBC Platinum audit.',
      'Designated 2 additional golf cart charging points near Tower 3 foyer.',
      'Sanctioned ₹1.2L from the Community Fund for Estate Staff Winter Jackets & Education Stipends.',
    ],
  },
  {
    id: 'min-2',
    meetingTitle: 'Clubhouse Winter Timings & Open Air Theatre Calendar',
    date: '2026-11-08',
    quorum: '6 / 7 Council Members',
    resolutions: [
      'Extended heated Main Pool hours from 6:30 AM to 9:00 PM with certified lifeguards on rotation.',
      'Approved bi-weekly family movie nights at Open Air Theatre (Zone 14) through February 2027.',
      'Established Pet Stead vaccination registry for safe off-leash play in Zone 28.',
    ],
  },
];

export const INITIAL_RESIDENTS: ResidentEntry[] = [
  {
    id: 'res-1',
    familyName: 'Singhania Family',
    primaryResident: 'Rajeshwar & Nandini Singhania',
    tower: 'Tower 1',
    floor: 33,
    unitNumber: 'T1-3301',
    unitType: 'Sky Duplex',
    intercom: '1001',
    occupation: 'Industrialist & Art Patron',
    clubs: ['Council Executive', 'Golf & Tennis', 'Art Deco Heritage'],
    badges: ['Council President', 'Sky Duplex'],
    since: '2025',
    emergencyBloodGroup: 'O+',
  },
  {
    id: 'res-2',
    familyName: 'Oberoi Household',
    primaryResident: 'Meenakshi & Vivek Oberoi',
    tower: 'Tower 2',
    floor: 18,
    unitNumber: 'T2-1802',
    unitType: '4 BHK Residence',
    intercom: '2002',
    occupation: 'Environmental Architect & FinTech Lead',
    clubs: ['IGBC Green Team', 'Hydroponics Collective', 'Jogging Club'],
    badges: ['Council VP', 'EV Owner'],
    since: '2025',
    emergencyBloodGroup: 'A+',
  },
  {
    id: 'res-3',
    familyName: 'Krishnamurthy Family',
    primaryResident: 'Arvind & Priya Krishnamurthy',
    tower: 'Tower 3',
    floor: 24,
    unitNumber: 'T3-2401',
    unitType: '4 BHK Residence',
    intercom: '3001',
    occupation: 'Corporate Counsel & Classical Vocalist',
    clubs: ['Cultural Society', 'Senior Care Circle'],
    badges: ['General Secretary'],
    since: '2025',
    emergencyBloodGroup: 'B+',
  },
  {
    id: 'res-4',
    familyName: 'Bansal Residence',
    primaryResident: 'Siddharth & Ritu Bansal',
    tower: 'Tower 1',
    floor: 12,
    unitNumber: 'T1-1202',
    unitType: '4 BHK Residence',
    intercom: '1122',
    occupation: 'Chartered Accountant & Interior Stylist',
    clubs: ['Finance Audit', 'Badminton & Tennis'],
    badges: ['Treasurer', 'EV Owner'],
    since: '2025',
    emergencyBloodGroup: 'AB+',
  },
  {
    id: 'res-5',
    familyName: 'Gill Household',
    primaryResident: 'Col. Harpreet & Gurpreet Gill',
    tower: 'Tower 2',
    floor: 9,
    unitNumber: 'T2-0901',
    unitType: '4 BHK Residence',
    intercom: '2091',
    occupation: 'Retd. Army Officer & Educator',
    clubs: ['Senior Citizens Circle', 'Morning Walkers', 'Security Desk'],
    badges: ['Security Chair', 'Pet Stead Member'],
    since: '2025',
    emergencyBloodGroup: 'O-',
  },
  {
    id: 'res-6',
    familyName: 'Malhotra Wellness Home',
    primaryResident: 'Dr. Kavita & Sameer Malhotra',
    tower: 'Tower 3',
    floor: 15,
    unitNumber: 'T3-1502',
    unitType: '4 BHK Residence',
    intercom: '3152',
    occupation: 'Cardiologist & Aviation Consultant',
    clubs: ['Meditation Garden', 'Sunrise Yoga', 'Health First Responders'],
    badges: ['Wellness Chair', 'First Responder'],
    since: '2025',
    emergencyBloodGroup: 'A-',
  },
  {
    id: 'res-7',
    familyName: 'Kapoor Family',
    primaryResident: 'Kabir & Ananya Kapoor',
    tower: 'Tower 1',
    floor: 21,
    unitNumber: 'T1-2101',
    unitType: '4 BHK Residence',
    intercom: '1211',
    occupation: 'Tech Founder & Product Designer',
    clubs: ['Cricket Nets XI', 'Pet Stead', 'Skate & Cycling'],
    badges: ['Pet Stead Member', 'Sports Lead'],
    since: '2026',
    emergencyBloodGroup: 'B+',
  },
  {
    id: 'res-8',
    familyName: 'Chatterjee Residence',
    primaryResident: 'Debashish & Sohini Chatterjee',
    tower: 'Tower 2',
    floor: 28,
    unitNumber: 'T2-2801',
    unitType: '4 BHK Residence',
    intercom: '2281',
    occupation: 'Biotech Director & Author',
    clubs: ['Book & Cinema Club', 'Hydroponics Collective'],
    badges: ['Open Air Theatre Host'],
    since: '2026',
    emergencyBloodGroup: 'O+',
  },
  {
    id: 'res-9',
    familyName: 'Khanna Sky Duplex',
    primaryResident: 'Rohan & Tara Khanna',
    tower: 'Tower 3',
    floor: 34,
    unitNumber: 'T3-3402',
    unitType: 'Sky Duplex',
    intercom: '3342',
    occupation: 'Venture Partner & Philanthropist',
    clubs: ['Staff Welfare Cause', 'Tennis Doubles', 'Wine & Jazz'],
    badges: ['Sky Duplex', 'Cause Patron'],
    since: '2026',
    emergencyBloodGroup: 'A+',
  },
];

export const INITIAL_CAUSES: CommunityCause[] = [
  {
    id: 'cause-1',
    title: 'IGBC Platinum Zero-Waste & Composting Drive',
    category: 'IGBC Sustainability',
    lead: 'Meenakshi Oberoi · Tower 2',
    venue: 'Service Lobbies & Organic Composter Unit',
    nextDriveDate: '2026-12-14',
    targetLabel: '198 Apartments + 6 Duplexes',
    currentProgress: 168,
    targetGoal: 204,
    unitLabel: 'households pledged',
    supporters: 168,
    summary:
      'Upholding Delhi NCR’s first IGBC Platinum Green Home certification with 100% source segregation, organic garden compost, and zero single-use plastics in the Clubhouse.',
    impactHighlights: [
      '4.2 tons of organic kitchen waste converted into estate garden manure quarterly',
      'E-waste collection kiosk active at Commercial Plaza (Zone C)',
      '100% treated greywater reused across Central Lawn & Boundary Plantation',
    ],
    image: '/images/project-information.webp',
  },
  {
    id: 'cause-2',
    title: 'Hindon Green Belt & Native Boundary Plantation',
    category: 'IGBC Sustainability',
    lead: 'Horticulture Circle · Towers 1–3',
    venue: 'Boundary Plantation (Zone 39) & Mound (Zone 8)',
    nextDriveDate: '2026-12-21',
    targetLabel: '500 Native Saplings',
    currentProgress: 385,
    targetGoal: 500,
    unitLabel: 'saplings planted',
    supporters: 94,
    summary:
      'Expanding bird-friendly native flora (Amaltas, Neem, Ashoka, and Bougainvillea) along our 5.8-acre perimeter facing the Hindon River corridor.',
    impactHighlights: [
      'Natural dust & acoustic buffer along Noida Expressway approach',
      'Solar-drip irrigation lines connected to rainwater harvesting reservoirs',
    ],
    image: '/images/overview.webp',
  },
  {
    id: 'cause-3',
    title: 'Dynasty Hydroponic & Kitchen Garden Collective',
    category: 'IGBC Sustainability',
    lead: 'Debashish Chatterjee · Tower 2',
    venue: 'Garden Pavilion & Hydroponic Pods',
    nextDriveDate: '2026-12-13',
    targetLabel: '120 Weekly Harvest Baskets',
    currentProgress: 92,
    targetGoal: 120,
    unitLabel: 'baskets / month',
    supporters: 79,
    summary:
      'Resident-funded hydroponic racks supplying pesticide-free leafy greens and culinary herbs, with surplus shared with seniors and staff families.',
    impactHighlights: [
      'Uses 90% less water than traditional soil beds',
      'Hands-on weekend gardening mornings for Children’s Park kids',
    ],
    image: '/images/gulshan-dynasty-gallery-3.webp',
  },
  {
    id: 'cause-4',
    title: 'Estate Staff Welfare & Children’s Education Fund',
    category: 'Community Welfare',
    lead: 'Rohan & Tara Khanna · Tower 3',
    venue: 'Banquet Hall & Welfare Desk',
    nextDriveDate: '2026-12-24',
    targetLabel: '₹4,50,000 Annual Corpus',
    currentProgress: 365000,
    targetGoal: 450000,
    unitLabel: 'INR raised',
    supporters: 131,
    summary:
      'Supporting our security guards, horticulture staff, golf-cart drivers, and housekeeping teams with winter gear, health camps, and school scholarships for their children.',
    impactHighlights: [
      '42 children receiving annual textbook & tuition stipends',
      'Bi-annual preventive health & eye checkups organized by resident doctors',
    ],
    image: '/images/Handover-Moments-3.webp',
  },
  {
    id: 'cause-5',
    title: 'Paws of Dynasty — Pet Stead & Ethical Care',
    category: 'Pet & Nature Care',
    lead: 'Kabir & Ananya Kapoor · Tower 1',
    venue: 'Pet Garden (Zone 28)',
    nextDriveDate: '2026-12-22',
    targetLabel: '60 Vaccinated Pets & Care Kits',
    currentProgress: 48,
    targetGoal: 60,
    unitLabel: 'pets registered',
    supporters: 64,
    summary:
      'Keeping our dedicated Pet Stead clean, joyful, and safe while supporting nearby Sector 144 community animal vaccination & winter shelter drives.',
    impactHighlights: [
      'Bi-monthly mobile vet clinic & anti-rabies camp',
      'Eco-friendly biodegradable waste dispensers across Pergola Walkway',
    ],
    image: '/images/gulshan-dynasty-gallery-5.webp',
  },
  {
    id: 'cause-6',
    title: 'Senior Serenity & Digital Wellness Circle',
    category: 'Senior Wellness',
    lead: 'Col. Harpreet Gill & Dr. Kavita Malhotra',
    venue: "Senior Citizens' Park (Zone 10) & Reflexology Path (Zone 12)",
    nextDriveDate: '2026-12-16',
    targetLabel: '40 Senior Members Active',
    currentProgress: 31,
    targetGoal: 40,
    unitLabel: 'seniors participating',
    supporters: 57,
    summary:
      'Weekly morning tea circles, reflexology walks, blood-pressure checkups, and youth-led smartphone/UPI safety clinics for our elder residents.',
    impactHighlights: [
      'Every Wednesday morning chai & newspaper club at Garden Pavilion',
      'Priority Golf Cart pick-up service for senior residents',
    ],
    image: '/images/Handover-Moments-6.webp',
  },
];
