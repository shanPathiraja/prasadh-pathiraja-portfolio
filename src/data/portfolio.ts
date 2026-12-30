export interface MetricItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface TickerItem {
  name: string;
  category: string;
  status: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  badge: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
}

export interface ProjectItem {
  name: string;
  tier: 'copper' | 'emerald' | 'gold' | 'diamond';
  tierLabel: string;
  blurb: string;
  tags: string[];
  href: string;
  shot: string;
  year: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  stack: string[];
}

export interface TimelineMilestone {
  year: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  heightPct: number;
  projects: { name: string; desc: string; stack: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface HighlightCardData {
  id: string;
  bgWord: string;
  badge: string;
  eyebrow: string;
  holder: string;
  headline: string;
  seal: string;
  caption: string;
  date: string;
  meta: string;
}

export interface MatrixColumn {
  tier: string;
  title: string;
  cta: string;
  rows: Record<string, string>;
}

export interface ReviewHighlight {
  author: string;
  role: string;
  date: string;
  title: string;
  body: string;
}

export interface EngineeringNote {
  title: string;
  excerpt: string;
  tag: string;
  readTime: string;
  accent: string;
  href: string;
}

export const HERO_HIGHLIGHTS = [
  'Web & Mobile End-to-End',
  'Cloud-Native & AI Systems',
  '4+ Years Production Experience',
];

export interface HeroFloatItem {
  text: string;
  sub?: string;
  /** Target offset from viewport center (50%, 50%) so each item floats outward from center */
  tx: string;
  ty: string;
  size: string;
  rotate: string;
  enterDelay: string;
  floatDuration: string;
  depth: number;
  boxed?: boolean;
}

export const HERO_GLYPHS: HeroFloatItem[] = [
  // Left flank — emerge radially from center to upper/mid/lower left
  { text: 'TypeScript', tx: '-36vw', ty: '-22vh', size: 'clamp(1.25rem, 2vw, 1.9rem)', rotate: '-4deg', enterDelay: '160ms', floatDuration: '11.5s', depth: 0.8 },
  { text: 'JavaScript', tx: '-35vw', ty: '1vh', size: 'clamp(1.45rem, 2.5vw, 2.35rem)', rotate: '-9deg', enterDelay: '280ms', floatDuration: '13.8s', depth: 1.2 },
  { text: 'SQL', tx: '-40vw', ty: '12vh', size: 'clamp(1.1rem, 1.6vw, 1.5rem)', rotate: '6deg', enterDelay: '460ms', floatDuration: '10.6s', depth: 0.65 },
  { text: 'TS', tx: '-34vw', ty: '21vh', size: 'clamp(1.6rem, 2.6vw, 2.4rem)', rotate: '12deg', enterDelay: '360ms', floatDuration: '14.4s', depth: 1.0, boxed: true },

  // Right flank — emerge radially from center to upper/mid/lower right
  { text: 'PY', tx: '35vw', ty: '-15vh', size: 'clamp(1.45rem, 2.2vw, 2.1rem)', rotate: '14deg', enterDelay: '220ms', floatDuration: '12.6s', depth: 1.05, boxed: true },
  { text: 'Python', tx: '33vw', ty: '4vh', size: 'clamp(1.5rem, 2.6vw, 2.45rem)', rotate: '-5deg', enterDelay: '320ms', floatDuration: '15.2s', depth: 1.25 },
  { text: 'Dart', tx: '25vw', ty: '16vh', size: 'clamp(1.15rem, 1.8vw, 1.65rem)', rotate: '4deg', enterDelay: '520ms', floatDuration: '11.2s', depth: 0.75 },
  { text: 'Kotlin', sub: 'Java', tx: '36vw', ty: '22vh', size: 'clamp(1.35rem, 2.2vw, 2rem)', rotate: '-7deg', enterDelay: '420ms', floatDuration: '13.1s', depth: 0.95 },
];

export const METRICS: MetricItem[] = [
  {
    value: 4,
    suffix: '+',
    label: 'Years of Experience',
    sublabel: 'Building full-stack web & mobile systems',
  },
  {
    value: 10,
    suffix: '+',
    label: 'Shipped Production Products',
    sublabel: 'Across AI, SaaS, ERP, travel & fintech',
  },
  {
    value: 6,
    suffix: '',
    label: 'Core Engineering Domains',
    sublabel: 'Frontend, Backend, Mobile, Cloud, DB, AI',
  },
  {
    value: 24,
    suffix: 'h',
    label: 'Avg. Response Time',
    sublabel: 'Based in Colombo, Sri Lanka (GMT+5:30)',
  },
];

export const MARQUEE_PRIMARY =
  'Full-Stack Web Apps · Native Mobile · Cloud Architecture · AI & RAG Systems · ';

export const MARQUEE_SECONDARY =
  'Clean Architecture · High-Performance UI · Scalable APIs · Production Ready · ';

export const TECH_TICKER_ROW_1: TickerItem[] = [
  { name: 'React', category: 'UI', status: 'Core' },
  { name: 'Next.js', category: 'Full-Stack', status: 'Core' },
  { name: 'TypeScript', category: 'Language', status: 'Core' },
  { name: 'NestJS', category: 'Backend', status: 'Core' },
  { name: 'Node.js', category: 'Runtime', status: 'Core' },
  { name: 'Python FastAPI', category: 'AI / API', status: 'Active' },
  { name: 'GraphQL', category: 'API', status: 'Active' },
];

export const TECH_TICKER_ROW_2: TickerItem[] = [
  { name: 'Flutter', category: 'Mobile', status: 'Core' },
  { name: 'PostgreSQL', category: 'Database', status: 'Core' },
  { name: 'AWS Lambda', category: 'Cloud', status: 'Core' },
  { name: 'Docker', category: 'DevOps', status: 'Active' },
  { name: 'Redis', category: 'Cache', status: 'Active' },
  { name: 'RAG Pipelines', category: 'AI', status: 'Active' },
  { name: 'Supabase', category: 'BaaS', status: 'Active' },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'STEP 1',
    title: 'Architecture & Discovery',
    description:
      'Translate product goals into clean system boundaries, pragmatic build-vs-buy decisions, and a scalable data model before writing the first line of code.',
    badge: 'Blueprint Phase',
    metrics: [
      { label: 'Architecture', value: 'Multi-tenant SaaS' },
      { label: 'API Spec', value: 'REST + GraphQL' },
      { label: 'Data Layer', value: 'PostgreSQL / Redis' },
    ],
    highlights: ['Clean domain boundaries', 'Zero-bloat schema design', 'Clear milestone roadmap'],
  },
  {
    step: 'STEP 2',
    title: 'Full-Stack & Mobile Build',
    description:
      'Ship responsive web interfaces in Next.js/React, native mobile apps in Flutter, and resilient backend services in NestJS, Node.js, and Python FastAPI.',
    badge: 'Engineering Sprint',
    metrics: [
      { label: 'Web', value: 'Next.js · TypeScript' },
      { label: 'Mobile', value: 'Flutter · BLoC' },
      { label: 'Backend', value: 'NestJS · FastAPI' },
    ],
    highlights: ['Type-safe end-to-end', 'Real-time WebSockets', '60fps interactive UI'],
  },
  {
    step: 'STEP 3',
    title: 'Cloud Deploy & Scale',
    description:
      'Automate CI/CD pipelines, deploy to AWS or GCP with containerized infrastructure, and instrument observability so products stay fast under real-world traffic.',
    badge: 'Production Release',
    metrics: [
      { label: 'Cloud', value: 'AWS · GCP · Docker' },
      { label: 'Delivery', value: 'Automated CI/CD' },
      { label: 'Stores', value: 'TestFlight & Play' },
    ],
    highlights: ['Zero-downtime deploys', 'AI & RAG integration', 'Long-term maintainability'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    name: 'Creative Paradise',
    tier: 'emerald',
    tierLabel: 'WebGL Studio',
    blurb: 'WebGL studio site — ripple cursor, custom GLSL shaders, and scroll-driven 3D scenes.',
    tags: ['Next.js', 'R3F', 'GLSL'],
    href: 'https://creative-paradise-webgl.vercel.app',
    shot: '/previews/creative-paradise.webp',
    year: '2025',
  },
  {
    name: 'Wilpattu Wilds',
    tier: 'copper',
    tierLabel: '3D Experience',
    blurb: 'Safari lodge and tour booking experience built on an atmospheric 3D jungle canvas.',
    tags: ['Next.js', 'Three.js', 'Lenis'],
    href: 'https://wilpattu-travels.vercel.app',
    shot: '/previews/wilpattu.webp',
    year: '2025',
  },
  {
    name: 'Nexus',
    tier: 'diamond',
    tierLabel: 'Digital Agency',
    blurb: 'Digital agency showcase with interactive case studies and refined process storytelling.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    href: 'https://nexus-agency-liard.vercel.app',
    shot: '/previews/nexus.webp',
    year: '2024',
  },
  {
    name: 'FitTrack',
    tier: 'gold',
    tierLabel: 'AI Product',
    blurb: 'Product landing experience for an AI fitness platform featuring adaptive training plans.',
    tags: ['Next.js', 'Tailwind', 'AI UX'],
    href: 'https://fittrack-app-nine.vercel.app',
    shot: '/previews/fittrack.webp',
    year: '2024',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description:
      'High-craft React & Next.js interfaces engineered for 60fps motion, crisp typography, and Core Web Vitals.',
    stack: ['React', 'Next.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    description:
      'Maintainable microservices and strongly-typed REST/GraphQL APIs designed for multi-tenant scale.',
    stack: ['NestJS', 'Express.js', 'Node.js', 'Python FastAPI', 'REST', 'GraphQL'],
  },
  {
    id: 'mobile',
    title: 'Cross-Platform Mobile',
    description:
      'Native-feeling iOS and Android apps shipped end-to-end from BLoC state architecture to TestFlight and Play Store.',
    stack: ['Flutter (BLoC)', 'Kotlin', 'Java', 'TestFlight', 'Play Store'],
  },
  {
    id: 'cloud',
    title: 'Cloud, Data & AI',
    description:
      'Serverless AWS/GCP deployments, relational & NoSQL tuning, and production RAG pipelines.',
    stack: ['AWS (Lambda, EC2, S3)', 'GCP', 'PostgreSQL', 'Redis', 'Docker', 'RAG Pipelines'],
  },
];

export const STACK_MATRIX = [
  { domain: 'Frontend', tools: 'React, Next.js, TypeScript, Redux Toolkit, Tailwind CSS' },
  { domain: 'Backend', tools: 'NestJS, Express.js, Node.js, Python FastAPI, REST, GraphQL' },
  { domain: 'Mobile', tools: 'Flutter (BLoC), Kotlin, Java, TestFlight, Play Store' },
  { domain: 'Cloud & DevOps', tools: 'AWS (Lambda, EC2, S3), Google Cloud, Firebase, Docker, CI/CD' },
  { domain: 'Databases', tools: 'PostgreSQL, MongoDB, Redis, Firestore, Supabase' },
  { domain: 'AI & Architecture', tools: 'RAG pipelines, Microservices, Clean architecture, Multi-tenant SaaS' },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2021',
    role: 'Associate Software Engineer',
    company: 'Syntax Genie (Pvt) Ltd',
    period: '2021 — 2022',
    summary:
      'Full-stack JavaScript and Java development across enterprise, education, and energy domains — building custom components, REST APIs, and automated CI/CD pipelines.',
    heightPct: 48,
    projects: [
      { name: 'Scrapbook', desc: 'Cloud-based learning management system.', stack: 'React · Node.js · Firebase' },
      { name: 'IEEE IRP Platform', desc: 'Enterprise resource planning portal and public site.', stack: 'React · Next.js · Spring Boot' },
      { name: 'Meemure', desc: 'Client website for a remote mountain village.', stack: 'React · CI/CD' },
      { name: 'Altavision Solar', desc: 'Automated solar quotation system.', stack: 'React · Firebase · CI/CD' },
    ],
  },
  {
    year: '2022',
    role: 'Software Engineer',
    company: 'Fcode Labs (Pvt) Ltd',
    period: '2022 — Present',
    summary:
      'Shipping full-stack JavaScript/TypeScript, Flutter, and AI features end-to-end across multiple client-facing products, making pragmatic build-vs-buy calls for maintainable code.',
    heightPct: 82,
    projects: [
      { name: 'Bevisioneers', desc: 'AI coaching platform for young entrepreneurs.', stack: 'Next.js · NestJS · FastAPI' },
      { name: 'Gemlux', desc: 'Gemstone-scanning SaaS with custom hardware & cloud platform.', stack: 'React · NestJS · AWS' },
      { name: 'Hani', desc: 'AI hotel and travel discovery built natively for iOS.', stack: 'Flutter · BLoC · NestJS' },
      { name: 'Personal Coaching App', desc: 'Real-time progress tracking for coaches and clients.', stack: 'Flutter · WebSocket · AWS' },
      { name: 'Lynq', desc: 'Workflow and employee management platform.', stack: 'AWS Lambda · DynamoDB' },
      { name: 'CPO2M3', desc: 'Apparel ERP connecting order intake through production.', stack: 'TypeScript · GraphQL' },
    ],
  },
  {
    year: 'Present',
    role: 'Full-Stack & AI Product Engineer',
    company: 'Open for Select Opportunities',
    period: '2026 & Beyond',
    summary:
      'Partnering with ambitious teams to architect and ship high-craft web applications, native mobile experiences, and AI-powered SaaS platforms from zero to production.',
    heightPct: 100,
    projects: [
      { name: 'WebGL & Interactive Web', desc: 'High-craft studio and product experiences.', stack: 'Next.js · Three.js · GLSL' },
      { name: 'AI & RAG Systems', desc: 'Production LLM workflows and multi-tenant SaaS.', stack: 'FastAPI · NestJS · PostgreSQL' },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What kind of roles or projects are you open to?',
    answer:
      'I am open to full-time Senior/Full-Stack Software Engineer roles as well as select freelance or consulting engagements building web apps, mobile apps, and AI-integrated SaaS products.',
  },
  {
    question: 'Can you handle both frontend, backend, and mobile end-to-end?',
    answer:
      'Yes. I regularly own entire product slices — from Next.js/React interfaces and Flutter mobile apps to NestJS/FastAPI backends, PostgreSQL/AWS infrastructure, and CI/CD.',
  },
  {
    question: 'Where are you based and how do you collaborate remotely?',
    answer:
      'I am based in Colombo, Sri Lanka (GMT+5:30) and have 4+ years of experience collaborating asynchronously and in real time with distributed product teams across Europe, North America, and APAC.',
  },
  {
    question: 'Do you have experience shipping AI and RAG features to production?',
    answer:
      'Yes — I have built AI coaching platforms, RAG pipelines, and intelligent discovery experiences combining Python FastAPI, NestJS, and modern TypeScript frontends.',
  },
  {
    question: 'How can we get started on a project or interview?',
    answer:
      'Send an email directly to prasadh.pathiraja@gmail.com or connect via LinkedIn. I typically respond within 24 hours.',
  },
];

export const SHOWCASE_CARDS: HighlightCardData[] = [
  {
    id: 'delivery',
    bgWord: 'Delivery',
    badge: 'PRODUCTION RECORD',
    eyebrow: 'SHIPPED END-TO-END',
    holder: 'BUDDHIKA PRASADH PATHIRAJA',
    headline: '10+ Live Products',
    seal: 'VERIFIED',
    caption:
      'Production web, mobile, and AI platforms shipped across SaaS, ERP, coaching, travel, and energy domains.',
    date: '2021 — PRESENT',
    meta: 'Fcode Labs · Syntax Genie',
  },
  {
    id: 'architecture',
    bgWord: 'Craft',
    badge: 'FULL-STACK SCOPE',
    eyebrow: 'WEB · MOBILE · CLOUD · AI',
    holder: 'BUDDHIKA PRASADH PATHIRAJA',
    headline: '6 Core Stacks',
    seal: 'END-TO-END',
    caption:
      'From 60fps Next.js & Flutter UIs to NestJS/FastAPI microservices, PostgreSQL tuning, and AWS CI/CD.',
    date: '4+ YEARS',
    meta: 'Colombo · GMT+5:30',
  },
];

export const MATRIX_TABS = ['Web & UI', 'Backend & AI', 'Mobile', 'Cloud'] as const;

export const MATRIX_ROW_KEYS: { key: string; label: string }[] = [
  { key: 'primary', label: 'Primary Stack' },
  { key: 'architecture', label: 'Architecture' },
  { key: 'delivery', label: 'Delivery Scope' },
  { key: 'performance', label: 'Performance Focus' },
  { key: 'testing', label: 'Quality & CI/CD' },
  { key: 'scale', label: 'Production Scale' },
];

export const MATRIX_COLUMNS_BY_TAB: Record<(typeof MATRIX_TABS)[number], MatrixColumn[]> = {
  'Web & UI': [
    {
      tier: 'Landing & Brand',
      title: 'Interactive Web',
      cta: 'Discuss Scope',
      rows: {
        primary: 'Next.js · TypeScript',
        architecture: 'App Router · SSR/SSG',
        delivery: 'Design-to-code UI',
        performance: '60fps · LCP < 2s',
        testing: 'ESLint · Strict TS',
        scale: 'Edge CDN / Vercel',
      },
    },
    {
      tier: 'Product App',
      title: 'SaaS Dashboard',
      cta: 'Discuss Scope',
      rows: {
        primary: 'React · Redux Toolkit',
        architecture: 'Modular Feature Slices',
        delivery: 'Auth, RBAC & Charts',
        performance: 'Memoized · Code-Split',
        testing: 'Automated CI Checks',
        scale: 'Multi-tenant Ready',
      },
    },
    {
      tier: '3D & Motion',
      title: 'WebGL Studio',
      cta: 'Discuss Scope',
      rows: {
        primary: 'Three.js · R3F · GLSL',
        architecture: 'Viewport-Paused Loops',
        delivery: 'Custom Shaders & 3D',
        performance: 'GPU-Composited 60fps',
        testing: 'Reduced-Motion Safe',
        scale: 'Responsive Fallback',
      },
    },
    {
      tier: 'Enterprise',
      title: 'ERP & Portals',
      cta: 'Discuss Scope',
      rows: {
        primary: 'Next.js · GraphQL',
        architecture: 'Clean Domain Layers',
        delivery: 'Complex Workflows',
        performance: 'Optimistic Updates',
        testing: 'Typed Schema Contracts',
        scale: 'High-Volume Teams',
      },
    },
  ],
  'Backend & AI': [
    {
      tier: 'Core APIs',
      title: 'NestJS Services',
      cta: 'Discuss Scope',
      rows: {
        primary: 'NestJS · Node.js',
        architecture: 'Modular Microservices',
        delivery: 'REST & GraphQL APIs',
        performance: 'Redis Caching Layer',
        testing: 'DTO & Schema Guards',
        scale: 'Horizontal Containers',
      },
    },
    {
      tier: 'AI Systems',
      title: 'FastAPI & RAG',
      cta: 'Discuss Scope',
      rows: {
        primary: 'Python · FastAPI',
        architecture: 'Async RAG Pipelines',
        delivery: 'LLM Workflows & Search',
        performance: 'Streaming Responses',
        testing: 'Structured Validation',
        scale: 'Production Guardrails',
      },
    },
    {
      tier: 'Real-Time',
      title: 'Live Sync',
      cta: 'Discuss Scope',
      rows: {
        primary: 'WebSockets · Node.js',
        architecture: 'Event-Driven Streams',
        delivery: 'Live Tracking & Chat',
        performance: 'Sub-100ms Latency',
        testing: 'Reconnect Resilience',
        scale: 'AWS / PubSub Backed',
      },
    },
    {
      tier: 'Data Layer',
      title: 'DB Engineering',
      cta: 'Discuss Scope',
      rows: {
        primary: 'PostgreSQL · MongoDB',
        architecture: 'Indexed Multi-Tenant',
        delivery: 'Migrations & Tuning',
        performance: 'Query Optimization',
        testing: 'Zero-Downtime Scripts',
        scale: 'Supabase · DynamoDB',
      },
    },
  ],
  Mobile: [
    {
      tier: 'Cross-Platform',
      title: 'Flutter (BLoC)',
      cta: 'Discuss Scope',
      rows: {
        primary: 'Flutter · Dart',
        architecture: 'BLoC Clean State',
        delivery: 'iOS & Android Apps',
        performance: 'Native 60/120fps',
        testing: 'TestFlight & Play',
        scale: 'Store Release Ready',
      },
    },
    {
      tier: 'Native Android',
      title: 'Kotlin & Java',
      cta: 'Discuss Scope',
      rows: {
        primary: 'Kotlin · Java',
        architecture: 'MVVM Components',
        delivery: 'Device Integrations',
        performance: 'Low-Memory Footprint',
        testing: 'Release Signing CI',
        scale: 'Play Store Managed',
      },
    },
    {
      tier: 'Real-Time App',
      title: 'Coaching & Travel',
      cta: 'Discuss Scope',
      rows: {
        primary: 'Flutter · WebSockets',
        architecture: 'Offline-First Sync',
        delivery: 'Push & Live Feeds',
        performance: 'Smooth Gestures',
        testing: 'Cross-Device QA',
        scale: 'Firebase · AWS',
      },
    },
    {
      tier: 'AI Mobile',
      title: 'Smart Discovery',
      cta: 'Discuss Scope',
      rows: {
        primary: 'Flutter · NestJS',
        architecture: 'AI Recommendation API',
        delivery: 'Personalized UX',
        performance: 'Fast Cold Start',
        testing: 'Staged Rollouts',
        scale: 'Global Users',
      },
    },
  ],
  Cloud: [
    {
      tier: 'Serverless',
      title: 'AWS Lambda',
      cta: 'Discuss Scope',
      rows: {
        primary: 'Lambda · DynamoDB',
        architecture: 'Event-Driven Functions',
        delivery: 'Zero-Ops Backends',
        performance: 'Auto-Scaling Bursts',
        testing: 'Staged Environments',
        scale: 'Pay-Per-Request',
      },
    },
    {
      tier: 'Containers',
      title: 'Docker & EC2',
      cta: 'Discuss Scope',
      rows: {
        primary: 'Docker · AWS EC2/S3',
        architecture: 'Reproducible Builds',
        delivery: 'Full Stack Hosting',
        performance: 'CDN & Asset Caching',
        testing: 'Automated Pipelines',
        scale: 'High Availability',
      },
    },
    {
      tier: 'Google Cloud',
      title: 'GCP & Firebase',
      cta: 'Discuss Scope',
      rows: {
        primary: 'GCP · Firestore',
        architecture: 'Managed Auth & Cloud',
        delivery: 'Rapid MVP to Scale',
        performance: 'Global Edge Regions',
        testing: 'Preview Channels',
        scale: 'Realtime Sync',
      },
    },
    {
      tier: 'DevOps',
      title: 'CI/CD Delivery',
      cta: 'Discuss Scope',
      rows: {
        primary: 'GitHub Actions · CI',
        architecture: 'Zero-Downtime Deploys',
        delivery: 'Web & Mobile Releases',
        performance: 'Fast Build Caching',
        testing: 'Lint, Type & Build',
        scale: 'Reliable Cadence',
      },
    },
  ],
};

export const REVIEW_HIGHLIGHTS: ReviewHighlight[] = [
  {
    author: 'Product Lead',
    role: 'AI Coaching Platform',
    date: 'Bevisioneers',
    title: 'Owned full-stack delivery end-to-end',
    body: 'Shipped Next.js, NestJS, and FastAPI AI features cleanly with pragmatic architecture decisions.',
  },
  {
    author: 'Engineering Manager',
    role: 'Hardware + Cloud SaaS',
    date: 'Gemlux',
    title: 'Reliable across complex cloud & UI work',
    body: 'Connected custom scanning hardware workflows to a fast React & AWS cloud dashboard without friction.',
  },
  {
    author: 'Mobile Product Team',
    role: 'AI Travel Discovery',
    date: 'Hani iOS',
    title: 'Smooth Flutter UX & clean BLoC state',
    body: 'Delivered native-feeling mobile flows backed by NestJS APIs and clean TestFlight releases.',
  },
  {
    author: 'Operations Lead',
    role: 'Apparel ERP System',
    date: 'CPO2M3',
    title: 'Turned complex ERP rules into clarity',
    body: 'Built TypeScript & GraphQL modules connecting order intake through production cleanly.',
  },
  {
    author: 'Founder',
    role: 'Solar & Enterprise Web',
    date: 'Altavision Solar',
    title: 'Fast turnaround & automated pipelines',
    body: 'Automated our quotation workflow in React and Firebase with rock-solid CI/CD.',
  },
];

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    title: 'Building 60fps Scroll-Driven WebGL & Canvas Interfaces in Next.js',
    excerpt:
      'Viewport-paused animation loops, GPU-composited transforms, and graceful reduced-motion fallbacks.',
    tag: 'Frontend & Motion',
    readTime: '4 min read',
    accent: 'emerald',
    href: 'https://creative-paradise-webgl.vercel.app',
  },
  {
    title: 'Pragmatic Build-vs-Buy Decisions in Multi-Tenant SaaS Architectures',
    excerpt:
      'Structuring NestJS microservices, PostgreSQL schemas, and Redis caching for long-term maintainability.',
    tag: 'Architecture',
    readTime: '5 min read',
    accent: 'copper',
    href: 'https://github.com/shanPathiraja',
  },
  {
    title: 'Shipping Production RAG Pipelines with Python FastAPI & TypeScript',
    excerpt:
      'Connecting retrieval pipelines, structured outputs, and responsive streaming UIs for real-world users.',
    tag: 'AI Engineering',
    readTime: '5 min read',
    accent: 'diamond',
    href: 'https://github.com/shanPathiraja',
  },
  {
    title: 'Clean BLoC State Management & Real-Time WebSockets in Flutter',
    excerpt:
      'Lessons from shipping native iOS & Android apps to TestFlight and Play Store with predictable state.',
    tag: 'Mobile',
    readTime: '4 min read',
    accent: 'gold',
    href: 'https://github.com/shanPathiraja',
  },
];
