export const PROJECT_LINKS = {
  liveApp: 'https://pathforge-ai-2uxf.onrender.com/',
  github: 'https://github.com/abishajustinjose04-ctrl/PathForge-AI.git',
  portfolio: 'https://abisha-portfolio-woad.vercel.app/',
  githubProfile: 'https://github.com/abishajustinjose04-ctrl',
  linkedin: 'https://linkedin.com/in/abisha-j04',
  email: 'abishajustinjose04@gmail.com',
} as const;

export const MEDIA_ASSETS = {
  heroStudent: '/src/assets/images/hero_student_laptop_1797921879934.jpg',
  editorialDesk: '/src/assets/images/editorial_study_planning_1797921878444.jpg',
  demoVideo: '/assets/aistudio/e006cfb2-18ea-45ea-8a74-a69d411626c4_53baaecc.mp4',
  signInScreen: '/assets/aistudio/1_6a6df1d5.png',
} as const;

export interface NavItem {
  id: string;
  label: string;
  inTopBar?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About', inTopBar: true },
  { id: 'problem', label: 'Problem' },
  { id: 'solution', label: 'Solution' },
  { id: 'how-it-works', label: 'Journey', inTopBar: true },
  { id: 'modules', label: 'Modules', inTopBar: true },
  { id: 'technology', label: 'Technology' },
  { id: 'demo', label: 'Demo', inTopBar: true },
  { id: 'future-scope', label: 'Future Scope' },
  { id: 'developer', label: 'Developer', inTopBar: true },
  { id: 'contact', label: 'Contact' },
];

export interface StudentChallenge {
  number: string;
  title: string;
  description: string;
  impact: string;
}

export const STUDENT_CHALLENGES: StudentChallenge[] = [
  {
    number: '01',
    title: 'Unclear Academic Progress',
    description:
      'Marks and attendance often sit in scattered sheets, making it hard to see what is going well and where steady effort is needed.',
    impact: 'Hard to track true readiness across terms',
  },
  {
    number: '02',
    title: 'Unrecognized Strengths & Gaps',
    description:
      'Students regularly underestimate what they already do well while missing specific areas that quietly hold them back.',
    impact: 'Self-awareness lags behind potential',
  },
  {
    number: '03',
    title: 'Career Direction Confusion',
    description:
      'Choosing among dozens of roles and specializations feels overwhelming without clear comparisons grounded in real skills.',
    impact: 'Decisions driven by trends, not fit',
  },
  {
    number: '04',
    title: 'Hidden Skill Gaps',
    description:
      'Knowing a dream job title rarely tells a first-year student which practical tools, foundations, or projects to learn next.',
    impact: 'Uncertainty on what to prioritize',
  },
  {
    number: '05',
    title: 'Unstructured Learning Plans',
    description:
      'Random tutorials and saved bookmarks rarely add up to a clear, step-by-step plan that builds confidence over time.',
    impact: 'Lost momentum mid-semester',
  },
  {
    number: '06',
    title: 'Resume Preparation Hurdles',
    description:
      'Translating coursework, labs, and small projects into concise, structured resume points is daunting when starting out.',
    impact: 'Strong work undersold on paper',
  },
  {
    number: '07',
    title: 'Admission Uncertainty',
    description:
      'Tracking program questions, eligibility details, documents, and deadlines creates unnecessary stress during applications.',
    impact: 'Scattered checklists and missed details',
  },
  {
    number: '08',
    title: 'Interview Readiness Pressure',
    description:
      'Without calm practice and structured feedback, students struggle to explain their thinking clearly under interview pressure.',
    impact: 'Confidence drops when it matters most',
  },
];

export interface SolutionStage {
  index: string;
  title: string;
  summary: string;
  connectedModules: string;
}

export const SOLUTION_FLOW: SolutionStage[] = [
  {
    index: '01',
    title: 'Academic Learning',
    summary: 'View attendance, internal marks, and assignment trends in one clear workspace.',
    connectedModules: 'Dashboard · Performance Analysis',
  },
  {
    index: '02',
    title: 'Self-Understanding',
    summary: 'Organize student profiles and evaluate resume strengths alongside missing skills.',
    connectedModules: 'Student Management · Resume Analyzer',
  },
  {
    index: '03',
    title: 'Career Exploration',
    summary: 'Compare career directions transparently and test hypothetical "What-If" scenarios.',
    connectedModules: 'Career Recommendation · Career Trust & Simulation',
  },
  {
    index: '04',
    title: 'Skill Development',
    summary: 'Follow structured learning stages and practical milestones aligned to your goals.',
    connectedModules: 'Learning Roadmap',
  },
  {
    index: '05',
    title: 'Professional Preparation',
    summary: 'Organize admission planning checklists and practice structured interview responses.',
    connectedModules: 'Admission Assistant · Interview Coach',
  },
];

export interface JourneyArea {
  number: string;
  title: string;
  shortDesc: string;
  moduleRefId: string;
}

export const JOURNEY_AREAS: JourneyArea[] = [
  {
    number: '01',
    title: 'Student Registration & Profile Setup',
    shortDesc: 'Sign in securely with Google via Firebase Authentication to access an isolated workspace.',
    moduleRefId: 'student-management',
  },
  {
    number: '02',
    title: 'Dashboard & Student Overview',
    shortDesc: 'See active profiles, readiness indicators, and launch any module independently.',
    moduleRefId: 'dashboard',
  },
  {
    number: '03',
    title: 'Academic Performance Understanding',
    shortDesc: 'Explore weighted academic indicators based on attendance, internal exams, and assignments.',
    moduleRefId: 'performance-analysis',
  },
  {
    number: '04',
    title: 'Resume & Skill Evaluation',
    shortDesc: 'Upload a digital PDF or DOCX resume to uncover strengths, gaps, and phrasing ideas.',
    moduleRefId: 'resume-analyzer',
  },
  {
    number: '05',
    title: 'Career Exploration & Recommendation',
    shortDesc: 'Review weighted role compatibility scores paired with clear explanations.',
    moduleRefId: 'career-recommendation',
  },
  {
    number: '06',
    title: 'Learning & Skill Development Planning',
    shortDesc: 'Break target roles into structured learning stages with trackable local milestones.',
    moduleRefId: 'learning-roadmap',
  },
  {
    number: '07',
    title: 'Admission Assistance',
    shortDesc: 'Ask advisory planning questions and keep application documents organized in one checklist.',
    moduleRefId: 'admission-assistant',
  },
  {
    number: '08',
    title: 'Interview Preparation',
    shortDesc: 'Draft answers to role-specific questions and review structured evaluation feedback.',
    moduleRefId: 'interview-coach',
  },
  {
    number: '09',
    title: 'Career Trust & Simulation',
    shortDesc: 'Log self-declared skill claims with evidence links and run interactive What-If fit checks.',
    moduleRefId: 'career-trust',
  },
];

export interface ModuleInfo {
  id: string;
  number: string;
  name: string;
  category: string;
  purpose: string;
  description: string;
  highlights: string[];
  formulaNote?: string;
  screenshot: string;
  screenshotAlt: string;
  captureType: 'walkthrough' | 'live';
  captureNote: string;
}

export const MODULES: ModuleInfo[] = [
  {
    id: 'dashboard',
    number: '01',
    name: 'Dashboard',
    category: 'Workspace Overview',
    purpose: 'Central location for students to access and view their platform experience.',
    description:
      'The landing hub inside PathForge AI brings together active student context, academic readiness indicators, recent activity, and direct links to every tool in one calm sidebar layout.',
    highlights: [
      'Cohort readiness metrics and active student selector',
      'Direct one-click navigation to all eight companion modules',
      'Clear visual snapshot of academic performance trends',
    ],
    screenshot: '/assets/aistudio/2_14987f88.png',
    screenshotAlt: 'PathForge AI Academic & Career Readiness Dashboard walkthrough screenshot',
    captureType: 'walkthrough',
    captureNote: 'Product Walkthrough Reference · Illustrative Sample Student Data',
  },
  {
    id: 'student-management',
    number: '02',
    name: 'Student Management',
    category: 'Workspace Profiles',
    purpose: 'Student-related information and profile management across the platform.',
    description:
      'Create, search, filter, and switch between structured student profiles capturing academic stage, major, skills, interests, and target career goals stored per signed-in account in Cloud Firestore.',
    highlights: [
      'Create, edit, search, and filter student records easily',
      'Track academic stage, skills, interests, and target role',
      'Account-isolated profiles synced with Firebase Cloud Firestore',
    ],
    screenshot: '/assets/aistudio/3_bb01902a.png',
    screenshotAlt: 'PathForge AI Student Management module walkthrough screenshot',
    captureType: 'walkthrough',
    captureNote: 'Product Walkthrough Reference · Illustrative Sample Student Data',
  },
  {
    id: 'performance-analysis',
    number: '03',
    name: 'Performance Analysis',
    category: 'Academic Clarity',
    purpose: 'Helps students understand their academic performance and progress.',
    description:
      'Replaces guesswork with a transparent, rule-based readiness calculation paired with term-by-term visual momentum charts and clear factor breakdowns.',
    highlights: [
      'Transparent formula without black-box predictions',
      'Term-by-term attendance and performance trend visualization',
      'Targeted study reflections powered by Google Gemini API',
    ],
    formulaNote: 'API = (0.30 × Attendance) + (0.40 × Internal Marks) + (0.30 × Assignments)',
    screenshot: '/assets/aistudio/4_4ac47bdc.png',
    screenshotAlt: 'PathForge AI Performance Analysis module walkthrough screenshot',
    captureType: 'walkthrough',
    captureNote: 'Product Walkthrough Reference · Illustrative Sample Student Data',
  },
  {
    id: 'resume-analyzer',
    number: '04',
    name: 'Resume Analyzer',
    category: 'Document Evaluation',
    purpose: 'Resume evaluation and structured professional preparation.',
    description:
      'Accepts text-based digital PDF and DOCX resumes, parses the document text on the server, and organizes Gemini-assisted feedback into verified strengths, missing skills, and tailored phrasing suggestions.',
    highlights: [
      'Built for text-based digital PDF and DOCX documents',
      'Highlights extracted skills, strengths, and underrepresented areas',
      'Provides clearer, impact-focused phrasing suggestions',
    ],
    screenshot: '/assets/aistudio/5_05065021.png',
    screenshotAlt: 'PathForge AI AI Resume Analyzer module walkthrough screenshot',
    captureType: 'walkthrough',
    captureNote: 'Product Walkthrough Reference · Illustrative Sample Student Data',
  },
  {
    id: 'career-recommendation',
    number: '05',
    name: 'Career Recommendation',
    category: 'Direction Discovery',
    purpose: 'Helps students explore suitable career directions with clarity.',
    description:
      'Ranks career profiles using transparent multi-factor weights paired with grounded Gemini explanations that describe why a role aligns and which priority skills remain to develop.',
    highlights: [
      'Side-by-side compatibility comparisons across career tracks',
      'Lists matched skills alongside priority gaps to explore',
      'No invented hiring probabilities — strictly grounded explanations',
    ],
    formulaNote: '60% Technical Skills · 15% Academic Readiness · 10% Soft Skills · 15% Interests',
    screenshot: '/assets/aistudio/6_6d72f2c6.png',
    screenshotAlt: 'PathForge AI Career Recommendations module walkthrough screenshot',
    captureType: 'walkthrough',
    captureNote: 'Product Walkthrough Reference · Illustrative Sample Student Data',
  },
  {
    id: 'learning-roadmap',
    number: '06',
    name: 'Learning Roadmap',
    category: 'Structured Growth',
    purpose: 'Provides structured learning guidance towards student goals.',
    description:
      'Turns a chosen career goal into organized learning stages with practical milestones and study pacing indicators that students can check off as progress grows in their browser.',
    highlights: [
      'Sequenced multi-stage roadmap tailored to a target role',
      'Checkable milestones with live visual progress bars',
      'Progress state saved locally in the browser via localStorage',
    ],
    screenshot: '/assets/aistudio/7_471cace4.png',
    screenshotAlt: 'PathForge AI Personalized Learning Roadmap module walkthrough screenshot',
    captureType: 'walkthrough',
    captureNote: 'Product Walkthrough Reference · Illustrative Sample Student Data',
  },
  {
    id: 'admission-assistant',
    number: '07',
    name: 'Admission Assistant',
    category: 'Advisory Planning',
    purpose: 'Supports students with admission-related information and planning.',
    description:
      'Combines an advisory Q&A workspace with eligibility checks, course exploration, FAQs, and an interactive application document checklist—clearly framed as planning guidance rather than official admission criteria.',
    highlights: [
      'Profile-aware advisory Q&A clearly labeled for planning guidance',
      'Application document checklist tracking readiness status',
      'Organized tabs for eligibility checks, courses, and FAQs',
    ],
    screenshot: '/assets/aistudio/8_ecfc45e3.png',
    screenshotAlt: 'PathForge AI Admission Assistant module walkthrough screenshot',
    captureType: 'walkthrough',
    captureNote: 'Product Walkthrough Reference · Illustrative Sample Student Data',
  },
  {
    id: 'interview-coach',
    number: '08',
    name: 'Interview Coach',
    category: 'Practice & Feedback',
    purpose: 'Supports interview preparation and structured response practice.',
    description:
      'Offers role-specific technical and behavioral prompts where students draft answers and receive structured evaluation covering technical depth, clarity, strengths, and concrete next steps.',
    highlights: [
      'Practice Mode, Mock Interview, and History views',
      'Structured Gemini evaluation for technical depth and clarity',
      'Actionable strengths and step-by-step improvement notes',
    ],
    screenshot: '/assets/aistudio/9_dd49f84d.png',
    screenshotAlt: 'PathForge AI AI Interview Coach module walkthrough screenshot',
    captureType: 'walkthrough',
    captureNote: 'Product Walkthrough Reference · Illustrative Sample Student Data',
  },
  {
    id: 'career-trust',
    number: '09',
    name: 'Career Trust & Simulation',
    category: 'Evidence & Scenarios',
    purpose: 'Supports career-oriented evaluation, self-declared claims, and simulation.',
    description:
      'Unites two focused tools: a Skill Passport for logging self-declared skills with repository or certificate links, and an interactive What-If Career Fit Simulator to toggle skills and test simulated academic scores.',
    highlights: [
      'Skill Passport tracks self-declared claims with evidence links',
      'Interactive What-If Career Simulator toggles skills and scores',
      'Clear labeling distinguishes self-reported claims from verification',
    ],
    screenshot: '/assets/aistudio/10_9a1e1b69.png',
    screenshotAlt: 'Live screenshot of PathForge AI Career Trust and Simulation showing Skill Passport and What-If Simulator',
    captureType: 'live',
    captureNote: 'Live Application Capture · Real PathForge AI Workspace',
  },
];

export interface TechLayer {
  layer: string;
  role: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export const TECH_STACK: TechLayer[] = [
  {
    layer: 'Frontend',
    role: 'What students see and interact with in the browser.',
    items: [
      {
        name: 'React',
        detail: 'Builds clean, responsive, component-based screens for smooth module switching.',
      },
      {
        name: 'TypeScript',
        detail: 'Adds strong type safety across data structures and user interactions to reduce bugs.',
      },
      {
        name: 'Tailwind CSS',
        detail: 'Creates a consistent, accessible, responsive visual layout across desktop and mobile.',
      },
    ],
  },
  {
    layer: 'Backend',
    role: 'Coordinates document parsing and protected API requests.',
    items: [
      {
        name: 'Express.js',
        detail: 'Handles server-side API endpoints, digital resume text extraction, and secure AI routing.',
      },
    ],
  },
  {
    layer: 'Database & Services',
    role: 'Protects accounts and persists student records safely.',
    items: [
      {
        name: 'Firebase',
        detail: 'Provides Google Sign-In authentication and Cloud Firestore storage scoped to each account.',
      },
    ],
  },
  {
    layer: 'AI Integration',
    role: 'Delivers grounded, structured feedback where helpful.',
    items: [
      {
        name: 'Google Gemini API',
        detail: 'Powers resume diagnostics, fit explanations, learning plans, advisory Q&A, and interview rubrics.',
      },
    ],
  },
];

export interface WhyPoint {
  number: string;
  title: string;
  description: string;
}

export const WHY_PATHFORGE: WhyPoint[] = [
  {
    number: '01',
    title: 'All Nine Areas in One Place',
    description: 'Academic tracking, resumes, career exploration, roadmaps, admissions, and interview prep live together inside a single calm workspace.',
  },
  {
    number: '02',
    title: 'Academic & Career Clarity',
    description: 'Connects everyday classroom effort with long-term goals so first-year students can understand where they stand today.',
  },
  {
    number: '03',
    title: 'Purposeful AI Assistance',
    description: 'Uses Google Gemini API where natural-language reasoning adds value while keeping core scoring formulas transparent and explainable.',
  },
  {
    number: '04',
    title: 'Student-Centred Experience',
    description: 'Written and organized for clarity rather than clutter, making guidance approachable even when starting college.',
  },
  {
    number: '05',
    title: 'Independent Module Access',
    description: 'Students choose the exact module they need at the moment they need it—never forced into a rigid step-by-step gate.',
  },
  {
    number: '06',
    title: 'Grounded, Honest Guidance',
    description: 'Frames recommendations as helpful direction rather than guaranteed placements, and distinguishes self-reported claims from verification.',
  },
];

export interface FutureScopeItem {
  number: string;
  title: string;
  description: string;
}

export const FUTURE_SCOPE_ITEMS: FutureScopeItem[] = [
  {
    number: '01',
    title: 'Refined Experience & Interactions',
    description: 'Smoother visual workflows, cleaner accessibility details, and thoughtful refinements shaped by student feedback.',
  },
  {
    number: '02',
    title: 'AI-Powered Live Interview Sessions',
    description: 'Expanding beyond text-based answer drafting toward real-time, interactive practice interview conversations.',
  },
  {
    number: '03',
    title: 'Speech Recognition Integration',
    description: 'Allowing students to speak interview responses naturally so practice mirrors real spoken communication.',
  },
  {
    number: '04',
    title: 'Additional Language Support',
    description: 'Broadening interface and guidance languages so more students from diverse backgrounds feel comfortable exploring.',
  },
  {
    number: '05',
    title: 'Expanded Guidance & Accessibility',
    description: 'Continued improvements to student-friendly explanations, readability, and inclusive assistive navigation.',
  },
];
