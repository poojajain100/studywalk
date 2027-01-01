export type ProgramId = 'statistics-grad-pg' | 'data-science' | 'ai-ml';

export interface HeroHighlight {
  id: string;
  value: string;
  label: string;
}

export interface RoadmapPhase {
  phase: string;
  duration: string;
  title: string;
  topics: string;
}

export interface ProgramItem {
  id: ProgramId;
  stage: string;
  subject: string;
  duration: string;
  sessions: string;
  summary: string;
  points: string[];
  roadmap: RoadmapPhase[];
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
    id: 'duration',
    value: '12 weeks',
    label: 'Structured 1:1 roadmap',
  },
  {
    id: 'global',
    value: 'Global 1:1',
    label: 'Live online worldwide',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'statistics-grad-pg',
    stage: 'GRADUATION – POST GRADUATION',
    subject: 'Statistics',
    duration: '12 weeks',
    sessions: '24 live 1:1 sessions',
    summary:
      'Rigorous university-level coaching linking mathematical theory to real statistical reasoning across global syllabi.',
    points: [
      'Probability, inference & hypothesis testing',
      'Linear regression, ANOVA & modelling',
      'Design of experiments & sampling theory',
      'Exam, assignment & thesis preparation',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        duration: 'Weeks 1–3',
        title: 'Probability & Distributions',
        topics:
          'Foundations of probability, random variables, expectations, and key discrete & continuous distributions.',
      },
      {
        phase: 'Phase 02',
        duration: 'Weeks 4–6',
        title: 'Statistical Inference',
        topics:
          'Point & interval estimation, maximum likelihood, hypothesis testing, p-values, and power analysis.',
      },
      {
        phase: 'Phase 03',
        duration: 'Weeks 7–9',
        title: 'Regression & ANOVA',
        topics:
          'Simple & multiple linear regression, diagnostics, model selection, and analysis of variance.',
      },
      {
        phase: 'Phase 04',
        duration: 'Weeks 10–12',
        title: 'Sampling, DOE & Exam Prep',
        topics:
          'Survey sampling, design of experiments, past paper drills, and guided project/thesis review.',
      },
    ],
    selectLabel: 'Enquire about Statistics',
  },
  {
    id: 'data-science',
    stage: 'GLOBAL ONLINE · 1:1',
    subject: 'Data Science',
    duration: '12 weeks',
    sessions: '24 live 1:1 sessions',
    summary:
      'Hands-on data science mentoring built around Python, SQL, statistical thinking, and practical business case studies.',
    points: [
      'Python, Pandas & SQL for data analysis',
      'Exploratory analysis & data visualization',
      'Feature engineering & applied ML models',
      'End-to-end portfolio project mentoring',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        duration: 'Weeks 1–3',
        title: 'Python, SQL & Data Wrangling',
        topics:
          'Core Python workflows, Pandas dataframes, SQL querying, cleaning messy datasets, and reproducible notebooks.',
      },
      {
        phase: 'Phase 02',
        duration: 'Weeks 4–6',
        title: 'EDA & Statistical Thinking',
        topics:
          'Visual storytelling, distributions, correlation vs. causation, A/B testing intuition, and business metrics.',
      },
      {
        phase: 'Phase 03',
        duration: 'Weeks 7–9',
        title: 'Applied Machine Learning',
        topics:
          'Regression, classification, decision trees, clustering, cross-validation, and feature engineering.',
      },
      {
        phase: 'Phase 04',
        duration: 'Weeks 10–12',
        title: 'Evaluation & Portfolio Project',
        topics:
          'Model diagnostics, communicating findings to stakeholders, and completing a polished portfolio capstone.',
      },
    ],
    selectLabel: 'Enquire about Data Science',
  },
  {
    id: 'ai-ml',
    stage: 'GLOBAL ONLINE · 1:1',
    subject: 'Artificial Intelligence',
    duration: '12 weeks',
    sessions: '24 live 1:1 sessions',
    summary:
      'Clear, practical 1:1 instruction for students and professionals building real fluency in modern AI, NLP, and LLM workflows.',
    points: [
      'Core AI & neural network foundations',
      'Embeddings, NLP & transformer intuition',
      'LLMs, prompting & RAG workflows',
      'Practical AI capstone & evaluation',
    ],
    roadmap: [
      {
        phase: 'Phase 01',
        duration: 'Weeks 1–3',
        title: 'AI & Math Foundations',
        topics:
          'How modern AI systems learn, linear algebra & probability intuition, optimization, and problem framing.',
      },
      {
        phase: 'Phase 02',
        duration: 'Weeks 4–6',
        title: 'Deep Learning & NLP Basics',
        topics:
          'Neural networks, backpropagation concepts, text representations, embeddings, and transformer architecture.',
      },
      {
        phase: 'Phase 03',
        duration: 'Weeks 7–9',
        title: 'LLMs & Applied AI Workflows',
        topics:
          'Structured prompting, retrieval-augmented generation (RAG), tool use, and real-world workflow design.',
      },
      {
        phase: 'Phase 04',
        duration: 'Weeks 10–12',
        title: 'Evaluation, Ethics & Capstone',
        topics:
          'Hallucination checks, bias & responsible AI practices, benchmarking, and a live capstone demonstration.',
      },
    ],
    selectLabel: 'Enquire about AI',
  },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    id: 'concept-first',
    number: '01',
    title: 'Concept-first teaching',
    description:
      'Understanding before memorisation — every algorithm, proof, and model starts from the "why".',
  },
  {
    id: 'measurable-progress',
    number: '02',
    title: 'Measurable progress',
    description:
      'Weekly milestones, practical assignments, and clear reviews so you always see steady growth.',
  },
  {
    id: 'personal-attention',
    number: '03',
    title: 'Personal attention',
    description:
      'Live global one-on-one mentoring tailored to your timezone, syllabus, and career goals.',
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
    organization: 'Global Online 1:1 Teaching',
    description:
      'Live one-on-one courses in Statistics (Graduation & Post Graduation), Data Science, and Artificial Intelligence for learners worldwide.',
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
  '80% score guarantee with guided exam & project prep',
  'Free 30-minute trial session for any course',
  'Clear 12-week roadmap with 24 live 1:1 sessions',
  'Flexible global online timings across time zones',
  'Personalised study plan & milestone feedback',
];

export const CONTACT_INFO = {
  phoneDisplay: '+91 98188 18440',
  phoneHref: 'tel:+919818818440',
  email: 'studywalk@gmail.com',
  emailHref: 'mailto:studywalk@gmail.com',
  website: 'studywalk.com',
  location: 'Global Online · Based in India',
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
    description: 'Listing & ratings',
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
