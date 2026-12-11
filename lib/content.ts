// Content carried over from the previous hovernest.com site.

export const RECOGNITION = [
  { name: 'Startup India', sub: 'DPIIT recognised' },
  { name: 'StartupTN', sub: 'Govt. of Tamil Nadu' },
  { name: 'NVIDIA Inception', logo: '/images/partners/nvidia.svg' },
  { name: 'Zoho for Startups', logo: '/images/partners/zoho.svg' },
  { name: 'RazorpayX', logo: '/images/partners/razorpayx.svg' },
];

export const USE_CASES = [
  {
    title: ['Medicine', 'when it matters'],
    body: 'Our flagship VTOL use case: long-range, autonomous delivery of blood, vaccines and medicines for healthcare operations.',
    image: '/images/site/medical_delivery.webp',
    alt: 'Hovernest VTOL carrying a medical payload over hills',
  },
  {
    title: ['Fields,', 'sprayed smarter'],
    body: 'Precision spraying, crop monitoring and variable-rate application over complex terrain.',
    image: '/images/site/agri_drone.webp',
    alt: 'Hovernest agriculture drone spraying a paddy field',
  },
  {
    title: ['Inspection', 'at full speed'],
    body: 'High-speed FPV operations for industrial inspection, search and rescue, and reconnaissance.',
    image: '/images/site/fpv_inspection.webp',
    alt: 'Hovernest FPV inspection drone',
  },
];

export const COMMITMENTS = [
  {
    title: 'Autonomous.',
    body: 'AI-native VTOL systems that sense, plan and adapt, reducing human dependency in complex logistics environments.',
    image: '/images/site/vtol_flight.webp',
  },
  {
    title: 'Accessible.',
    body: 'Deployable in remote terrain, high-altitude corridors and underserved infrastructure zones with minimal ground setup.',
    image: '/images/site/landing_pad.webp',
  },
  {
    title: 'Safe.',
    body: 'Every system decision is governed by certified redundancy, deterministic failover logic and operational risk registers.',
    image: '/images/site/planning_room.webp',
  },
];

export const COMPLIANCE = ['DGCA compliance-ready', 'BVLOS capable (testing phase)', 'PX4 / Ardupilot compatible'];

export const NEUROFC = {
  stats: [
    { v: '<20 ms', l: 'Adversarial response' },
    { v: '+18%', l: 'Range optimisation' },
    { v: '3', l: 'Decision threads' },
  ],
  how: [
    { t: 'On-device inference', d: 'NVIDIA Jetson-class edge compute' },
    { t: 'Telemetry resilience', d: '4G/5G + RF channels' },
    { t: 'Open integration', d: 'PX4 / Ardupilot · MAVLINK · SDK' },
  ],
};

export const HERO_SPECS = [
  { v: '50–120', u: 'km', l: 'Range' },
  { v: '2–5', u: 'kg', l: 'Payload' },
  { v: '90–150', u: 'min', l: 'Flight time' },
  { v: '60–100', u: 'km/h', l: 'Cruise speed' },
];

export const PATHWAY = [
  { t: 'Discovery', d: 'Mission objectives, terrain parameters, regulatory context and operational constraints are assessed and classified.' },
  { t: 'Planning', d: 'Flight corridors, sensor configurations, airspace clearances and mission risk registers are compiled and finalised.' },
  { t: 'Deployment', d: 'Certified crews execute the programme with live telemetry streams, on-site engineering support and continuous data validation.' },
  { t: 'Validation', d: 'All data outputs are cross-referenced against mission success criteria and KPIs established during scoping.' },
  { t: 'Scale', d: 'Validated programmes transition to recurring deployment cycles or fleet-scale operations under mission agreements.' },
];

export type Product = {
  id: string;
  code: string;
  status: 'Available' | 'Pre-order';
  name: string;
  tagline: string;
  desc: string;
  specs: [string, string][];
  features: string[];
  image: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 'vtol', code: 'SPEC-01', status: 'Available', name: 'Multipurpose VTOL Drone',
    tagline: 'Hybrid VTOL for long-range mapping, surveillance and delivery.',
    desc: 'Vertical takeoff and landing, efficient fixed-wing forward flight and autonomous waypoint navigation.',
    specs: [['Wingspan', '1.8 – 2.5 m'], ['Payload', '2–5 kg'], ['Flight time', '90–150 min'], ['Range', '50–120 km'], ['Cruise speed', '60–100 km/h']],
    features: ['Hybrid propulsion system', 'Modular payload bay', 'AI-assisted flight stabilisation', 'Carbon fibre airframe, BLDC motors + ESC', 'PX4 / Ardupilot compatible; NeuroFC ready', 'DGCA compliance-ready; BVLOS capable (testing phase)'],
    image: '/images/site/vtol_flight.webp',
  },
  {
    id: 'survey', code: 'SPEC-02', status: 'Pre-order', name: 'Fixed-Wing Survey Drone',
    tagline: 'Long-endurance, mapping-grade aerial survey platform.',
    desc: 'For land surveying, agriculture mapping and GIS data collection with autonomous mission planning.',
    specs: [['Flight time', '120–180 min'], ['Range', '100+ km'], ['Payload', 'High-res RGB / multispectral']],
    features: ['Long endurance', 'Mapping-grade accuracy', 'Autonomous waypoint navigation', 'Autonomous mission planning'],
    image: '/images/site/fixed_wing_survey.webp',
  },
  {
    id: 'agri', code: 'SPEC-03', status: 'Available', name: 'Precision Agriculture Drone',
    tagline: 'Smart spraying with variable-rate field execution.',
    desc: 'Fertiliser spraying, pesticide application and crop monitoring over high-throughput routes.',
    specs: [['Tank', '10–20 L'], ['Coverage', '10–15 acres/hr'], ['Flight time', '20–40 min']],
    features: ['Smart spraying system', 'Variable rate application', 'Terrain following'],
    image: '/images/site/agri_drone.webp',
  },
  {
    id: 'fpv', code: 'SPEC-04', status: 'Available', name: 'FPV Racing / Inspection Drone',
    tagline: 'High-agility platform for rapid inspection and response.',
    desc: 'Industrial inspection, search and rescue, and training missions with low-latency video.',
    specs: [['Speed', '120–180 km/h'], ['Flight time', '10–20 min'], ['Camera', 'HD FPV + optional thermal']],
    features: ['High agility', 'Real-time video transmission', 'Modular frame', 'Compact design'],
    image: '/images/site/fpv_inspection.webp',
  },
  {
    id: 'neurofc', code: 'SPEC-05', status: 'Available', name: 'NeuroFC Ground Controller',
    tagline: 'AI-native flight control for autonomous UAV operations.',
    desc: 'Mission planning, onboard inference and real-time command and control across UAV operations.',
    specs: [['Compute', 'NVIDIA Jetson-class edge'], ['Sensors', 'IMU, GPS, vision'], ['Link', '4G/5G, RF telemetry']],
    features: ['Real-time AI inference onboard', 'Autonomous decision making', 'Modular architecture', 'Object detection, path optimisation, swarm-ready (future)'],
    image: '/images/site/neurofc_board.webp',
  },
  {
    id: 'parts', code: 'SPEC-06', status: 'Available', name: 'Spare Parts & Accessories',
    tagline: 'High-durability, modular replacement ecosystem.',
    desc: 'Keeps fleets mission-ready with rapid replacement cycles and broad platform compatibility.',
    specs: [['Range', 'Props, batteries, motors, ESCs, frames, sensors']],
    features: ['High durability', 'Compatible across Hovernest systems', 'Easy replacement and modularity'],
    image: '/images/site/spare_parts.webp',
  },
];

export const TEAM = [
  {
    name: 'Brighten Samuel', role: 'Founder & CEO',
    bio: 'Mechatronics engineer specialising in drone systems and product design. Leads product vision, ecosystem building and UAV innovation.',
    initials: 'BS',
  },
  {
    name: 'Likhitha Uppu', role: 'Chief Technology Officer',
    bio: "Leads system architecture, robotics development and execution systems across Hovernest's full engineering stack.",
    initials: 'LU',
  },
  {
    name: 'Samuel Ebenezer', role: 'Chief Operating Officer',
    bio: 'Leads operations, brand execution and scaling strategy. Ensures mission-critical delivery across every programme.',
    initials: 'SE',
  },
];

export const GALLERY = [
  { src: '/images/site/vtol_flight.webp', k: 'Long-range corridor operations', t: 'Hovernest VTOL in flight', l: 'Chennai, India' },
  { src: '/images/site/medical_delivery.webp', k: 'Cold-chain medical kit', t: 'Emergency medical delivery', l: 'Tamil Nadu corridors' },
  { src: '/images/site/agri_drone.webp', k: 'Multispectral payload', t: 'Crop monitoring in action', l: 'Delta farmlands' },
  { src: '/images/site/fpv_inspection.webp', k: 'Thermal + HD FPV', t: 'Industrial facility inspection', l: 'Urban utility sites' },
  { src: '/images/site/neurofc_board.webp', k: 'Edge AI flight controller', t: 'NeuroFC board assembly', l: 'Hovernest R&D' },
  { src: '/images/site/planning_room.webp', k: 'Telemetry operations', t: 'Mission planning room', l: 'Chennai HQ' },
  { src: '/images/site/fixed_wing_survey.webp', k: 'Mapping-grade accuracy', t: 'Fixed-wing survey launch', l: 'Survey corridor' },
  { src: '/images/site/landing_pad.webp', k: 'Autonomous approach', t: 'Landing pad operations', l: 'Hospital network site' },
];

export const CAREERS = {
  how: [
    { t: 'Fast-paced by design', d: 'Decisions are made in hours, not weeks. Everyone has the context and authority to move without approval chains.' },
    { t: 'Ownership-driven work', d: 'You own the problem end to end, from concept to flight. No hand-off culture. No work that gets shelved.' },
    { t: 'Innovation without permission', d: 'Ideas are judged on merit. If a better approach exists, we want to know, whoever surfaces it.' },
    { t: 'Real-world impact', d: 'What we build operates in medical corridors, agricultural fields and infrastructure sites. The stakes are real.' },
  ],
  roles: [
    {
      t: 'Drone Systems Engineer', team: 'Aerospace Engineering', loc: 'Chennai, India', type: 'Full-time',
      d: 'Design, build and test UAV systems across our VTOL and fixed-wing platforms. Own the full cycle from concept to certified flight.',
    },
    { t: 'AI / ML Engineer', team: 'Autonomy & Intelligence', loc: 'Chennai, India · Remote considered', type: 'Full-time', d: '' },
    { t: 'Embedded Systems Engineer', team: 'Flight Controllers & Firmware', loc: 'Chennai, India', type: 'Full-time', d: '' },
    { t: 'Full Stack Developer', team: 'Drone Platforms & Dashboards', loc: 'Chennai, India · Hybrid', type: 'Full-time', d: '' },
  ],
  process: [
    { t: 'Application', d: 'Your resume and a short note on why autonomous flight interests you. Portfolio or GitHub links are valued.' },
    { t: 'Technical task', d: 'A focused, time-bounded take-home scoped to your discipline. We respect your time.' },
    { t: 'Interview', d: 'A technical conversation with the team you will work in. No trick questions; we discuss real problems.' },
    { t: 'Offer', d: 'If there is a mutual fit, we move fast. Offers go out within three business days of the final interview.' },
  ],
  perks: [
    { t: 'Competitive salary', d: 'Benchmarked against Indian deep-tech and aerospace companies.' },
    { t: 'ESOP / equity', d: 'Early employees share in what we build.' },
    { t: 'Health coverage', d: 'For you and your dependents from day one.' },
    { t: 'Learning budget', d: 'Courses, conferences, certifications and books.' },
    { t: 'Flexible hours', d: 'We care about what ships, not when you log in.' },
    { t: 'Flight access', d: 'Hands-on time with real hardware. See your work fly, often within your first month.' },
  ],
};

export const ARTICLE = {
  slug: 'ai-flight-controllers',
  category: 'Technology',
  date: 'March 12, 2025',
  read: '7 min read',
  title: 'How AI is Transforming Drone Flight Controllers',
  dek: 'NeuroFC and the shift from rule-based autopilots to onboard adaptive intelligence.',
  author: 'Brighten Samuel',
  authorRole: 'Founder & CEO',
  image: '/images/site/neurofc_board.webp',
  body: [
    { p: 'AI is no longer an add-on in drones — it is becoming the brain. Traditional flight controllers rely on predefined logic: fixed PID loops, hardcoded thresholds, and rules written for conditions the engineer imagined at design time. The real world does not behave that way.' },
    { h: 'What modern AI flight stacks can do' },
    { p: 'Modern AI-native flight stacks replace static logic with layered decision architectures that treat every flight as a data problem. Instead of following instructions, the system is continuously observing, modelling, and adapting.' },
    { q: 'Traditional autopilots are reactive. AI flight stacks are anticipatory — and that distinction defines what is operationally possible.' },
    { h: 'Introducing NeuroFC' },
    { p: 'At Hovernest, we are building NeuroFC — a modular AI-powered flight controller designed for real-time decision-making onboard drones, not in the cloud. Cloud-dependent autonomy introduces latency that is incompatible with low-altitude operations. NeuroFC runs its full inference pipeline on-device, within the hard real-time constraints required for safe flight.' },
    { p: 'The architecture runs three parallel threads — perception, world-modelling, and mission cognition — unified by a deterministic arbitration kernel. When sensor inputs degrade or conditions shift, the system does not freeze or fall back to manual; it reconfigures and continues executing.' },
    { h: 'What this means for operators' },
    { p: 'For operators, NeuroFC means fewer mission aborts, lower cognitive load, and reliable performance in conditions that would ground conventional platforms. The data captured during each flight feeds back into model refinement — the longer a fleet operates, the better its judgment becomes.' },
    { p: 'This is not incremental improvement over existing autopilots. It is a different class of system entirely — one that treats flight intelligence as a software problem with a continuously improving solution.' },
  ] as ({ p: string } | { h: string } | { q: string })[],
};

export const LEGAL: Record<string, { title: string; sub: string; sections: [string, string][] }> = {
  privacy: {
    title: 'Privacy Policy',
    sub: 'How Hovernest collects, uses, and protects your information.',
    sections: [
      ['Information we collect', 'We collect information you provide directly to us, such as when you create an account, fill out a form, request a demo, or contact us for support. This may include your name, email address, phone number, company information, and any other information you choose to provide.'],
      ['How we use your information', 'We use the information we collect to provide, maintain, and improve our services, to process your requests, to communicate with you, and to send you technical notices and support messages.'],
      ['Information sharing', 'We do not sell, trade, or rent your personal information to third parties. We may share your information with service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.'],
      ['Your rights', 'You have the right to access, update, or delete your personal information at any time. To exercise these rights, please contact us at privacy@hovernest.com.'],
      ['Contact us', 'If you have any questions about this Privacy Policy, please contact us at privacy@hovernest.com.'],
    ],
  },
  terms: {
    title: 'Terms of Service',
    sub: "The terms and conditions governing the use of Hovernest's website and services.",
    sections: [
      ['Acceptance of terms', "By accessing and using Hovernest's website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services."],
      ['Use of services', 'You agree to use our services only for lawful purposes and in accordance with these Terms. You are responsible for ensuring that your use of the services complies with all applicable laws and regulations.'],
      ['Limitation of liability', 'Hovernest shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use our services.'],
      ['Contact', 'If you have any questions about these Terms, please contact us at legal@hovernest.com.'],
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    sub: 'How Hovernest uses cookies and related tracking technologies.',
    sections: [
      ['What are cookies', 'Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.'],
      ['Types of cookies we use', 'We use the following types of cookies: essential cookies required for the website to function, analytics cookies that help us understand how visitors interact with the site, and preference cookies that remember your settings between visits.'],
      ['Third-party services', 'We may use third-party services such as Google Analytics and Meta Pixel that also use cookies to collect information about your use of our website. These third parties have their own privacy policies governing their use of information.'],
      ['Contact', 'If you have any questions about our use of cookies, please contact us at privacy@hovernest.com.'],
    ],
  },
};
