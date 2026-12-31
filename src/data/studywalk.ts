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
    label: 'Teaching & industry experience',
  },
  {
    id: 'rank',
    value: '2nd Rank',
    label: 'Graduation, DU',
  },
  {
    id: 'levels',
    value: 'Nursery–PG',
    label: 'Levels covered',
  },
  {
    id: 'attention',
    value: '1:1 care',
    label: 'One student at a time',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'nursery-8',
    stage: 'NURSERY – 8TH',
    subject: 'All Subjects',
    summary:
      'A calm, steady base across school subjects with joyful curiosity and daily study habits.',
    points: [
      'English, Hindi, Maths, Science & EVS',
      'Playful, activity-based early learning',
      'Homework support & regular practice',
      'Strong reading, writing & number skills',
    ],
    selectLabel: 'Enquire about this program',
  },
  {
    id: 'class-9-12',
    stage: '9TH – 12TH',
    subject: 'Mathematics',
    summary:
      'Structured problem solving designed to build lasting exam confidence without guesswork.',
    points: [
      'Complete CBSE / ICSE / State board syllabus',
      'Concept clarity before rote methods',
      'Board-exam pattern practice & mock tests',
      'Doubt-clearing after every session',
    ],
    selectLabel: 'Enquire about this program',
  },
  {
    id: 'grad-pg',
    stage: 'GRADUATION – POST GRADUATION',
    subject: 'Statistics',
    summary:
      'Rigorous university-level coaching linking mathematical theory to real statistical reasoning.',
    points: [
      'Probability, inference & regression',
      'Design of experiments & sampling',
      'University exam & semester preparation',
      'Taught by a DU Statistics postgraduate',
    ],
    selectLabel: 'Enquire about this program',
  },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    id: 'concept-first',
    number: '01',
    title: 'Concept-first teaching',
    description: 'Understanding before memorisation — every topic starts from the "why".',
  },
  {
    id: 'measurable-progress',
    number: '02',
    title: 'Measurable progress',
    description: 'Regular assessments and clear reports so you always know where your child stands.',
  },
  {
    id: 'personal-attention',
    number: '03',
    title: 'Personal attention',
    description: 'Dedicated one-on-one mentoring tailored to each learner’s pace.',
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
    id: 'studywalk-2027',
    period: 'Jan 2027 onwards',
    role: 'Studywalk',
    organization: '1:1 Tuition',
    description:
      'Focused one-on-one tuition in all subjects (Nursery–8th), Mathematics (9th–12th), and Statistics (Graduation & PG).',
  },
  {
    id: 'freelancer',
    period: '2023–2026',
    role: 'Freelancer & Independent Consultant',
    organization: 'Data Scientist',
    description:
      'Independent consulting applying statistical modelling, analytics, and quantitative problem solving alongside dedicated teaching.',
  },
  {
    id: 'studywalk',
    period: '2017–Sept 2022',
    role: 'Studywalk',
    organization: 'EdTech platform & data analytics services',
    description:
      'For students in the USA, Australia and UK across all subjects at graduation and post-graduation levels, as well as providing data analytics solutions to businesses and startups.',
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
  '80% marks guarantee across every level',
  'Free 30-minute trial session for any program',
  'Personalised study plan after the first class',
  'Flexible timings — weekday & weekend slots',
  'Regular progress updates for parents',
];

export const CONTACT_INFO = {
  phoneDisplay: '+91 98188 18440',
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
