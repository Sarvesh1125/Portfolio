import {
  Project,
  Skill,
  ExperienceItem,
  TimelineItem,
  Certification,
  StatItem
} from '../models/portfolio.models';

export const STATS_DATA: StatItem[] = [
  {
    icon: 'fa-solid fa-layer-group',
    target: 25,
    plus: '+',
    label: 'Full-Stack, AI & Cloud Tools',
    delay: '0s'
  },
  {
    icon: 'fa-solid fa-rocket',
    target: 3,
    plus: '+',
    label: 'Production & Flagship Systems',
    delay: '0.1s'
  },
  {
    icon: 'fa-solid fa-briefcase',
    target: 1,
    plus: ' Internship',
    label: 'LLM Post-Training @ Ethara AI',
    delay: '0.2s'
  },
  {
    icon: 'fa-solid fa-trophy',
    target: 5,
    plus: '+',
    label: 'Hackathon & Technical Honors',
    delay: '0.3s'
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'ethara-ai',
    company: 'Ethara AI',
    role: 'LLM Post Training Intern',
    period: '6 February 2026 – 12 May 2026',
    type: 'Internship',
    location: 'Remote / Industry Track',
    summary:
      'Supported LLM post-training workflows across dataset curation, alignment quality checks, and structured model evaluation.',
    highlights: [
      'Supported LLM post-training workflows including structured data preparation, curation, and quality filtering.',
      'Executed model evaluation pipelines to benchmark response accuracy, reasoning consistency, and safety alignment.',
      'Collaborated on iterative feedback loops supporting LLMOps and post-training dataset improvements.'
    ],
    stack: ['LLM Post-Training', 'Data Preparation', 'Model Evaluation', 'LLMOps', 'Python']
  }
];

export const SKILLS_DATA: Skill[] = [
  // Frontend
  {
    name: 'React.js & Next.js',
    category: 'frontend',
    categoryLabel: 'Frontend',
    iconClass: 'fa-brands fa-react',
    iconColor: '#61dafb',
    proficiency: 92,
    level: 'Advanced',
    description: 'End-to-end SPA & SSR architectures, component libraries, and Figma-to-production UI'
  },
  {
    name: 'TypeScript & JavaScript (ES6+)',
    category: 'frontend',
    categoryLabel: 'Frontend',
    iconClass: 'fa-brands fa-js',
    iconColor: '#f7df1e',
    proficiency: 92,
    level: 'Advanced',
    description: 'Strict type safety across full-stack React, Next.js, Node.js, and Angular apps'
  },
  {
    name: 'HTML5, CSS3 & Tailwind CSS',
    category: 'frontend',
    categoryLabel: 'Frontend',
    iconClass: 'fa-brands fa-html5',
    iconColor: '#38bdf8',
    proficiency: 94,
    level: 'Advanced',
    description: 'Mobile-first responsive design, accessible UI patterns, and custom design systems'
  },
  {
    name: 'Angular (Standalone & Signals)',
    category: 'frontend',
    categoryLabel: 'Frontend',
    iconClass: 'fa-brands fa-angular',
    iconColor: '#dd0031',
    proficiency: 86,
    level: 'Proficient',
    description: 'Reactive signals, standalone components, service architecture, and interactive UI'
  },

  // Mobile
  {
    name: 'Flutter & Android Development',
    category: 'mobile',
    categoryLabel: 'Mobile',
    iconClass: 'fa-solid fa-mobile-screen-button',
    iconColor: '#54c5f8',
    proficiency: 82,
    level: 'Proficient',
    description: 'Cross-platform Android & iOS mobile apps with responsive native-feel interfaces'
  },

  // Backend
  {
    name: 'Node.js & Express.js',
    category: 'backend',
    categoryLabel: 'Backend & APIs',
    iconClass: 'fa-brands fa-node-js',
    iconColor: '#68a063',
    proficiency: 90,
    level: 'Advanced',
    description: 'Scalable REST APIs, multi-role auth, notification pipelines, and production services'
  },
  {
    name: 'FastAPI & Python',
    category: 'backend',
    categoryLabel: 'Backend & APIs',
    iconClass: 'fa-brands fa-python',
    iconColor: '#3776ab',
    proficiency: 88,
    level: 'Advanced',
    description: 'High-throughput ML/LLM inference microservices, clean REST endpoints, and validation'
  },
  {
    name: 'System Design & Scalable Architecture',
    category: 'backend',
    categoryLabel: 'Backend & APIs',
    iconClass: 'fa-solid fa-sitemap',
    iconColor: '#00f2fe',
    proficiency: 86,
    level: 'Proficient',
    description: 'Full product lifecycle ownership, secure API boundaries, and performance optimization'
  },

  // AI & LLM
  {
    name: 'Generative AI & Gemini AI APIs',
    category: 'ai',
    categoryLabel: 'AI & LLM',
    iconClass: 'fa-solid fa-wand-magic-sparkles',
    iconColor: '#a855f7',
    proficiency: 90,
    level: 'Advanced',
    description: 'Prompt pipelines, AI-powered recovery recommendations, quiz generation & Vibe Coding'
  },
  {
    name: 'LLMOps, Post-Training & Evaluation',
    category: 'ai',
    categoryLabel: 'AI & LLM',
    iconClass: 'fa-solid fa-brain',
    iconColor: '#ec4899',
    proficiency: 88,
    level: 'Advanced',
    description: 'Dataset preparation, LLM evaluation loops, and explainable ML (LightGBM + SHAP)'
  },

  // Databases
  {
    name: 'PostgreSQL, Drizzle ORM & Neon',
    category: 'databases',
    categoryLabel: 'Databases',
    iconClass: 'fa-solid fa-database',
    iconColor: '#336791',
    proficiency: 90,
    level: 'Advanced',
    description: 'Serverless PostgreSQL schemas, type-safe Drizzle queries, and multi-role DBMS design'
  },
  {
    name: 'DBMS & MongoDB',
    category: 'databases',
    categoryLabel: 'Databases',
    iconClass: 'fa-solid fa-leaf',
    iconColor: '#47a248',
    proficiency: 84,
    level: 'Proficient',
    description: 'Relational normalization, indexing, privacy-focused storage, and MongoDB documents'
  },

  // Cloud & DevOps
  {
    name: 'AWS (EC2, Lambda, S3)',
    category: 'cloud',
    categoryLabel: 'Cloud & DevOps',
    iconClass: 'fa-brands fa-aws',
    iconColor: '#ff9900',
    proficiency: 84,
    level: 'Proficient',
    description: 'Cloud compute, serverless Lambda functions, S3 media pipelines, and cloud security'
  },
  {
    name: 'Deployment Pipelines & Cloud Security',
    category: 'cloud',
    categoryLabel: 'Cloud & DevOps',
    iconClass: 'fa-solid fa-cloud-arrow-up',
    iconColor: '#38bdf8',
    proficiency: 85,
    level: 'Proficient',
    description: 'End-to-end production shipping, CI/CD workflows, and security-first API design'
  },

  // UI/UX & Tools
  {
    name: 'Figma, Canva & Accessible UI',
    category: 'tools',
    categoryLabel: 'UI/UX & Tools',
    iconClass: 'fa-brands fa-figma',
    iconColor: '#f24e1e',
    proficiency: 86,
    level: 'Proficient',
    description: 'Collaborating with UX designers on Figma prototypes and accessible component libraries'
  },
  {
    name: 'Git, GitHub, Replit & Analytics',
    category: 'tools',
    categoryLabel: 'UI/UX & Tools',
    iconClass: 'fa-brands fa-git-alt',
    iconColor: '#f05032',
    proficiency: 90,
    level: 'Advanced',
    description: 'Git workflows, Replit rapid prototyping, Google Analytics & Google Search Console'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'geneguard',
    title: 'GeneGuard',
    subtitle: 'Production AI Health & Hereditary Risk Platform',
    category: 'ai-fullstack',
    categoryLabel: 'AI & Full-Stack (Production)',
    badge: 'Shipped & Live',
    bannerIcon: 'fa-solid fa-dna',
    bannerClass: 'project-banner-geneguard',
    tags: ['React', 'TypeScript', 'Node.js', 'Express.js', 'FastAPI', 'PostgreSQL', 'LightGBM', 'SHAP', 'Drizzle ORM'],
    description:
      'Production-deployed AI health platform featuring multi-generational medical tree creation, LightGBM + SHAP explainable hereditary disease risk prediction, and PDF + QR Digital Health Passports.',
    highlights: [
      'LightGBM prediction engine with SHAP explainability via FastAPI + Node.js REST APIs',
      'PDF + QR Digital Health Passport generation, multilingual UI & privacy-focused Neon PostgreSQL storage'
    ],
    githubUrl: 'https://github.com/Sarvesh1125',
    demoType: 'geneguard',
    overview:
      'Led full-stack architecture for a production-deployed AI health platform serving real user traffic. Built end-to-end across a mobile-first React + TypeScript frontend, Node.js + Express.js gateway, FastAPI ML inference service, and Neon Serverless PostgreSQL managed with Drizzle ORM.',
    architecture:
      'Decoupled React/TypeScript SPA communicating with Node.js + Express.js API services and a dedicated Python FastAPI microservice running LightGBM risk inference + SHAP feature attribution. Collaborated directly with a UX designer on Figma prototypes to ship accessible, multilingual components.',
    features: [
      'Multi-generational family medical tree builder and hereditary disease risk assessment',
      'LightGBM-based AI risk scoring paired with transparent SHAP feature explainability',
      'One-click PDF + QR Digital Health Passport generation for portable medical records',
      'Multilingual accessibility and privacy-first schema design on Neon Serverless PostgreSQL'
    ],
    metrics: [
      { label: 'Deployment', value: 'Production' },
      { label: 'AI Stack', value: 'LightGBM + SHAP' },
      { label: 'Database', value: 'Neon + Drizzle' }
    ]
  },
  {
    id: 'supplyguard',
    title: 'SecureSupply AI (SupplyGuard)',
    subtitle: 'Real-Time Supply Chain Intelligence Platform',
    category: 'ai-fullstack',
    categoryLabel: 'AI & Full-Stack',
    badge: 'Gemini AI Powered',
    badgeClass: 'system-badge',
    bannerIcon: 'fa-solid fa-network-wired',
    bannerClass: 'project-banner-supplyguard',
    tags: ['React', 'TypeScript', 'Node.js', 'Express.js', 'FastAPI', 'PostgreSQL', 'Gemini AI', 'Neon Serverless'],
    description:
      'Real-time supply chain intelligence platform featuring interactive ripple-effect disruption simulations, revenue risk analysis, and Gemini AI-powered recovery strategy recommendations.',
    highlights: [
      'Gemini AI prompt pipeline & API layer generating actionable recovery playbooks end-to-end',
      'Interactive ripple-effect simulation dashboard monitoring global supply chain revenue risk'
    ],
    githubUrl: 'https://github.com/Sarvesh1125',
    demoType: 'supplyguard',
    overview:
      'Architected and built the complete full stack for an enterprise supply chain intelligence platform. Enables operations teams to simulate upstream disruptions, visualize cascading ripple effects across tiers, quantify revenue exposure, and act on AI-synthesized recovery plans.',
    architecture:
      'React + TypeScript real-time visualization frontend backed by Node.js + Express.js orchestration, Python FastAPI analytics, Neon Serverless PostgreSQL persistence, and an engineered Gemini AI prompt + response-parsing pipeline.',
    features: [
      'Interactive ripple-effect graph & disruption simulation across multi-tier suppliers',
      'Gemini AI (LLM) recovery strategy engine with structured prompt engineering',
      'Revenue risk quantification and real-time disruption alert telemetry',
      'Scalable, security-hardened REST APIs and full-stack data pipelines'
    ],
    metrics: [
      { label: 'LLM Engine', value: 'Gemini AI' },
      { label: 'Simulation', value: 'Ripple-Effect' },
      { label: 'Backend', value: 'Node + FastAPI' }
    ]
  },
  {
    id: 'edtech-mvp',
    title: 'EdTech MVP Concept',
    subtitle: 'Cloud-Backed Multi-Role Learning & AI Quiz Platform',
    category: 'cloud-web',
    categoryLabel: 'Cloud & Next.js',
    badge: 'Next.js + AWS S3',
    bannerIcon: 'fa-solid fa-graduation-cap',
    bannerClass: 'project-banner-edtech',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS S3', 'Generative AI', 'LLM Eval'],
    description:
      'Server-side rendered Next.js EdTech MVP with multi-role RBAC (student, instructor, admin), AWS S3 media storage, real-time notifications, and AI quiz generation with LLM evaluation loops.',
    highlights: [
      'AWS S3 media pipeline + Generative AI quiz builder with automated LLM evaluation loops',
      'Real-time notification engine and scalable DBMS schema supporting multi-role access'
    ],
    githubUrl: 'https://github.com/Sarvesh1125',
    demoType: 'edtech',
    overview:
      'Designed and prototyped an end-to-end EdTech platform MVP leveraging Next.js server-side rendering for fast initial loads and SEO, user authentication, structured course delivery APIs in Node.js, and cloud media storage on AWS S3.',
    architecture:
      'Next.js SSR frontend paired with Node.js REST APIs, PostgreSQL multi-role relational schema (student/instructor/admin), AWS S3 bucket asset pipelines, and a Generative AI quiz generator validated through LLM evaluation loops.',
    features: [
      'Server-side rendered course catalog and role-aware dashboards (Student / Instructor / Admin)',
      'AWS S3 integration for scalable course media upload and delivery',
      'AI-powered quiz generation feature gated by automated LLM evaluation loops',
      'Real-time notification system backed by scalable PostgreSQL schema'
    ],
    metrics: [
      { label: 'Rendering', value: 'Next.js SSR' },
      { label: 'Cloud Storage', value: 'AWS S3' },
      { label: 'Access Control', value: '3-Role RBAC' }
    ]
  },
  {
    id: 'sarvesh-portfolio',
    title: 'Sarvesh.dev Interactive Platform',
    subtitle: 'Host-Ready Portfolio with Live GitHub & Email APIs',
    category: 'platform',
    categoryLabel: 'Interactive Platform',
    badge: 'Live Platform',
    bannerIcon: 'fa-solid fa-terminal',
    bannerClass: 'project-banner-portfolio',
    tags: ['Angular 22', 'TypeScript', 'Signals', 'GitHub REST API', 'FormSubmit AJAX', 'Print-to-PDF CV'],
    description:
      'Full-functional engineering portfolio featuring live GitHub repository sync, real AJAX email dispatch, interactive simulators for GeneGuard/SupplyGuard/EdTech, CLI shell, and ATS Print-to-PDF CV.',
    highlights: [
      'Real-time GitHub API sync for Sarvesh1125 + production AJAX email configuration',
      'Interactive in-browser simulators for flagship projects and ATS-ready PDF CV export'
    ],
    githubUrl: 'https://github.com/Sarvesh1125',
    liveUrl: '#home',
    overview:
      'Engineered to go beyond static resume sites: integrates real-time GitHub profile and repository telemetry, production-ready AJAX email delivery, deep-linkable project case studies with interactive simulators, a keyboard-navigable CLI terminal, and an ATS-clean Print-to-PDF resume viewer.',
    architecture:
      'Built with Angular 22 standalone components, Signal-driven reactivity, modular HttpClient services with localStorage caching, 60fps Canvas constellation physics, and host-ready Vercel/Netlify SPA configurations.',
    features: [
      'Live GitHub REST API integration with 15-minute localStorage cache and refresh control',
      'Zero-backend production AJAX email delivery with spam honeypot & fallback support',
      'Interactive simulators for GeneGuard, SecureSupply AI, and EdTech MVP inside project modals',
      'ATS-friendly Resume modal with dedicated @media print stylesheet for crisp PDF export'
    ],
    metrics: [
      { label: 'Framework', value: 'Angular 22' },
      { label: 'APIs', value: 'GitHub + Email' },
      { label: 'Hosting', value: 'SPA Ready' }
    ]
  }
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    period: '6 Feb 2026 – 12 May 2026',
    title: 'LLM Post Training Intern',
    institution: 'Ethara AI',
    description:
      'Supported LLM post-training workflows in a production AI environment, contributing to dataset preparation, quality curation, and structured model evaluation pipelines.',
    tags: ['LLM Post-Training', 'Data Preparation', 'Model Evaluation', 'LLMOps'],
    icon: 'fa-solid fa-briefcase',
    side: 'left',
    badge: 'Internship'
  },
  {
    period: '2024 – 2028',
    title: 'B.Tech. Computer Science and Engineering',
    institution: 'Sanjivani University, Kopargaon',
    description:
      'Pursuing Bachelor of Technology in CSE while shipping full-stack production web platforms, AI/LLM applications, cloud-backed MVPs, and competing in national hackathons.',
    tags: ['Full-Stack Systems', 'DBMS & SQL', 'AI & ML', 'Cloud Computing'],
    icon: 'fa-solid fa-graduation-cap',
    side: 'right',
    badge: 'Degree'
  },
  {
    period: 'Completed till 2024',
    title: 'Completed Education till 12th',
    institution: 'Higher Secondary Education (HSC)',
    description:
      'Completed schooling and higher secondary education up to 12th standard, building strong analytical foundations in Mathematics, Science, and problem solving before entering B.Tech. Computer Science and Engineering.',
    tags: ['12th Standard (HSC)', 'Mathematics & Science', 'Academic Foundation'],
    icon: 'fa-solid fa-school',
    side: 'left',
    badge: 'Completed'
  }
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'cert-sih',
    title: 'Smart India Hackathon (SIH) — Phase 2 Shortlisted',
    issuer: 'Inter-College SIH Selection Panel',
    date: 'Phase 2 Shortlist',
    icon: 'fa-solid fa-trophy',
    skills: ['System Architecture', 'Rapid MVP Delivery', 'Full-Stack Engineering', 'Team Pitching']
  },
  {
    id: 'cert-mongodb',
    title: 'MongoDB Certification',
    issuer: 'MongoDB University / Certified Credential',
    date: 'Database Track',
    icon: 'fa-solid fa-leaf',
    skills: ['NoSQL Modeling', 'Document Schemas', 'Query Optimization', 'Data Pipelines']
  },
  {
    id: 'cert-nasscom',
    title: 'Digital 101 Journey',
    issuer: 'FutureSkills Prime (NASSCOM)',
    date: 'Industry Credential',
    icon: 'fa-solid fa-certificate',
    skills: ['Cloud Computing', 'Emerging Tech', 'AI Foundations', 'Digital Systems']
  },
  {
    id: 'cert-nptel',
    title: 'NPTEL — Introduction to Python Programming',
    issuer: 'NPTEL / IIT Academic Certification',
    date: 'Academic Credential',
    icon: 'fa-solid fa-award',
    skills: ['Python', 'Algorithmic Logic', 'Data Structures', 'Problem Solving']
  },
  {
    id: 'cert-conf',
    title: 'National-Level Conference & Technical Workshop',
    issuer: 'National Technical Symposium',
    date: 'Conference & Workshop',
    icon: 'fa-solid fa-microphone-lines',
    skills: ['Technical Presentation', 'Applied Research', 'Hands-on Prototyping']
  }
];
