export interface ProjectScreenshot {
  src: string
  alt: string
  caption: string
}

export interface ProjectItem {
  id: string
  slug: string
  tabLabel: string
  title: string
  role: string
  tagline: string
  shortDescription: string
  overview: string
  objective: string
  problemStatement: string
  contributions: string[]
  keyFeatures: string[]
  tech: string[]
  tools: string[]
  liveUrl: string
  displayUrl: string
  githubUrl?: string
  image: string
  imageAlt: string
  gallery: ProjectScreenshot[]
  category: string
  badgeMonogram: string
  logo?: string
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  employmentType: string
  period: string
  location: string
  summary: string
  bullets: string[]
  tags: string[]
  monogram: string
  logo?: string
  website?: string
}

export interface SkillGroup {
  category: string
  description: string
  items: string[]
}

export interface ToolkitItem {
  id:
    | 'notion'
    | 'claude'
    | 'antigravity'
    | 'chatgpt'
    | 'git'
    | 'wordpress'
    | 'vercel'
    | 'vscode'
    | 'jira'
  name: string
  shortName: string
  description: string
}

export interface EducationItem {
  degree: string
  institution: string
  location: string
  year: string
}

export const PROFILE = {
  name: 'Arun Ganesh',
  fullName: 'Arun Ganesh A S',
  shortRole: 'Software & Web Developer',
  location: 'Chennai, India',
  city: 'Chennai',
  availability: 'Open to full-time developer roles',
  email: 'inboxarunganesh@gmail.com',
  github: 'https://github.com/inboxarunganesh',
  linkedin: 'https://www.linkedin.com/in/arun-ganesh-a2471a206/',
  resumePath: '/resume/Arun_Ganesh_Resume.pdf',
  resumeFilename: 'Arun_Ganesh_Resume.pdf',
  portraitPath: '/images/arun-portrait.jpeg',
  portraitAlt: 'Monochrome studio portrait of Arun Ganesh',
} as const

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'projects', label: 'Projects', to: '/projects' },
  { id: 'experience', label: 'Experience', to: '/experience' },
  { id: 'contact', label: 'Contact', to: '/contact' },
] as const

export const HERO = {
  headlineLines: [
    ['I’m', 'Arun,', 'a'],
    ['software', '&', 'web', 'developer'],
  ],
  subtitle:
    'I build clean, responsive web applications and websites with a focus on clarity, usability, and dependable frontend engineering.',
  primaryCta: 'View my projects',
  secondaryCta: 'More about me',
} as const

export const ABOUT_PREVIEW = {
  eyebrow: 'About',
  heading: 'A little about me',
  paragraph: {
    before: 'I’m a Chennai-based developer with a ',
    mark1: 'Mechanical Engineering foundation',
    middle:
      ' and hands-on experience building responsive websites for real clients and teams. I pair core CS fundamentals with ',
    mark2: 'clean frontend craft',
    after: ', and I’m looking for full-time software developer roles.',
  },
} as const

export const ABOUT_PAGE = {
  title: 'About me',
  intro: [
    {
      before: 'I’m Arun Ganesh, a software and web developer based in ',
      mark: 'Chennai, India',
      after:
        '. I graduated with a B.E. in Mechanical Engineering from Government College of Engineering, Tiruchirappalli, before building my career in web and software development.',
    },
    {
      before:
        'I enjoy turning real requirements into ',
      mark: 'fast, readable, responsive interfaces',
      after:
        ' and strengthening my engineering foundations across C, C++, Core Java, JavaScript, OOP, Data Structures & Algorithms, and Low-Level Design.',
    },
  ],
  journey: [
    {
      heading: 'From Mechanical Engineering to Software',
      body: 'Studying mechanical engineering trained me to break complex systems into smaller, testable parts and think carefully about constraints before building. When I transitioned into software development, that structured problem-solving mindset carried straight into writing code, documenting requirements, and debugging web applications.',
    },
    {
      heading: 'Hands-on Web Development Experience',
      body: 'During my six-month Web Development Internship at 2winclouds, I built responsive pages with HTML, CSS, Bootstrap, JavaScript, and WordPress, contributed to frontend work on an internal employee management application, and wrote Functional Requirement Documents (FRDs). Since then, I have continued contributing remotely as a consultant while also building client websites independently.',
    },
    {
      heading: 'How I Learn & Solve Problems',
      body: 'I learn best by shipping real work—starting from clear requirements, prototyping clean layouts, testing across screen sizes, and iterating on feedback. I use modern AI-assisted workflows alongside strong fundamentals to research faster, double-check edge cases, and keep my code easy to read and maintain.',
    },
  ],
  interests: [
    {
      title: 'Frontend & UI Engineering',
      description:
        'Crafting responsive, accessible layouts with strong typographic hierarchy and smooth, purposeful interactions.',
    },
    {
      title: 'Full-Stack Growth',
      description:
        'Expanding from solid frontend delivery and core programming into full-stack application architecture.',
    },
    {
      title: 'Core Computer Science',
      description:
        'Practicing Data Structures, Algorithms, Object-Oriented Programming, and Low-Level Design consistently.',
    },
    {
      title: 'Clean Client Delivery',
      description:
        'Translating business requirements into maintainable websites ready for real users and deployments.',
    },
  ],
  objective:
    'Seeking a full-time software or frontend developer role in Chennai or remote where I can contribute to production web applications, keep growing toward full-stack engineering, and collaborate closely with thoughtful engineering teams.',
} as const

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'freelance-consultant',
    company: 'Freelance Web Developer / Consultant',
    role: 'Client & Project Delivery',
    employmentType: 'Freelance / Consulting',
    period: 'Jan 2024 — Present',
    location: 'Chennai · Remote',
    summary:
      'Independent web development and remote consulting for client websites and ongoing improvements—not full-time employment.',
    bullets: [
      'Built and shipped client websites end to end, including Decimerix Finalutions for a Chennai-based accounting and GST consultancy.',
      'Manage UI enhancements, cross-device responsiveness fixes, content structure, and production deployments.',
      'Collaborate directly with clients and stakeholders to translate requirements into clear, maintainable web pages.',
    ],
    tags: ['Freelance', 'HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Deployment'],
    monogram: 'F',
  },
  {
    id: '2winclouds-consultant',
    company: '2winclouds',
    role: 'Web Development Consultant',
    employmentType: 'Remote Consulting',
    period: 'Jan 2024 — Present',
    location: 'Remote',
    summary:
      'Ongoing remote web development consulting supporting client sites and internal projects following my internship.',
    bullets: [
      'Provide ongoing support and maintenance for client websites and internal web projects.',
      'Implement UI enhancements, bug fixes, and feature updates aligned with changing project requirements.',
      'Coordinate remotely with development teams to support website deployment and content management.',
    ],
    tags: ['Consulting', 'Frontend', 'Maintenance', 'CMS', 'Remote'],
    monogram: '2W',
    logo: '/images/2winclouds-logo.png',
    website: 'https://2winclouds.com/',
  },
  {
    id: '2winclouds-intern',
    company: '2winclouds',
    role: 'Web Development Intern',
    employmentType: 'Internship · 6 months',
    period: 'June 2023 — Dec 2023',
    location: 'Remote / India',
    summary:
      'Six-month internship focused on responsive websites, internal employee management application UI, and functional documentation.',
    bullets: [
      'Developed responsive websites using HTML, CSS, Bootstrap, JavaScript, and WordPress.',
      'Contributed to frontend development for an internal employee management application.',
      'Prepared Functional Requirement Documents (FRD), participated in knowledge transfer, and assisted with testing and debugging.',
    ],
    tags: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'WordPress', 'FRD'],
    monogram: '2W',
    logo: '/images/2winclouds-logo.png',
    website: 'https://2winclouds.com/',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'focused-year',
    slug: 'focused-year',
    tabLabel: 'FocusedYear',
    title: 'FocusedYear',
    role: 'Solo full-stack developer',
    tagline: 'Full-stack personal life planner & productivity dashboard',
    shortDescription:
      'Personal 2027 planner web app to manage calendars, habits, goals, tasks, journals, finances, vision boards, and reflections—backed by Supabase PostgreSQL, Auth, and Row Level Security.',
    overview:
      'FocusedYear (My 2027) is a full-stack personal planning and productivity web application built to bring an entire year of planning, habit tracking, goal management, reflection, and personal finance into one calm workspace—hosted on Vercel and secured with Supabase.',
    objective:
      'Give individuals one cohesive, fast web application to plan their year, stay consistent with daily habits, break down long-term goals, and keep personal data synced securely across devices.',
    problemStatement:
      'Managing calendars, habits, tasks, notes, and personal expenses usually means bouncing between five disconnected apps with inconsistent UX and fragmented progress tracking.',
    contributions: [
      'Designed and built the complete frontend with React 19, TypeScript, Tailwind CSS v4, React Router v7, Framer Motion, and Recharts.',
      'Architected a Supabase PostgreSQL backend with 20 tables across 3 SQL migrations, complete with Auth (sign up, login, password reset), triggers, and Row Level Security (RLS) policies.',
      'Abstracted persistence behind a clean repository pattern supporting both cloud sync via Supabase and local-first IndexedDB storage using Dexie.js.',
      'Implemented protected routing, light/dark/system themes, 7 accent presets, responsive layouts, and full JSON backup/restore plus .ics and CSV exports, deployed on Vercel.',
    ],
    keyFeatures: [
      'Protected authentication flow backed by Supabase Auth and per-user Row Level Security.',
      'Dashboard overview with live clock, annual progress timeline, KPI rings, habits checklist, and quick-add modals.',
      '2027 Calendar (Year, Month drag-and-drop, Week, Day, Agenda), Birthdays, Reminders, and .ics calendar export.',
      'Habit tracker with streaks, full-year heatmap, per-entry notes, Recharts comparisons, and milestone confetti.',
      'Hierarchical Goals, drag-and-drop Kanban Tasks, rich-text Notes & Daily Reflections, Finance tracker with budget caps, Vision Board, Countdowns, and Achievements.',
    ],
    tech: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Dexie.js',
      'Recharts',
      'Framer Motion',
    ],
    tools: ['VS Code', 'Git', 'GitHub', 'Vercel'],
    liveUrl: 'https://my-planner-nu-two.vercel.app',
    displayUrl: 'my-planner-nu-two.vercel.app',
    githubUrl: 'https://github.com/inboxarunganesh/My-Planner',
    image: '/images/my-planner-hero.jpg',
    imageAlt: 'FocusedYear 2027 planner sign-in and feature overview screen',
    gallery: [
      {
        src: '/images/my-planner-hero.jpg',
        alt: 'FocusedYear botanical sign-in screen and 2027 feature overview',
        caption:
          'Authentication gate and overview highlighting 2027 planning, habit tracking, vision board, and Supabase RLS security.',
      },
    ],
    category: 'Full-Stack Web App',
    badgeMonogram: 'FY',
    logo: '/images/focused-year-icon.png',
  },
  {
    id: 'decimerix',
    slug: 'decimerix',
    tabLabel: 'Decimerix',
    title: 'Decimerix Finalutions',
    role: 'Built end to end',
    tagline: 'Website for a remote accounting & GST consultancy',
    shortDescription:
      'Complete client website designed and built end to end—covering bookkeeping services, GST filing flows, pricing inquiry sections, responsive layouts, and live deployment.',
    overview:
      'Decimerix Finalutions is a fully remote accounting and compliance consultancy based in Chennai serving small businesses across India. I built the public website end to end to give the firm a clear, trustworthy web presence.',
    objective:
      'Present monthly bookkeeping, GST filing, TDS, and reporting services clearly so small-business owners can understand how the service works and quickly request a quote or reach the team.',
    problemStatement:
      'Small businesses evaluating a remote accounting partner need immediate clarity on services, supported software (Zoho Books, Tally, Xero), and transaction-volume pricing before initiating contact.',
    contributions: [
      'Designed and built the website end to end using HTML, CSS, JavaScript, React, and TypeScript.',
      'Structured clear multi-section service pages covering bookkeeping, GST filing, TDS, MIS dashboards, and additional compliance services.',
      'Created clean UI preview cards illustrating monthly reconciliation, close status, and reporting workflows.',
      'Optimized responsiveness across desktop, tablet, and mobile devices, and handled customization and live deployment.',
    ],
    keyFeatures: [
      'Clear hero value proposition with direct quote and WhatsApp contact actions.',
      'Structured 5-service overview grid and volume-based pricing explanation.',
      'Five-step onboarding flow explaining Understand → Assess → Plan → Execute → Report.',
      'Responsive navigation, dedicated service routes, and accessible footer contact links.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
    tools: ['VS Code', 'Git', 'Vercel'],
    liveUrl: 'https://www.decimerix.com/',
    displayUrl: 'decimerix.com',
    image: '/images/decimerix-hero.png',
    imageAlt: 'Homepage preview of Decimerix Finalutions website',
    gallery: [
      {
        src: '/images/decimerix-hero.png',
        alt: 'Decimerix Finalutions hero section and management report preview card',
        caption: 'Hero section highlighting bookkeeping, GST filing, and monthly close visual preview.',
      },
      {
        src: '/images/decimerix-services.png',
        alt: 'Decimerix Finalutions services grid and volume-based pricing section',
        caption: 'Structured service cards and transaction-volume pricing overview.',
      },
      {
        src: '/images/decimerix-cta.png',
        alt: 'Decimerix Finalutions bottom call-to-action banner and footer',
        caption: 'High-contrast conversion banner and organized multi-column footer.',
      },
    ],
    category: 'Client Website',
    badgeMonogram: 'DF',
  },
  {
    id: '2winclouds',
    slug: '2winclouds',
    tabLabel: '2winclouds',
    title: '2winclouds',
    role: 'Web development contributor',
    tagline: 'Corporate website for a cloud & custom apps company',
    shortDescription:
      'Organization website showcasing cloud, DevOps, Salesforce, and custom application services—focused on UI enhancements, usability, and ongoing content updates.',
    overview:
      '2winclouds delivers cloud, DevOps, Salesforce, AI-driven platforms, and custom web application solutions. I contributed to the organization’s public website alongside ongoing remote maintenance.',
    objective:
      'Maintain a clean, responsive, and easy-to-navigate corporate presence representing the company’s services and custom software products.',
    problemStatement:
      'As service offerings and product details evolve, a consulting website requires consistent UI updates, clean content hierarchy, and cross-device reliability.',
    contributions: [
      'Contributed to frontend website development and structured content management activities.',
      'Implemented UI enhancements to improve readability, navigation clarity, and visual polish.',
      'Tested and improved layout responsiveness across desktop, tablet, and mobile viewports.',
      'Coordinated remotely with team members for ongoing maintenance and feature updates.',
    ],
    keyFeatures: [
      'Clear navigation across Home, About Us, Services, Products, and Contact sections.',
      'Service focus highlights for Salesforce, Cloud & DevOps, and Custom Applications.',
      'Responsive page structure maintained through ongoing remote updates.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    tools: ['VS Code', 'Git', 'Jira'],
    liveUrl: 'https://2winclouds.com/',
    displayUrl: '2winclouds.com',
    image: '/images/2winclouds-hero.png',
    imageAlt: 'Homepage preview of 2winclouds website',
    gallery: [
      {
        src: '/images/2winclouds-hero.png',
        alt: '2winclouds homepage hero section',
        caption: 'Landing view introducing cloud, AI, and custom application services.',
      },
    ],
    category: 'Organization Website',
    badgeMonogram: '2W',
    logo: '/images/2winclouds-logo.png',
  },
  {
    id: 'sri-sumangali',
    slug: 'sri-sumangali',
    tabLabel: 'Sri Sumangali',
    title: 'Sri Sumangali Events',
    role: 'Frontend developer',
    tagline: 'Responsive site for a wedding & event management team',
    shortDescription:
      'Responsive event management showcase built with HTML, CSS, Bootstrap, and JavaScript—highlighting wedding services, event offerings, and inquiry sections.',
    overview:
      'Sri Sumangali Events is a wedding and event management company providing planning, decoration, catering, and traditional event arrangements. I built a responsive website presenting their offerings clearly online.',
    objective:
      'Give prospective clients a clear, mobile-friendly view of event services and a direct way to reach the team for inquiries.',
    problemStatement:
      'Event inquiries frequently happen on mobile devices; the business needed a structured online showcase where families could quickly browse services and contact details.',
    contributions: [
      'Developed responsive page layouts using HTML, CSS, Bootstrap, and JavaScript.',
      'Designed clear service showcase sections and direct contact inquiry areas.',
      'Optimized spacing, readability, and navigation behavior across mobile, tablet, and desktop screens.',
      'Published the live site for public browsing via GitHub Pages.',
    ],
    keyFeatures: [
      'Responsive Bootstrap grid adapting smoothly across phones, tablets, and desktops.',
      'Dedicated sections for Events, About Us, Services, Address, and Contact.',
      'Lightweight static delivery hosted publicly with fast initial page load.',
    ],
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    tools: ['VS Code', 'Git', 'GitHub'],
    liveUrl: 'https://260596.github.io/SS_Events/',
    displayUrl: '260596.github.io/SS_Events',
    githubUrl: 'https://github.com/260596/SS_Events',
    image: '/images/srisumangali-hero.jpg',
    imageAlt: 'Homepage preview of Sri Sumangali Events website',
    gallery: [
      {
        src: '/images/srisumangali-hero.jpg',
        alt: 'Sri Sumangali Events landing hero banner',
        caption: 'Hero showcase introducing wedding and event planning services.',
      },
    ],
    category: 'Client Website',
    badgeMonogram: 'SS',
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming',
    description: 'Core languages & problem solving',
    items: ['C', 'C++', 'Core Java', 'JavaScript'],
  },
  {
    category: 'Web Technologies',
    description: 'Responsive layouts & frontend markup',
    items: ['HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    category: 'Engineering Foundations',
    description: 'Computer science fundamentals',
    items: ['Object-Oriented Programming', 'Data Structures & Algorithms', 'Low-Level Design'],
  },
]

export const TOOLKIT_ITEMS: ToolkitItem[] = [
  {
    id: 'notion',
    name: 'Notion',
    shortName: 'Notion',
    description: 'Notes, project planning, and functional docs',
  },
  {
    id: 'claude',
    name: 'Claude',
    shortName: 'Claude',
    description: 'Code review, architecture discussion, and debugging',
  },
  {
    id: 'antigravity',
    name: 'Google Antigravity',
    shortName: 'Antigravity',
    description: 'Agentic development workflows and rapid iteration',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT / OpenAI Codex',
    shortName: 'ChatGPT / Codex',
    description: 'AI-assisted problem solving and prototyping',
  },
  {
    id: 'git',
    name: 'Git',
    shortName: 'Git',
    description: 'Version control, branching, and clean history',
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    shortName: 'WordPress',
    description: 'Client CMS customization and content management',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    shortName: 'Vercel',
    description: 'Fast static hosting and GitHub deployments',
  },
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    shortName: 'VS Code',
    description: 'Primary editor for web and frontend projects',
  },
  {
    id: 'jira',
    name: 'Jira',
    shortName: 'Jira',
    description: 'Task tracking, bug workflows, and team coordination',
  },
]

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.E. Mechanical Engineering',
    institution: 'Government College of Engineering, Tiruchirappalli',
    location: 'Tiruchirappalli, Tamil Nadu',
    year: '2017',
  },
  {
    degree: 'Diploma in Mechanical Engineering',
    institution: 'VDP College, Nagapattinam',
    location: 'Nagapattinam, Tamil Nadu',
    year: '2014',
  },
]
