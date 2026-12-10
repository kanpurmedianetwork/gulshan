import type { EstateIconKey } from '../components/EstateIcon';

export interface AmenityItem {
  id: string;
  name: string;
  iconKey: EstateIconKey;
  category: 'Wellness & Nature' | 'Sports & Active' | 'Community & Leisure' | 'Infrastructure';
  timings: string;
  locationZone: string;
  bookable: boolean;
  description: string;
}

export interface SitePlanPoint {
  code: string;
  name: string;
  zone:
    | 'Arrival & Mobility'
    | 'Wellness & Gardens'
    | 'Sports & Recreation'
    | 'Aquatics & Clubhouse'
    | 'Kids & Pets'
    | 'Commercial';
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  collection: 'Feature Wall' | 'Handover Moments' | 'Architecture & Views';
  caption: string;
}

export const ESTATE_IDENTITY = {
  name: 'Gulshan Dynasty',
  portalTitle: 'Dynasty Residents Portal',
  developer: 'Gulshan Group',
  developerEst: 'Established 1989',
  developerSummary:
    "Established in 1989, Gulshan Group has blossomed into a prominent player in India's real estate landscape, redefining standards with accolades for design and quality. We imbue each venture with a touch of our essence, exemplifying the splendor of our passion.",
  taglines: [
    { overline: 'A dream. A destination. A dynasty.', headline: 'Worth your name' },
    { overline: 'For every', headline: 'Mood and every occasion' },
    { overline: 'Aesthetically designed elegance', headline: 'Befitting a kingdom' },
  ],
  statusBadge: 'Project Completion Certificate Received',
  certification: 'First IGBC Platinum-Rated Green Home Project of Delhi NCR',
  overviewHeading: 'Horizon Embracing Opulence',
  overviewCopy: [
    'Spread over five acres of lush green surroundings within its circumference overlooking acres of uninterrupted greens, providing panoramic views of natural extravagance along with abundance of unparalleled luxury that decorates the impeccable persona of Gulshan Dynasty, Noida with grace.',
    'Ensconced in the soul of nature and sustainability, this uber luxury project is the First IGBC Platinum-Rated Green Home project of Delhi NCR. This jewel in our crown that exudes excellence in every detail also stands out for being delivered before time despite being a magnum opus project.',
  ],
  architectureHeading: 'Architecture That Inspires Indulgence',
  architectureCopy: [
    'Inspired by the green opulence in Noida, Gulshan Dynasty was shaped.',
    "It is a flagship luxury project in close proximity to Noida Expressway and is well connected to it. Hindon River is a magnificent addition to the grandeur of this project. Indulgence amidst a natural setting is the way of life in Gulshan Dynasty. Strategically located, this architectural marvel offers the best of an urban location in nature's lap.",
    'Here, luxury, comfort, and convenience are blended into one by expertise and experience. The rich values and rock-solid foundation are manifested in every corner of this luxury address.',
    'Art Deco is a style of visual arts, architecture and design that first appeared in France. The building facade is inspired by this style which represents luxury, glamour, exuberance and faith in social and technological progress.',
  ],
  architecturePillars: [
    'Zoning to Enhance the Beauty and Utility',
    'Jogging Circuit',
    'Water Features',
    'Energy Efficiency Lies at the Core',
  ],
  stats: [
    { value: '5.8', label: 'Acres', note: 'Lush landscaped estate' },
    { value: '3', label: 'Towers', note: 'Low-density elevation' },
    { value: '34', label: 'Floors', note: 'Panoramic Hindon vistas' },
    { value: '198', label: 'Apartments', note: 'Expansive 4 BHK homes' },
    { value: '6', label: 'Duplexes', note: 'Signature sky residences' },
  ],
  connectivity: [
    {
      title: 'University',
      iconKey: 'university' as EstateIconKey,
      detail: 'Leading universities & educational institutions along the Noida-Greater Noida Expressway corridor.',
    },
    {
      title: 'Metro',
      iconKey: 'metro' as EstateIconKey,
      detail: 'Seamless connectivity via Noida Sector 144 Metro Station (Aqua Line) minutes from the gate complex.',
    },
    {
      title: 'Shopping',
      iconKey: 'shopping' as EstateIconKey,
      detail: 'Quick access to Gulshan One29, Sector 129 retail hubs, and everyday conveniences at the Commercial Plaza.',
    },
    {
      title: 'Hospital',
      iconKey: 'hospital' as EstateIconKey,
      detail: 'Proximity to premier multi-specialty healthcare centers along the Noida Expressway.',
    },
  ],
  contact: {
    associationName: 'Gulshan Dynasty Welfare Association',
    associationHindi: 'गुलशन डायनेस्टी वेलफेयर एसोसिएशन',
    associationEmail: 'admin@dynastyresidents.in',
    registrationNo: 'GBN/07120/2025-2026 dated 23.12.2025',
    registeredOffice: 'A-2402, Gulshan Dynasty, Sector 144, Noida, Distt. Gautam Budh Nagar UP 201304',
    corporateOffice: '7th Floor, Plot No. C3-E1, Gulshan One29, Sector 129, Noida - 201304 (U.P.), India',
    siteOffice: 'GH - 03D, Sector 144, Noida, Uttar Pradesh - 201306',
    email: 'Luxury@gulshangroup.com',
    phone: '8010444888',
    reraNumber: 'UPRERAPRJ950870',
    reraWebsite: 'https://www.up-rera.in',
    officialWebsite: 'https://www.gulshandynasty.com/',
    officialNewsUrl: 'https://gulshangroup.com/in-the-news/',
    officialEventsUrl: 'https://gulshangroup.com/events/',
    officialAboutUrl: 'https://gulshangroup.com/about/',
    socials: {
      facebook: 'https://www.facebook.com/GulshanDynastyOfficial/',
      instagram: 'https://www.instagram.com/gulshandynasty/?hl=en',
      youtube: 'https://www.youtube.com/@Gulshangroup',
    },
  },
};

export const AMENITIES: AmenityItem[] = [
  {
    id: 'ame-1',
    name: 'Energy Efficiency',
    iconKey: 'energy',
    category: 'Infrastructure',
    timings: '24×7 Automated Systems',
    locationZone: 'Estate-wide IGBC Platinum Grid',
    bookable: false,
    description:
      'IGBC Platinum-rated green building systems featuring rainwater harvesting, solar-assisted common utilities, and low-energy HVAC design.',
  },
  {
    id: 'ame-2',
    name: 'Jogging Track',
    iconKey: 'jogging',
    category: 'Sports & Active',
    timings: '5:00 AM – 10:00 PM',
    locationZone: 'Site Plan Zone 9 · Perimeter Circuit',
    bookable: false,
    description:
      'Dedicated cushioned perimeter jogging circuit weaving past dense mound plantations and water features.',
  },
  {
    id: 'ame-3',
    name: 'Skate Park',
    iconKey: 'skate',
    category: 'Sports & Active',
    timings: '6:30 AM – 8:30 PM',
    locationZone: 'Site Plan Zone 17',
    bookable: false,
    description:
      'Purpose-built skating rink and ramps for residents and young riders in a safe, vehicle-free zone.',
  },
  {
    id: 'ame-4',
    name: 'Senior Citizen Park',
    iconKey: 'senior',
    category: 'Wellness & Nature',
    timings: 'Open All Day',
    locationZone: 'Site Plan Zone 10 · Near Garden Pavilion',
    bookable: false,
    description:
      'Tranquil shaded seating and gentle pathways tailored for morning tea, companionship, and relaxed evening walks.',
  },
  {
    id: 'ame-5',
    name: "Children's Park",
    iconKey: 'children',
    category: 'Community & Leisure',
    timings: '6:00 AM – 9:00 PM',
    locationZone: 'Site Plan Zone 15 & Tot-Lot (Zone 41)',
    bookable: false,
    description:
      'Age-zoned outdoor play park with soft surfacing and supervised seating nearby for parents and caregivers.',
  },
  {
    id: 'ame-6',
    name: 'Meditation Garden',
    iconKey: 'meditation',
    category: 'Wellness & Nature',
    timings: '5:30 AM – 9:00 PM',
    locationZone: 'Site Plan Zone 26',
    bookable: true,
    description:
      'A serene sanctuary flanked by water features and aromatic flora for morning pranayama, yoga, and quiet mindfulness.',
  },
  {
    id: 'ame-7',
    name: "Kids' Pool",
    iconKey: 'pool',
    category: 'Community & Leisure',
    timings: '7:00 AM – 8:00 PM',
    locationZone: 'Site Plan Zone 35 · Pool Deck',
    bookable: false,
    description:
      'Shallow splash pool adjacent to the Main Swimming Pool (Zone 33) and Waterfall feature with lifeguard supervision.',
  },
  {
    id: 'ame-8',
    name: 'Lotus Pond',
    iconKey: 'lotus',
    category: 'Wellness & Nature',
    timings: 'Open All Day',
    locationZone: 'Site Plan Zone 30 · Club Entrance Plaza',
    bookable: false,
    description:
      'Signature reflective lotus water body anchoring the Club Entrance Plaza and Pergola Walkway.',
  },
  {
    id: 'ame-9',
    name: 'Cricket Net Practice',
    iconKey: 'cricket',
    category: 'Sports & Active',
    timings: '6:00 AM – 9:30 PM',
    locationZone: 'Site Plan Zone 18',
    bookable: true,
    description:
      'Enclosed practice pitch with floodlit netting for resident bowling/batting sessions and weekend Dynasty leagues.',
  },
  {
    id: 'ame-10',
    name: 'Pet Garden',
    iconKey: 'pet',
    category: 'Wellness & Nature',
    timings: '6:00 AM – 10:00 PM',
    locationZone: 'Site Plan Zone 28 · Pet Stead',
    bookable: false,
    description:
      'Dedicated off-leash Pet Stead park equipped with agility mounds, hydration stations, and waste-disposal bins.',
  },
  {
    id: 'ame-11',
    name: 'Jungle Gym',
    iconKey: 'gym',
    category: 'Sports & Active',
    timings: '6:00 AM – 9:00 PM',
    locationZone: 'Site Plan Zone 40',
    bookable: false,
    description:
      'Outdoor calisthenics and adventure climbing zone surrounded by boundary plantation.',
  },
  {
    id: 'ame-12',
    name: 'Banquet Hall',
    iconKey: 'banquet',
    category: 'Community & Leisure',
    timings: '9:00 AM – 11:00 PM (By Resident Booking)',
    locationZone: 'Clubhouse & Banquet Lawn (Zone 38)',
    bookable: true,
    description:
      'Grand indoor banquet hall opening onto the Banquet Lawn for milestone celebrations, RWA town halls, and private dinners.',
  },
  {
    id: 'ame-13',
    name: 'Pergola Walkway',
    iconKey: 'pergola',
    category: 'Wellness & Nature',
    timings: 'Open All Day',
    locationZone: 'Site Plan Zone 23',
    bookable: false,
    description:
      'Landscaped Art Deco-inspired shaded colonnade connecting tower courtyards to the Central Lawn and Meditation Garden.',
  },
  {
    id: 'ame-14',
    name: 'Golf Cart Parking',
    iconKey: 'golfcart',
    category: 'Infrastructure',
    timings: '24×7 Resident Shuttle Ready',
    locationZone: 'Site Plan Zones 5 & 7',
    bookable: false,
    description:
      'Dedicated zero-emission golf cart bays and internal routes ensuring quiet, vehicle-free podium movement across 5.8 acres.',
  },
  {
    id: 'ame-15',
    name: 'Commercial Plaza',
    iconKey: 'commercial',
    category: 'Infrastructure',
    timings: '8:00 AM – 10:00 PM',
    locationZone: 'Commercial Legend Zone C',
    bookable: false,
    description:
      'Curated daily-needs retail, pharmacy, and café plaza positioned near the Drop-off (Zone A) with independent access.',
  },
];

export const SITE_PLAN_RESIDENTIAL: SitePlanPoint[] = [
  { code: '1', name: 'Entrance / Exit Gate Complex', zone: 'Arrival & Mobility' },
  { code: '2', name: 'Arrival Court', zone: 'Arrival & Mobility' },
  { code: '3', name: 'Entrance Water Feature', zone: 'Arrival & Mobility' },
  { code: '4', name: 'Cut-Out with Waterfall', zone: 'Arrival & Mobility' },
  { code: '5', name: 'Golf Cart Parking', zone: 'Arrival & Mobility' },
  { code: '6', name: 'Feature Wall', zone: 'Arrival & Mobility' },
  { code: '7', name: 'Golf Cart Route', zone: 'Arrival & Mobility' },
  { code: '8', name: 'Mound with Dense Plantation', zone: 'Wellness & Gardens' },
  { code: '9', name: 'Jogging Track', zone: 'Sports & Recreation' },
  { code: '10', name: "Senior Citizens' Park", zone: 'Wellness & Gardens' },
  { code: '11', name: 'Garden Pavilion', zone: 'Wellness & Gardens' },
  { code: '12', name: 'Reflexology Path', zone: 'Wellness & Gardens' },
  { code: '13', name: 'Central Lawn', zone: 'Wellness & Gardens' },
  { code: '14', name: 'Open Air Theatre', zone: 'Aquatics & Clubhouse' },
  { code: '15', name: "Childrens' Park", zone: 'Kids & Pets' },
  { code: '16', name: 'Sitting Area', zone: 'Wellness & Gardens' },
  { code: '17', name: 'Skate Park', zone: 'Sports & Recreation' },
  { code: '18', name: 'Cricket Net Practice', zone: 'Sports & Recreation' },
  { code: '19', name: 'Tennis Court (2 Nos.)', zone: 'Sports & Recreation' },
  { code: '20', name: 'Sitting Tiers Under Tensile Canopies', zone: 'Sports & Recreation' },
  { code: '21', name: 'Sitting Tiers Under Trellis', zone: 'Sports & Recreation' },
  { code: '22', name: 'Basketball Court', zone: 'Sports & Recreation' },
  { code: '23', name: 'Pergola Walkway', zone: 'Wellness & Gardens' },
  { code: '24', name: 'Basement Cut-out with Glass Canopy', zone: 'Arrival & Mobility' },
  { code: '25', name: 'Water Feature with Seating', zone: 'Wellness & Gardens' },
  { code: '26', name: 'Meditation Garden', zone: 'Wellness & Gardens' },
  { code: '27', name: 'Water Features Flanking & Tower Entry', zone: 'Arrival & Mobility' },
  { code: '28', name: 'Pet Garden', zone: 'Kids & Pets' },
  { code: '29', name: 'Club Entrance Plaza', zone: 'Aquatics & Clubhouse' },
  { code: '30', name: 'Lotus Pond', zone: 'Aquatics & Clubhouse' },
  { code: '31', name: 'Water Feature with Nozzles', zone: 'Aquatics & Clubhouse' },
  { code: '32', name: 'Pool Deck', zone: 'Aquatics & Clubhouse' },
  { code: '33', name: 'Main Swimming Pool', zone: 'Aquatics & Clubhouse' },
  { code: '34', name: 'Waterfall', zone: 'Aquatics & Clubhouse' },
  { code: '35', name: "Kids' Pool", zone: 'Aquatics & Clubhouse' },
  { code: '36', name: 'Loungers Under Umbrella', zone: 'Aquatics & Clubhouse' },
  { code: '37', name: 'Open Showers', zone: 'Aquatics & Clubhouse' },
  { code: '38', name: 'Banquet Lawn', zone: 'Aquatics & Clubhouse' },
  { code: '39', name: 'Boundary Plantation', zone: 'Wellness & Gardens' },
  { code: '40', name: 'Jungle Gym', zone: 'Kids & Pets' },
  { code: '41', name: 'Tot-Lot', zone: 'Kids & Pets' },
];

export const SITE_PLAN_COMMERCIAL: SitePlanPoint[] = [
  { code: 'A', name: 'Drop-off', zone: 'Commercial' },
  { code: 'B', name: 'Water Feature', zone: 'Commercial' },
  { code: 'C', name: 'Commercial Plaza', zone: 'Commercial' },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'gal-1',
    src: '/images/gulshan-dynasty-gallery-1.webp',
    alt: 'Gulshan Dynasty Feature Wall 1',
    collection: 'Feature Wall',
    caption: 'Art Deco Grandeur & Facade Detailing',
  },
  {
    id: 'gal-2',
    src: '/images/gulshan-dynasty-gallery-2.webp',
    alt: 'Gulshan Dynasty Feature Wall 2',
    collection: 'Feature Wall',
    caption: 'Landscaped Podium & Tower Elevation',
  },
  {
    id: 'gal-3',
    src: '/images/gulshan-dynasty-gallery-3.webp',
    alt: 'Gulshan Dynasty Feature Wall 3',
    collection: 'Feature Wall',
    caption: 'Evening Illumination & Water Features',
  },
  {
    id: 'gal-4',
    src: '/images/gulshan-dynasty-gallery-4.webp',
    alt: 'Gulshan Dynasty Feature Wall 4',
    collection: 'Feature Wall',
    caption: 'Clubhouse Plaza & Pool Deck Vistas',
  },
  {
    id: 'gal-5',
    src: '/images/gulshan-dynasty-gallery-5.webp',
    alt: 'Gulshan Dynasty Feature Wall 5',
    collection: 'Feature Wall',
    caption: 'Expansive Green Belt & Hindon Views',
  },
  {
    id: 'arch-1',
    src: '/images/banner-1.webp',
    alt: 'A dream. A destination. A dynasty.',
    collection: 'Architecture & Views',
    caption: 'Worth Your Name — Main Elevation',
  },
  {
    id: 'arch-2',
    src: '/images/banner-2.webp',
    alt: 'For every mood and every occasion',
    collection: 'Architecture & Views',
    caption: 'Signature Lifestyle Spaces',
  },
  {
    id: 'arch-3',
    src: '/images/banner-3.webp',
    alt: 'Aesthetically designed elegance',
    collection: 'Architecture & Views',
    caption: 'Befitting a Kingdom — Art Deco Towers',
  },
  {
    id: 'arch-4',
    src: '/images/overview.webp',
    alt: 'Horizon Embracing Opulence',
    collection: 'Architecture & Views',
    caption: 'First IGBC Platinum-Rated Green Home of Delhi NCR',
  },
  {
    id: 'arch-5',
    src: '/images/project-information.webp',
    alt: 'Architecture that inspires indulgence',
    collection: 'Architecture & Views',
    caption: 'Art Deco Facade & Natural Surroundings',
  },
  ...Array.from({ length: 9 }, (_, i) => ({
    id: `handover-${i + 1}`,
    src: `/images/Handover-Moments-${i + 1}.webp`,
    alt: `Gulshan Dynasty Handover Moment ${i + 1}`,
    collection: 'Handover Moments' as const,
    caption: `Key Handover & Resident Welcome Moment #${i + 1}`,
  })),
];
