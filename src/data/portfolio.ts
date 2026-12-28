export interface ProjectItem {
  id: string
  tabLabel: string
  title: string
  role: string
  tagline: string
  description: string
  highlights: string[]
  tech: string[]
  liveUrl: string
  displayUrl: string
  image: string
  imageAlt: string
  category: string
  badgeMonogram: string
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  summary: string
  bullets: string[]
  tags: string[]
  monogram: string
  website?: string
}

export interface SkillGroup {
  category: string
  description: string
  items: string[]
}

export interface EducationItem {
  degree: string
  institution: string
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

export const HERO = {
  headlineLines: [
    ['I’m', 'Arun,', 'a'],
    ['software', '&', 'web', 'developer'],
  ],
  subtitle:
    'I build clean, responsive web applications and websites with a focus on clarity, usability, and dependable frontend engineering.',
  primaryCta: 'View my projects',
  secondaryCta: 'Contact me',
} as const

export const ABOUT = {
  eyebrow: 'About',
  heading: 'A little about me',
  paragraphs: [
    {
      before: 'I’m a developer based in Chennai with a ',
      mark1: 'Mechanical Engineering foundation',
      middle:
        ' and hands-on experience building responsive websites for real clients and teams. Since transitioning into software development, I’ve focused on writing ',
      mark2: 'clean, maintainable interfaces',
      after: ' that load fast and feel effortless across devices.',
    },
    {
      before:
        'I combine core computer science fundamentals—C, C++, Core Java, OOP, DSA, and low-level design—with practical frontend delivery. Right now, I’m ',
      mark1: 'actively looking for full-time developer roles',
      middle: ' where I can contribute to real products, grow as a ',
      mark2: 'full-stack engineer',
      after: ', and work closely with thoughtful teams.',
    },
  ],
} as const

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'freelance',
    company: 'Independent',
    role: 'Freelance Web Developer',
    period: 'Jan 2024 — Present',
    summary:
      'End-to-end client websites, responsive UI delivery, customization, and ongoing maintenance.',
    bullets: [
      'Built and shipped client websites end to end, including Decimerix Finalutions for a Chennai-based accounting consultancy.',
      'Handle UI enhancements, responsiveness fixes, content structure, and production deployments.',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Deployment'],
    monogram: 'F',
  },
  {
    id: '2winclouds-consultant',
    company: '2winclouds',
    role: 'Web Development Consultant',
    period: 'Jan 2024 — Present',
    summary:
      'Ongoing remote development support for client websites and internal web projects.',
    bullets: [
      'Implement UI enhancements, bug fixes, and feature updates based on changing project requirements.',
      'Coordinate remotely with development teams to support releases, content management, and site reliability.',
    ],
    tags: ['Remote Consulting', 'Frontend', 'Maintenance', 'CMS'],
    monogram: '2W',
    website: 'https://2winclouds.com/',
  },
  {
    id: '2winclouds-intern',
    company: '2winclouds',
    role: 'Web Development Intern',
    period: 'June 2023 — Dec 2023',
    summary:
      'Six-month internship building responsive web pages, internal application UI, and functional specs.',
    bullets: [
      'Developed responsive websites using HTML, CSS, Bootstrap, JavaScript, and WordPress.',
      'Contributed to frontend development for an internal employee management application.',
      'Prepared Functional Requirement Documents (FRD) and supported testing, debugging, and knowledge transfer.',
    ],
    tags: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'WordPress', 'FRD'],
    monogram: '2W',
    website: 'https://2winclouds.com/',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'decimerix',
    tabLabel: 'Decimerix',
    title: 'Decimerix Finalutions',
    role: 'Built end to end',
    tagline: 'Website for a remote accounting & GST consultancy',
    description:
      'Designed and built the complete client website from scratch—covering service architecture, pricing inquiry flows, responsive layouts across devices, and production deployment.',
    highlights: [
      'Structured clear pages for bookkeeping, GST filing, TDS, MIS dashboards, and pricing inquiries.',
      'Built custom UI preview components and clean responsive layouts for desktop, tablet, and mobile.',
      'Managed end-to-end delivery, customization, content hierarchy, and live launch.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
    liveUrl: 'https://www.decimerix.com/',
    displayUrl: 'decimerix.com',
    image: '/images/decimerix-hero.png',
    imageAlt: 'Homepage preview of Decimerix Finalutions website',
    category: 'Client Website',
    badgeMonogram: 'DF',
  },
  {
    id: '2winclouds',
    tabLabel: '2winclouds',
    title: '2winclouds',
    role: 'Web development contributor',
    tagline: 'Corporate website for a cloud & custom apps company',
    description:
      'Contributed to website development, UI enhancements, content management, and responsiveness improvements for the organization’s public web presence.',
    highlights: [
      'Implemented frontend improvements and maintained structured service and product pages.',
      'Improved usability, navigation clarity, and cross-device layout consistency.',
      'Supported ongoing updates alongside the remote development team.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://2winclouds.com/',
    displayUrl: '2winclouds.com',
    image: '/images/2winclouds-hero.png',
    imageAlt: 'Homepage preview of 2winclouds website',
    category: 'Organization Website',
    badgeMonogram: '2W',
  },
  {
    id: 'sri-sumangali',
    tabLabel: 'Sri Sumangali',
    title: 'Sri Sumangali Events',
    role: 'Frontend developer',
    tagline: 'Responsive site for a wedding & event management team',
    description:
      'Developed a responsive showcase website featuring event services, gallery presentation, and direct inquiry sections tailored for mobile and desktop visitors.',
    highlights: [
      'Designed clear service showcase pages for weddings, decorations, catering, and family events.',
      'Built responsive Bootstrap grids and accessible contact inquiry sections.',
      'Deployed cleanly for public access across mobile, tablet, and desktop screens.',
    ],
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    liveUrl: 'https://260596.github.io/SS_Events/',
    displayUrl: '260596.github.io/SS_Events',
    image: '/images/srisumangali-hero.jpg',
    imageAlt: 'Homepage preview of Sri Sumangali Events website',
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
    category: 'Web & CMS',
    description: 'Responsive interfaces & sites',
    items: ['HTML5', 'CSS3', 'Bootstrap', 'WordPress'],
  },
  {
    category: 'Engineering Foundations',
    description: 'Computer science fundamentals',
    items: ['OOP', 'Data Structures & Algorithms', 'Low-Level Design'],
  },
  {
    category: 'Tools & Workflow',
    description: 'Version control, editors & shipping',
    items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Vercel', 'Jira'],
  },
  {
    category: 'AI-Assisted Development',
    description: 'Faster research & debugging',
    items: ['ChatGPT', 'Claude', 'Gemini', 'Codex'],
  },
]

export const TOOLKIT_MARQUEE: string[] = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'Bootstrap',
  'WordPress',
  'Core Java',
  'C++',
  'Git',
  'GitHub',
  'VS Code',
  'IntelliJ IDEA',
  'Vercel',
  'Jira',
]

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.E. Mechanical Engineering',
    institution: 'Government College of Engineering, Tiruchirappalli',
    year: '2017',
  },
  {
    degree: 'Diploma in Mechanical Engineering',
    institution: 'VDP College, Nagapattinam',
    year: '2014',
  },
]

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
] as const
