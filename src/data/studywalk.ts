export type ProgramId = 'nursery-8' | 'class-9-12' | 'grad-pg';
export type DeliveryModeId = 'face-to-face' | 'online';

export interface HeroHighlight {
  id: string;
  value: string;
  label: string;
}

export interface ProgramItem {
  id: ProgramId;
  stage: string;
  subject: string;
  summary: string;
  points: string[];
  selectLabel: string;
}

export interface DeliveryModeItem {
  id: DeliveryModeId;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  selectLabel: string;
}

export interface AboutPillar {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  score: string;
  distinction?: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  description?: string;
}

export const ASSETS = {
  logo: '/assets/aistudio/6f34d71b8d5b0cdcd8dda48c88a190a2_4a61ef14.png',
  heroDesk: '/src/assets/images/hero_tuition_study_1798701400391.jpg',
  aboutDesk: '/src/assets/images/about_clarity_desk_1798701399039.jpg',
  tutorPortrait: '/assets/aistudio/Pooja_Jain_Pic_d3729744.jpeg',
  onlineSession: '/src/assets/images/online_learning_session_1798701399083.jpg',
} as const;

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  {
    id: 'experience',
    value: '10+ yrs',
    label: 'teaching & industry experience',
  },
  {
    id: 'rank',
    value: '2nd Rank',
    label: 'Graduation, DU',
  },
  {
    id: 'levels',
    value: 'Nursery–PG',
    label: 'levels covered',
  },
  {
    id: 'attention',
    value: '1:1 care',
    label: 'one student at a time',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'nursery-8',
    stage: 'Nursery–8th',
    subject: 'All Subjects',
    summary:
      'A calm, steady base across school subjects with joyful curiosity and daily study habits.',
    points: [
      'English, Hindi, Maths, Science & EVS',
      'Activity-based early learning',
      'Homework support',
      'Reading, writing and number skills',
    ],
    selectLabel: 'Book demo for Nursery–8th',
  },
  {
    id: 'class-9-12',
    stage: '9th–12th',
    subject: 'Mathematics',
    summary:
      'Structured problem solving designed to build lasting exam confidence without guesswork.',
    points: [
      'CBSE/ICSE/State board syllabus',
      'Concepts before rote methods',
      'Board-exam practice and mock tests',
      'Doubt clearing',
    ],
    selectLabel: 'Book demo for 9th–12th',
  },
  {
    id: 'grad-pg',
    stage: 'Graduation & PG',
    subject: 'Statistics',
    summary:
      'Rigorous university-level coaching linking mathematical theory to real statistical reasoning.',
    points: [
      'Probability, inference, regression',
      'Design of experiments and sampling',
      'University exam preparation',
      'Taught by a DU Statistics postgraduate',
    ],
    selectLabel: 'Book demo for Grad & PG',
  },
];

export const DELIVERY_MODES: DeliveryModeItem[] = [
  {
    id: 'face-to-face',
    title: 'Face to face',
    subtitle: '1:1 in Ashok Vihar, Delhi',
    description:
      'In-person one-on-one sessions in a focused, distraction-free study setting with direct notebook feedback.',
    detail: 'Ideal for students nearby who thrive with physical whiteboard work and routine structure.',
    selectLabel: 'Request in-person class',
  },
  {
    id: 'online',
    title: 'Online',
    subtitle: 'live 1:1 everywhere else',
    description:
      'Interactive live classes with shared digital notes, worked examples, and flexible scheduling across time zones.',
    detail: 'Built for students across India and overseas seeking the exact same personal attention.',
    selectLabel: 'Request online class',
  },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    id: 'concept-first',
    number: '01',
    title: 'Concept-first teaching',
    description:
      'Every formula and rule is introduced through plain intuition before students move on to timed drills and exam problems.',
  },
  {
    id: 'measurable-progress',
    number: '02',
    title: 'Measurable progress',
    description:
      'Regular practice reviews, chapter checkpoints, and clear feedback show exactly what is mastered and what needs revisiting.',
  },
  {
    id: 'personal-attention',
    number: '03',
    title: 'Personal attention',
    description:
      'With one student per class, lessons move at the learner’s natural pace—leaving space for every question without hesitation.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'msc',
    degree: 'M.Sc. Statistics',
    institution: 'Faculty of Mathematical Sciences, University of Delhi',
    year: '2014',
    score: '75.2%',
  },
  {
    id: 'bsc',
    degree: 'B.Sc. (Hons) Statistics',
    institution: 'PGDAV College, University of Delhi',
    year: '2012',
    score: '71.6%',
    distinction: '2nd rank holder, President of the Statistics Department',
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'freelancer',
    period: '2023–2026',
    role: 'Freelancer & Independent Consultant',
    organization: 'Data Scientist',
    description:
      'Independent consulting applying statistical modelling, analytics, and quantitative problem solving alongside dedicated 1:1 teaching.',
  },
  {
    id: 'studywalk',
    period: '2017–Sept 2022',
    role: 'Studywalk',
    organization: 'EdTech platform & data analytics services',
    description:
      'For students in the USA, Australia and UK, covering all subjects at graduation and post-graduation levels.',
  },
  {
    id: 'transweb',
    period: 'Aug 2014–Sept 2016',
    role: 'Associate Consultant',
    organization: 'Transweb Global',
  },
  {
    id: '1stchoicegift',
    period: '2014–2016',
    role: 'Co-Founder',
    organization: '1stChoiceGift',
    description: 'Gifting solutions and home made chocolates.',
  },
];

export const DEMO_BENEFITS: string[] = [
  'Free 30-minute trial',
  'Personalised study plan',
  'Weekday and weekend timings',
  'Progress updates for parents',
];

export const CONTACT_INFO = {
  phoneDisplay: '9818818440',
  phoneHref: 'tel:+919818818440',
  email: 'studywalk@gmail.com',
  emailHref: 'mailto:studywalk@gmail.com',
  website: 'studywalk.com',
  location: 'Ashok Vihar, Delhi',
  crunchbaseUrl: 'https://www.crunchbase.com/person/pooja-jain-studywalk',
} as const;

export type SocialPlatform =
  | 'instagram'
  | 'x'
  | 'pinterest'
  | 'facebook'
  | 'youtube';

export interface SocialLinkItem {
  id: SocialPlatform;
  label: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/studywalk/',
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://x.com/studywalk',
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    href: 'https://in.pinterest.com/studywalk/',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/stuydwalk/',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@Studywalk02/videos',
  },
];

export interface ReviewLinkItem {
  id: string;
  name: string;
  description: string;
  href: string;
  rating?: number;
  reviewCount?: string;
}

export const REVIEW_LINKS: ReviewLinkItem[] = [
  {
    id: 'google',
    name: 'Google Reviews',
    description: 'Read reviews on Google',
    href: 'https://share.google/WIDN6Z6exUzeaD5oA',
  },
  {
    id: 'trustpilot',
    name: 'Trustpilot',
    description: 'Verified student feedback',
    href: 'https://www.trustpilot.com/review/www.studywalk.com',
    rating: 4.5,
    reviewCount: '26 reviews',
  },
  {
    id: 'justdial',
    name: 'Justdial',
    description: 'Delhi listing & ratings',
    href: 'https://www.justdial.com/Delhi/Studywalk-Near-Axis-Bank-Greater-Kailash-2/011PXX11-XX11-181012030210-P8A4_BZDET?trkid=&term=&ncatid=11220808&area=&search=Showing%20Results%20for%20%22Studywalk%20Near%20Axis%20Bank%20Greater%20Kailash%202%22%20in%20Delhi&mncatname=Studywalk%20Near%20Axis%20Bank%20Greater%20Kailash%202&ftterm=Studywalk%20Near%20Axis%20Bank%20Greater%20Kailash%202&csell=&oncatid=11220808&abd_btn=&abd_heading=&isFreetxt=1&bd=2&cat_b2b_flag=&searchfrom=lst&thumbnail=',
    rating: 4.4,
    reviewCount: '20 reviews',
  },
  {
    id: 'glassdoor',
    name: 'Glassdoor',
    description: 'Company overview & reviews',
    href: 'https://www.glassdoor.co.in/Overview/Working-at-Studywalk-EI_IE1968759.11,20.htm',
  },
];
