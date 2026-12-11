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
  bannerImage?: string;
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

export interface OfficeBearerCandidate {
  id: string;
  ballotNo: string;
  post: 'President' | 'Secretary' | 'Joint Secretary';
  name: string;
  aptNo: string;
  tower: 'A' | 'B' | 'C';
  initials: string;
  photo: string;
}

export interface ManagingCommitteeCandidate {
  id: string;
  sNo: number;
  ballotNo: string;
  name: string;
  aptNo?: string;
  tower?: 'A' | 'B' | 'C';
  initials: string;
  photo?: string;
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
  name: string;
  tower: 'Tower A' | 'Tower B' | 'Tower C';
  floor: number;
  unitNumber: string;
  gdwaRoles: string[];
  photo?: string;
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

export const GDWA_METADATA = {
  associationName: 'Gulshan Dynasty Welfare Association',
  associationHindi: 'गुलशन डायनेस्टी वेलफेयर एसोसिएशन',
  registrationNo: 'GBN/07120/2025-2026 dated 23.12.2025',
  registeredOffice:
    'A-2402, Gulshan Dynasty, Sector 144, Noida, Distt. Gautam Budh Nagar UP 201304',
  email: 'admin@dynastyresidents.in',
  presidentOfficeAddress: 'GDWA, Gulshan Dynasty, Noida - 201306',
  electionDate: '3rd May 2026',
  upiId: 'MSGULSHANDYNASTYWELFAREASSOCIATION.eazypay@icici',
  upiPayeeName: 'M/S. GULSHAN DYNASTY WELFARE ASSOCIATION',
  membershipFees: {
    life: 10000,
    yearly: 1000,
  },
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getFloorFromApt(apt: string): number {
  const num = apt.replace(/^[A-C]-/, '');
  if (num.length <= 3) return Number(num[0]) || 1;
  return Number(num.slice(0, 2)) || 1;
}

export const OFFICE_BEARER_CANDIDATES: OfficeBearerCandidate[] = [
  {
    id: 'ob-p2',
    ballotNo: 'P-2',
    post: 'President',
    name: 'Naveen Aggarwal',
    aptNo: 'C-2302',
    tower: 'C',
    initials: getInitials('Naveen Aggarwal'),
    photo: '/images/members/ob-p2.jpg',
  },
  {
    id: 'ob-s1',
    ballotNo: 'S-1',
    post: 'Secretary',
    name: 'Jitendr Goel',
    aptNo: 'C-401',
    tower: 'C',
    initials: getInitials('Jitendr Goel'),
    photo: '/images/members/ob-s1.jpg',
  },
  {
    id: 'ob-js2',
    ballotNo: 'JS-2',
    post: 'Joint Secretary',
    name: 'Mohit Chhajer',
    aptNo: 'C-1402',
    tower: 'C',
    initials: getInitials('Mohit Chhajer'),
    photo: '/images/members/ob-js2.jpg',
  },
];

const RAW_MC: [number, string, string, string][] = [
  [1, 'MC-1', 'Amit Bhandari', 'B-501'],
  [2, 'MC-2', 'Ajay Aggarwal', 'C-3102'],
  [3, 'MC-3', 'Naman Gupta', 'B-1702'],
  [4, 'MC-4', 'Mohit Chhajer', 'C-1402'],
  [5, 'MC-5', 'Sumit Tayal', 'C-202'],
  [6, 'MC-6', 'Rajiv Chopra', 'C-1601'],
  [7, 'MC-7', 'Mukesh Singhlaa', 'B-801'],
  [8, 'MC-8', 'Ravindra Jain', 'A-1101'],
  [9, 'MC-9', 'Bhanu Binani', 'A-3001'],
  [10, 'MC-10', 'Ashish Saini', 'B-802'],
  [11, 'MC-11', 'Moht Kalra', 'B-2802'],
  [12, 'MC-12', 'Vibhor Gupta', 'B-702'],
  [13, 'MC-13', 'Deepak Sapra', 'C-301'],
  [14, 'MC-14', 'Anu Nagpal', 'B-1402'],
  [15, 'MC-15', 'Rajneesh Mathur', 'C-2001'],
  [16, 'MC-16', 'Ayush Goel', 'A-701'],
  [17, 'MC-17', 'Manoj Bansal', 'A-2402'],
  [18, 'MC-18', 'Rajesh K Mishra', 'A-801'],
  [19, 'MC-19', 'Rajesh Gupta', 'B-2901'],
  [20, 'MC-20', 'Meenal Kumar', 'A-2502'],
  [21, 'MC-21', 'Tripti Gupta', 'B-902'],
  [22, 'MC-22', 'Manvi Dhingra', 'B-1801'],
  [23, 'MC-23', 'Rachna Sharma', 'B-501'],
  [24, 'MC-24', 'Megha Mathur', 'A-3102'],
  [25, 'MC-25', 'Arunim Jain', 'A-1501'],
];

const HIGHRES_PHOTO_BY_MC: Record<number, string> = {
  2: '/images/members/ob-p1.jpg',
  3: '/images/members/ob-js1.jpg',
  4: '/images/members/ob-js2.jpg',
  21: '/images/members/ob-s2.jpg',
};

const EXCLUDED_COUNCIL_MC = new Set([1, 2, 3, 4, 16, 21, 22, 23, 24, 25]);

export const MANAGING_COMMITTEE_CANDIDATES: ManagingCommitteeCandidate[] = [
  ...RAW_MC.filter(([sNo]) => !EXCLUDED_COUNCIL_MC.has(sNo)).map(([sNo, ballotNo, name, aptNo]) => ({
    id: `mc-${sNo}`,
    sNo,
    ballotNo,
    name,
    aptNo,
    tower: aptNo[0] as 'A' | 'B' | 'C',
    initials: getInitials(name),
    photo: HIGHRES_PHOTO_BY_MC[sNo] ?? `/images/members/mc-${sNo}.jpg`,
  })),
  {
    id: 'mc-26',
    sNo: 26,
    ballotNo: 'MC-26',
    name: 'Nitin Gupta',
    initials: getInitials('Nitin Gupta'),
  },
  {
    id: 'mc-27',
    sNo: 27,
    ballotNo: 'MC-27',
    name: 'Manoj Sharma',
    initials: getInitials('Manoj Sharma'),
  },
];

// Verified residents compiled from GDWA Office Bearer & Managing Committee Election Ballot Papers (3rd May 2026)
export const INITIAL_RESIDENTS: ResidentEntry[] = [
  ...RAW_MC.map(([sNo, ballotNo, name, aptNo]) => {
    const roles = [`Managing Committee (${ballotNo})`];
    if (aptNo === 'C-3102') roles.unshift('President Nominee (P-1)');
    if (aptNo === 'B-902') roles.unshift('Secretary Nominee (S-2)');
    if (aptNo === 'B-1702') roles.unshift('Joint Secretary Nominee (JS-1)');
    if (aptNo === 'C-1402') roles.unshift('Joint Secretary Nominee (JS-2)');
    if (aptNo === 'A-2402') roles.push('GDWA Registered Office');
    return {
      id: `res-mc-${sNo}`,
      name,
      tower: `Tower ${aptNo[0]}` as 'Tower A' | 'Tower B' | 'Tower C',
      floor: getFloorFromApt(aptNo),
      unitNumber: aptNo,
      gdwaRoles: roles,
      photo: HIGHRES_PHOTO_BY_MC[sNo] ?? `/images/members/mc-${sNo}.jpg`,
    };
  }),
  {
    id: 'res-ob-p2',
    name: 'Naveen Aggarwal',
    tower: 'Tower C',
    floor: 23,
    unitNumber: 'C-2302',
    gdwaRoles: ['President Nominee (P-2)'],
    photo: '/images/members/ob-p2.jpg',
  },
  {
    id: 'res-ob-s1',
    name: 'Jitendr Goel',
    tower: 'Tower C',
    floor: 4,
    unitNumber: 'C-401',
    gdwaRoles: ['Secretary Nominee (S-1)'],
    photo: '/images/members/ob-s1.jpg',
  },
];

export const COUNCIL_MINUTES: CouncilMinute[] = [
  {
    id: 'min-1',
    meetingTitle: 'GDWA Society Registration & Election Notification',
    date: '2026-05-03',
    quorum: 'Office Bearers (6) & Managing Committee Candidates (25)',
    resolutions: [
      'Recorded society registration No. GBN/07120/2025-2026 dated 23.12.2025 with registered office at A-2402, Gulshan Dynasty.',
      'Conducted Managing Committee (MC-1 to MC-25) & Office Bearer elections (President, Secretary, Joint Secretary) across Towers A, B, and C.',
    ],
  },
  {
    id: 'min-2',
    meetingTitle: 'IGBC Platinum Estate Operations & Winter Calendar',
    date: '2026-11-29',
    quorum: 'GDWA Managing Committee · Towers A, B & C',
    resolutions: [
      'Scheduled annual IGBC Platinum solar, rainwater harvesting, and greywater compliance checks.',
      'Approved heated Main Swimming Pool & Open Air Theatre winter community screenings.',
    ],
  },
];

export const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: 'not-badminton-2026',
    title: 'The Dynasty Badminton Champions League! — 12th & 13th December, 2026',
    category: 'Community',
    priority: 'Urgent',
    date: '2026-12-11',
    issuedBy: 'Gulshan Dynasty Sports & Cultural Committee',
    referenceNo: 'GDWA/SPT/2026-121',
    pinned: true,
    acknowledgedCount: 158,
    bannerImage: '/images/events/badminton-champions-league.jpg',
    summary:
      'Two-day inter-tower badminton championship across Towers A, B, and C on 12th & 13th December, 2026. Residents & families invited to participate and cheer.',
    details:
      'Matches take place on 12th & 13th December, 2026 across Singles, Doubles, and Junior categories. All participants are requested to report 20 minutes prior to their fixtures in non-marking court shoes.',
  },
  {
    id: 'not-1',
    title: 'GDWA Registration & Managing Committee Governance Update',
    category: 'Circular',
    priority: 'Important',
    date: '2026-12-10',
    issuedBy: 'Gulshan Dynasty Welfare Association (Reg. GBN/07120/2025-2026)',
    referenceNo: 'GDWA/2026-114',
    pinned: true,
    acknowledgedCount: 142,
    summary:
      'Official resident portal roster updated with GDWA election records (3rd May 2026) across Towers A, B, and C.',
    details:
      'Registered office at A-2402, Gulshan Dynasty, Sector 144, Noida, Distt. Gautam Budh Nagar UP 201304. All 25 Managing Committee nominees and Office Bearer nominations are archived in the Council section.',
  },
  {
    id: 'not-2',
    title: 'Annual IGBC Platinum Sustainability & Solar Micro-Grid Audit',
    category: 'Sustainability',
    priority: 'Important',
    date: '2026-12-12',
    issuedBy: 'GDWA Sustainability & Facility Desk',
    referenceNo: 'GDWA/IGBC/2026-089',
    pinned: true,
    acknowledgedCount: 164,
    summary:
      'External IGBC Platinum verification inspection across Towers A, B, C, rainwater harvesting pits, and STP recycling lines.',
    details:
      'Inspectors will verify rooftop solar output, greywater treatment metrics, and organic waste composter logs between 10:00 AM and 4:00 PM. Residents are requested to maintain 3-bin segregation at service lobbies.',
  },
  {
    id: 'not-3',
    title: '7-Tier Security: Digital Guest QR Pass & Contactless Service Entry',
    category: 'Security',
    priority: 'Urgent',
    date: '2026-12-11',
    issuedBy: 'Estate Security & Facility Office',
    referenceNo: 'GDWA/SEC/2026-076',
    pinned: true,
    acknowledgedCount: 176,
    summary:
      'All delivery partners and service staff must route through the dedicated service entry via Gate Complex QR verification.',
    details:
      'Main Arrival Court (Zone 2) remains exclusive to residents and pre-approved guests. Please generate visitor QR codes before 9:00 PM for late-evening arrivals.',
  },
  {
    id: 'not-4',
    title: 'Winter Heated Pool & Kids’ Pool Timings + Maintenance Window',
    category: 'Maintenance',
    priority: 'General',
    date: '2026-12-15',
    issuedBy: 'Clubhouse Operations',
    referenceNo: 'GDWA/CLB/2026-052',
    acknowledgedCount: 98,
    summary:
      'Pool Deck (Zone 32) filtration backwash scheduled every Tuesday 11:00 AM–2:00 PM; morning lap hours open at 6:30 AM.',
    details:
      'Main Swimming Pool (Zone 33) and Kids’ Pool (Zone 35) thermal balancing is active for December mornings.',
  },
  {
    id: 'not-5',
    title: 'Golf Cart Shuttle Schedule & EV Charging Bay Etiquette',
    category: 'Community',
    priority: 'General',
    date: '2026-12-18',
    issuedBy: 'GDWA Mobility Desk',
    referenceNo: 'GDWA/MOB/2026-034',
    acknowledgedCount: 89,
    summary:
      'Electric golf carts operate every 12 minutes along Route Zone 7 connecting Gate Complex, Commercial Plaza, and Towers A, B & C.',
    details:
      'Residents using basement EV bays are requested to release charging points within 30 minutes of full charge.',
  },
];

export interface BadmintonTeam {
  id: string;
  code: string;
  name: string;
  group: 'Group A' | 'Group B';
  pairs: string[];
}

export interface BadmintonMatch {
  matchNo: number;
  group: 'Group A' | 'Group B';
  teamOne: string;
  teamTwo: string;
}

export const BADMINTON_LEAGUE = {
  title: 'The Dynasty Badminton Champions League!',
  dates: '12th & 13th December, 2026',
  bannerImage: '/images/events/badminton-champions-league.jpg',
  scheduleImage: '/images/events/badminton-schedule.jpg',
  teams: [
    {
      id: 'team-a',
      code: 'Team A',
      name: 'Baazigar',
      group: 'Group A',
      pairs: [
        'Varun Goyal & Mayur Mundada',
        'Saksham Singla & Sandeep Thapliyal',
        'Deepak Sapra & Rupal Gupta',
        'Pankaj Mishra & Vaibhav Batra',
        'Vikas Dhawan & Ravinder Jain / Archit Gupta',
      ],
    },
    {
      id: 'team-b',
      code: 'Team B',
      name: 'Dynasty Dominators',
      group: 'Group A',
      pairs: [
        'Shivansh Binani & Digvijay',
        'Yogesh Chugh & Himanshu Yadav',
        'Bibek Singh Dhody & Mohit Abhayraj Chhajer',
        'Gaurav Malik & Vibhor Gupta',
        'Mukesh Singla & Manoj Bansal / Friyan Bajan',
      ],
    },
    {
      id: 'team-c',
      code: 'Team C',
      name: 'Dynasty Dons',
      group: 'Group A',
      pairs: [
        'Pratyush Aggarwal & Bhanu Binani',
        'Shivl Alissaria & Ayaan Agarwal',
        'Anurag Jain & Himanshu Goyal',
        'Raman Vij & Rohit Kohli',
        'Dhruav Sharma & Arpit Jaipuria',
      ],
    },
    {
      id: 'team-d',
      code: 'Team D',
      name: 'Dynasty Dabangs',
      group: 'Group B',
      pairs: [
        'Nitin Gupta & Deepak Mehta',
        'Gurveer Singh & Ashish Vaish',
        'Parv Gupta & Sonam Tayal',
        'Kartik Singhal & Ashish Sainii',
        'Shivani Tayal & Ritu Alissaria',
      ],
    },
    {
      id: 'team-e',
      code: 'Team E',
      name: 'Dynasty Hawks',
      group: 'Group B',
      pairs: [
        'Ashish Gujral & Hari Shankar Yadav',
        'Bharat Jindal & Neer Gupta',
        'Kritik Kohli & Jagdish Nagpal',
        'Rajeev Chopra & Gaurav Sharma',
        'Ankit Tayal & Khushali',
      ],
    },
    {
      id: 'team-f',
      code: 'Team F',
      name: 'GOD (Gangs of Dynasty)',
      group: 'Group B',
      pairs: [
        'Rachit Gupta & Chirag Mittal',
        'Ikjot Singh Dhody & Sumit Tayal',
        'Mohit Kalra & Suhani Alissaria',
        'Swati Aggarwal & Vidhi Gupta',
        'Charandeep Singh & Preeti Goyal',
      ],
    },
  ] as BadmintonTeam[],
  matches: [
    { matchNo: 1, group: 'Group A', teamOne: 'Dynasty Dons', teamTwo: 'Baazigar' },
    { matchNo: 2, group: 'Group B', teamOne: 'Dynasty Hawks', teamTwo: 'GOD (Gangs of Dynasty)' },
    { matchNo: 3, group: 'Group A', teamOne: 'Dynasty Dominators', teamTwo: 'Dynasty Dons' },
    { matchNo: 4, group: 'Group B', teamOne: 'GOD (Gangs of Dynasty)', teamTwo: 'Dynasty Dabangs' },
    { matchNo: 5, group: 'Group A', teamOne: 'Baazigar', teamTwo: 'Dynasty Dominators' },
    { matchNo: 6, group: 'Group B', teamOne: 'Dynasty Dabangs', teamTwo: 'Dynasty Hawks' },
  ] as BadmintonMatch[],
};

export const INITIAL_EVENTS: ResidentEvent[] = [
  {
    id: 'evt-badminton-2026',
    title: 'The Dynasty Badminton Champions League!',
    date: '12th & 13th Dec 2026',
    time: '08:00 AM – 08:00 PM',
    venue: 'Dynasty Badminton Courts',
    sitePlanZone: 'Clubhouse & Sports Zone',
    category: 'Sports',
    host: 'GDWA Sports Committee',
    capacity: 160,
    attendees: 118,
    description:
      'The flagship two-day inter-tower Badminton Champions League for Towers A, B, and C residents across Singles, Doubles, and Junior brackets.',
    image: '/images/events/badminton-champions-league.jpg',
  },
  {
    id: 'evt-1',
    title: 'Sunrise Pranayama & Sound Bath at Meditation Garden',
    date: '2026-12-13',
    time: '07:00 AM – 08:15 AM',
    venue: 'Meditation Garden',
    sitePlanZone: 'Zone 26 · Flanking Water Features',
    category: 'Wellness',
    host: 'GDWA Wellness Circle',
    capacity: 45,
    attendees: 34,
    description:
      'Guided breathwork and mindfulness session amidst the aromatic herbs and tranquil water channels of the Meditation Garden.',
    image: '/images/gulshan-dynasty-gallery-1.webp',
  },
  {
    id: 'evt-2',
    title: 'Dynasty Winter Cricket Nets & Tennis Mixer (Towers A · B · C)',
    date: '2026-12-19',
    time: '04:00 PM – 07:00 PM',
    venue: 'Cricket Net Practice & Tennis Courts',
    sitePlanZone: 'Zones 18 & 19 · Tensile Canopy Tiers',
    category: 'Sports',
    host: 'GDWA Sports Committee',
    capacity: 60,
    attendees: 47,
    description:
      'Friendly inter-tower matches across Towers A, B, and C at the Cricket Net Practice pitch and Tennis Courts (2 Nos.).',
    image: '/images/gulshan-dynasty-gallery-2.webp',
  },
  {
    id: 'evt-3',
    title: 'Starlight Cinema Night: Family Screening',
    date: '2026-12-20',
    time: '06:30 PM – 09:30 PM',
    venue: 'Open Air Theatre & Central Lawn',
    sitePlanZone: 'Zones 13 & 14',
    category: 'Culture',
    host: 'GDWA Cultural Committee',
    capacity: 140,
    attendees: 108,
    description:
      'Outdoor evening screening at the Open Air Theatre under the Sector 144 sky.',
    image: '/images/gulshan-dynasty-gallery-4.webp',
  },
  {
    id: 'evt-4',
    title: 'Paws & Play Winter Social at Pet Garden',
    date: '2026-12-22',
    time: '09:30 AM – 11:30 AM',
    venue: 'Pet Garden (Pet Stead)',
    sitePlanZone: 'Zone 28',
    category: 'Family & Pets',
    host: 'Paws of Dynasty Collective',
    capacity: 40,
    attendees: 29,
    description:
      'Community pet meetup, wellness checkup, and agility play in our dedicated Pet Garden.',
    image: '/images/gulshan-dynasty-gallery-5.webp',
  },
  {
    id: 'evt-5',
    title: 'Year-End Dynasty Gala & Acoustic Evening',
    date: '2026-12-27',
    time: '07:30 PM – 11:00 PM',
    venue: 'Banquet Hall & Banquet Lawn',
    sitePlanZone: 'Zone 38 · Lotus Pond Promenade',
    category: 'Culture',
    host: 'Gulshan Dynasty Welfare Association',
    capacity: 220,
    attendees: 164,
    description:
      'Annual year-end gathering for all 198 apartments and 6 duplexes at the Banquet Hall & Lawn.',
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
      'Hands-on session on vertical herb gardens and reducing household landfill waste.',
    image: '/images/overview.webp',
  },
];

export const INITIAL_CAUSES: CommunityCause[] = [
  {
    id: 'cause-1',
    title: 'IGBC Platinum Zero-Waste & Composting Drive',
    category: 'IGBC Sustainability',
    lead: 'GDWA Sustainability Desk · Towers A, B & C',
    venue: 'Service Lobbies & Organic Composter Unit',
    nextDriveDate: '2026-12-14',
    targetLabel: '198 Apartments + 6 Duplexes',
    currentProgress: 168,
    targetGoal: 204,
    unitLabel: 'households pledged',
    supporters: 168,
    summary:
      'Upholding Delhi NCR’s first IGBC Platinum Green Home certification with 100% source segregation, organic garden compost, and zero single-use plastics.',
    impactHighlights: [
      '4.2 tons of kitchen waste converted into estate manure quarterly',
      'E-waste collection kiosk active at Commercial Plaza (Zone C)',
    ],
    image: '/images/project-information.webp',
  },
  {
    id: 'cause-2',
    title: 'Hindon Green Belt & Native Boundary Plantation',
    category: 'IGBC Sustainability',
    lead: 'GDWA Horticulture Circle',
    venue: 'Boundary Plantation (Zone 39) & Mound (Zone 8)',
    nextDriveDate: '2026-12-21',
    targetLabel: '500 Native Saplings',
    currentProgress: 385,
    targetGoal: 500,
    unitLabel: 'saplings planted',
    supporters: 94,
    summary:
      'Expanding bird-friendly native flora along our 5.8-acre perimeter facing the Hindon River corridor.',
    impactHighlights: [
      'Natural dust & acoustic buffer along Noida Expressway approach',
      'Drip irrigation lines connected to rainwater harvesting reservoirs',
    ],
    image: '/images/overview.webp',
  },
  {
    id: 'cause-3',
    title: 'Dynasty Hydroponic & Kitchen Garden Collective',
    category: 'IGBC Sustainability',
    lead: 'Residents Green Collective',
    venue: 'Garden Pavilion & Hydroponic Pods',
    nextDriveDate: '2026-12-13',
    targetLabel: '120 Weekly Harvest Baskets',
    currentProgress: 92,
    targetGoal: 120,
    unitLabel: 'baskets / month',
    supporters: 79,
    summary:
      'Resident-supported hydroponic racks supplying pesticide-free leafy greens and culinary herbs.',
    impactHighlights: [
      'Uses 90% less water than traditional soil beds',
      'Weekend gardening sessions for Children’s Park kids',
    ],
    image: '/images/gulshan-dynasty-gallery-3.webp',
  },
  {
    id: 'cause-4',
    title: 'Estate Staff Welfare & Children’s Education Fund',
    category: 'Community Welfare',
    lead: 'GDWA Welfare Committee',
    venue: 'Banquet Hall & Welfare Desk',
    nextDriveDate: '2026-12-24',
    targetLabel: '₹4,50,000 Annual Corpus',
    currentProgress: 365000,
    targetGoal: 450000,
    unitLabel: 'INR raised',
    supporters: 131,
    summary:
      'Supporting estate security, horticulture, golf-cart, and housekeeping teams with winter gear and school stipends.',
    impactHighlights: [
      'Annual textbook & tuition stipends for staff children',
      'Bi-annual preventive health checkups',
    ],
    image: '/images/Handover-Moments-3.webp',
  },
  {
    id: 'cause-5',
    title: 'Paws of Dynasty — Pet Stead & Ethical Care',
    category: 'Pet & Nature Care',
    lead: 'Pet Garden Community',
    venue: 'Pet Garden (Zone 28)',
    nextDriveDate: '2026-12-22',
    targetLabel: '60 Vaccinated Pets & Care Kits',
    currentProgress: 48,
    targetGoal: 60,
    unitLabel: 'pets registered',
    supporters: 64,
    summary:
      'Keeping our dedicated Pet Garden safe and supporting nearby Sector 144 animal vaccination drives.',
    impactHighlights: [
      'Bi-monthly mobile vet clinic & anti-rabies camp',
      'Biodegradable waste dispensers across Pergola Walkway',
    ],
    image: '/images/gulshan-dynasty-gallery-5.webp',
  },
  {
    id: 'cause-6',
    title: 'Senior Serenity & Digital Wellness Circle',
    category: 'Senior Wellness',
    lead: 'Senior Citizens’ Park Circle',
    venue: "Senior Citizens' Park (Zone 10) & Reflexology Path (Zone 12)",
    nextDriveDate: '2026-12-16',
    targetLabel: '40 Senior Members Active',
    currentProgress: 31,
    targetGoal: 40,
    unitLabel: 'seniors participating',
    supporters: 57,
    summary:
      'Morning tea circles, reflexology walks, and digital safety clinics for our elder residents.',
    impactHighlights: [
      'Weekly chai & newspaper club at Garden Pavilion',
      'Priority Golf Cart pick-up service',
    ],
    image: '/images/Handover-Moments-6.webp',
  },
];
