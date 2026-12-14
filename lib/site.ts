// Central place for everything you may want to change without touching layout code.

export const SITE = {
  name: 'Hovernest',
  legalName: 'Hovernest Private Limited',
  url: 'https://hovernest.com',
  tagline: 'Drone delivery, built for India.',
  goal: "Our goal is to become India's largest drone delivery partner by 2030.",
  email: 'info@hovernest.com',
  careersEmail: 'careers@hovernest.com',
  privacyEmail: 'privacy@hovernest.com',
  legalEmail: 'legal@hovernest.com',
  address: ['JAYA PLAZA, 25/10, 60FT Road,', 'SivaSakthi Nagar, Annanur, Cholambedu,', 'Chennai, Tamil Nadu 600062'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=JAYA+PLAZA+60FT+Road+Annanur+Chennai+600062',
  hours: [
    ['Monday — Friday', '9:00 AM – 6:00 PM IST'],
    ['Saturday', '10:00 AM – 4:00 PM IST'],
    ['Sunday', 'Closed'],
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/hovernest/' },
    { label: 'Instagram', href: 'https://www.instagram.com/hovernest.com_/' },
    { label: 'X (Twitter)', href: 'https://x.com/Hovernest_com' },
  ],
};

// Internship application form (Zoho Forms). Every Apply / Enroll button opens it.
// Override with NEXT_PUBLIC_APPLY_URL in Vercel → Project → Settings → Environment Variables.
export const APPLY_URL =
  process.env.NEXT_PUBLIC_APPLY_URL ||
  'https://forms.zohopublic.in/infohove1/form/HovernestOnlineDroneInternshipApplicationEnrolment/formperma/jV64Vab5jdX6KRKoc0McCuMZHHYrzWlaqVWZyPTdyVk';

// Razorpay Payment Page / Payment Link (not used by the buttons while the Zoho form handles enrolment).
export const RAZORPAY_URL = process.env.NEXT_PUBLIC_RAZORPAY_URL || '';

// The SaaS-style promo video for the top of the internship page.
// Drop an .mp4 into /public/video/ and set the path, or use a YouTube/Vimeo/Loom embed URL.
export const INTERNSHIP_VIDEO = {
  src: process.env.NEXT_PUBLIC_INTERNSHIP_VIDEO || '',
  poster: '/creatives/lab-dark.webp',
};

export const INTERNSHIP = {
  price: '₹3,999',
  duration: '1 month',
  mode: 'Online',
  format: 'One individual project per student',
  prize: '₹10,000',
  prizeExtras: ['A mystery gift', 'A drone named after you'],
};

export type Track = {
  id: string;
  n: string;
  title: string;
  short: string;
  blurb: string;
  examples: string;
  departments: string[];
  modules: string[];
  icon: 'gear' | 'chip' | 'code';
  image: string;
};

export const TRACKS: Track[] = [
  {
    id: 'hardware',
    n: '01',
    title: 'Drone Hardware and Design',
    short: 'Hardware & Design',
    blurb: 'Shape the aircraft. Design what it carries and where it lands.',
    examples: 'Airframe design, payload bays, and temperature-controlled medical boxes.',
    departments: [
      'Mechanical', 'Aerospace', 'Mechatronics', 'Production', 'Industrial',
      'Civil', 'Architecture', 'Biomedical', 'Chemical', 'Pharma',
    ],
    modules: [
      'Airframe design',
      'Payload bay and payload drop mechanism',
      'Propulsion and propeller design',
      'Temperature-controlled medical box (vaccines, blood, medicines)',
      'Drone hub, landing pad, and battery swap station',
      'Manufacturing plan and cost reduction',
      'Safety case and DGCA compliance checklist',
    ],
    icon: 'gear',
    image: '/images/site/spare_parts.webp',
  },
  {
    id: 'electronics',
    n: '02',
    title: 'Drone Electronics and Embedded Systems',
    short: 'Electronics & Embedded',
    blurb: 'Give it senses, power and reflexes.',
    examples: 'Sensors, battery management, and flight control.',
    departments: ['ECE', 'EEE', 'Instrumentation', 'Robotics'],
    modules: [
      'Battery management system',
      'Sensor integration',
      'Telemetry and radio link',
      'Power distribution',
      'Flight control logic',
      'Failsafe and return-to-base',
      'Battery health monitoring hardware',
    ],
    icon: 'chip',
    image: '/images/site/neurofc_board.webp',
  },
  {
    id: 'software',
    n: '03',
    title: 'Drone Software and AI',
    short: 'Software & AI',
    blurb: 'Build the apps and intelligence that run the fleet.',
    examples: 'Ordering apps, live tracking, and AI route planning.',
    departments: ['CSE', 'IT', 'AI/ML', 'Data Science', 'Cybersecurity'],
    modules: [
      'Hospital and customer ordering app',
      'Live tracking and notifications',
      'Ground control station',
      'Fleet admin dashboard',
      'Backend and API',
      'Route and weather optimizer (AI)',
      'Vision module (AI) for obstacles and safe landing',
      'Maintenance app',
      'Security module',
      'Analytics and reports',
      'Emergency alerts',
      'Simulator',
    ],
    icon: 'code',
    image: '/images/site/planning_room.webp',
  },
];

export const JUDGING = ['Performance', 'Safety', 'Cost', 'Originality', 'Presentation'];

export const NAV = [
  { href: '/technology', label: 'Technology' },
  { href: '/internship', label: 'Internship' },
  { href: '/company', label: 'Company' },
  { href: '/careers', label: 'Careers' },
];
