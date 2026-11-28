export type DoorId = 'ai-automation' | 'software-dev' | 'devops' | 'web-vibe';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  overview: string;
  purpose: string;
  approach: string;
  statusLabel: string;
  isConceptual: boolean;
  tags: string[];
  mockupType: 'voice-agent' | 'ghost-voice' | 'hospital' | 'esports' | 'vibe-coding' | 'devops' | 'queue';
  githubUrl?: string;
  liveUrl?: string;
}

export interface DoorConfig {
  id: DoorId;
  number: string;
  title: string;
  navLabel: string;
  tagline: string;
  intro: string;
  color: string;
  frameColor: string;
  accentGlow: string;
  highlights: string[];
  projects: ProjectItem[];
}

export interface TimelineEntry {
  id: string;
  year: string;
  dateLabel: string;
  isConfigurableDate?: boolean;
  title: string;
  subtitle: string;
  description: string;
}

export const portfolioConfig = {
  identity: {
    fullName: 'Muhammad Shuaib Hassan',
    displayName: 'Haseeb Hassan',
    shortName: 'Shuaib',
    roleLine: 'Software Engineering Student & Developer',
    education: {
      degree: 'Bachelor of Science in Software Engineering (BSSE)',
      university: 'University of Sargodha, Pakistan',
      status: 'Undergraduate Software Engineering Student',
    },
    location: 'Sargodha, Punjab, Pakistan',
    badgeText: 'BSSE • University of Sargodha',
    heroGreeting: 'Hi, I’m Shuaib.',
    heroLead: 'I am a',
    heroTitles: [
      'Python/C++ Developer',
      'AI Developer',
      'Web Developer',
      'N8N Automations',
      'Vibe Coder',
      'DevOps Engineer',
      'SE Student',
    ],
    heroSupporting:
      'I’m a software engineering student at the University of Sargodha with a passion for C++, artificial intelligence and building meaningful digital experiences. I combine programming fundamentals with AI-assisted development to turn ideas into functional software.',
    tagline: 'Turning ideas into intelligent digital experiences.',
    portraitSrc: '/portrait-studio.png',
    portraitFallbackSrc: '/portrait-studio.jpg',
  },

  // Leave social/contact URLs empty ("") until ready; empty links are automatically hidden.
  contact: {
    email: '',
    github: '',
    linkedin: '',
    instagram: '',
    whatsapp: '',
  },

  skills: {
    advanced: [
      { name: 'Python', note: 'Pro-level programming, scripting & AI tooling' },
      { name: 'C++', note: 'Core algorithmic problem solving & systems fundamentals' },
    ],
    intermediate: [
      { name: 'SQL', note: 'Relational schema design & structured querying' },
      { name: 'Java', note: 'Object-oriented software architecture' },
      { name: 'PHP', note: 'Server-side web scripting' },
      { name: 'HTML', note: 'Semantic document structure & accessibility' },
      { name: 'CSS', note: 'Responsive layouts, 3D transforms & editorial styling' },
    ],
    additional: [
      'AI-Assisted Software Development',
      'Vibe Coding & Rapid Prototyping',
      'AI Voice Agent Development',
      'Chatbot Development',
      'N8N Workflow Automations',
      'DevOps & CI/CD Workflows',
      'UI/UX Design',
      'IELTS Preparation Guidance (Band 7.0)',
    ],
  },

  doors: [
    {
      id: 'ai-automation',
      number: '01',
      title: 'AI & Automation',
      navLabel: 'AI & Automation',
      tagline: 'Conversational intelligence, voice agents, and automated workflows.',
      intro:
        'Exploring how conversational AI, voice interfaces, and workflow automation make digital communication more natural and efficient.',
      color: '#2357b8',
      frameColor: '#193f8a',
      accentGlow: 'rgba(37, 99, 235, 0.28)',
      highlights: [
        'AI Voice Agent Development',
        'Conversational Chatbot Interfaces',
        'N8N Workflow Automations',
        'AI-Assisted Software Engineering',
        'Rapid Prototype Iteration',
      ],
      projects: [
        {
          id: 'ai-voice-agent',
          number: '01',
          title: 'AI Voice Agent & Chatbot',
          subtitle: 'Conversational voice and text interaction explorer.',
          category: 'AI & Automation',
          description:
            'A project focused on conversational artificial intelligence through voice and text-based interactions, exploring how intelligent agents can make digital communication more natural and efficient.',
          overview:
            'Designed to investigate natural turn-taking, clear conversational UI feedback, and responsive voice/text handoffs inside a unified assistant interface.',
          purpose:
            'Bridge traditional static forms with natural, goal-oriented conversational flows for everyday digital tasks.',
          approach:
            'Structured around clean conversational state transitions, visual waveform feedback, and modular prompt/response handling.',
          statusLabel: 'Concept Preview',
          isConceptual: true,
          tags: ['Conversational AI', 'Voice UI', 'Chatbot Design', 'Concept Preview'],
          mockupType: 'voice-agent',
        },
        {
          id: 'ghost-voice-agent',
          number: '02',
          title: 'GHOST — Own Personal Voice Agent',
          subtitle: 'Personal voice-driven assistant and command table.',
          category: 'AI & Automation',
          description:
            'GHOST is my personal voice agent project built to explore hands-free task execution, natural voice commands, and structured personal workflow automation.',
          overview:
            'Organizes personal voice interactions into a clear command-and-response table covering intent routing, quick system actions, and conversational follow-ups.',
          purpose:
            'Create a responsive personal voice companion tailored to daily developer and student workflows.',
          approach:
            'Structured around modular command handlers, clear listening/processing states, and a scannable action log table.',
          statusLabel: 'Personal Project',
          isConceptual: true,
          tags: ['GHOST Voice Agent', 'Personal AI', 'Voice Commands', 'Automation'],
          mockupType: 'ghost-voice',
        },
      ],
    },
    {
      id: 'software-dev',
      number: '02',
      title: 'Software Development',
      navLabel: 'Software Dev',
      tagline: 'Structured software systems grounded in C++, Python, Java & SQL.',
      intro:
        'Applying core software engineering principles, data modeling, and clean architecture to organize real-world workflows.',
      color: '#1b2028',
      frameColor: '#11151b',
      accentGlow: 'rgba(148, 163, 184, 0.16)',
      highlights: [
        'Python & C++ Programming',
        'Relational Database Design (SQL)',
        'Object-Oriented Architecture (Java)',
        'Structured Administrative Systems',
        'Clean Data & Workflow Modeling',
      ],
      projects: [
        {
          id: 'hospital-management',
          number: '02',
          title: 'Hospital Management System',
          subtitle: 'Structured healthcare administration interface concept.',
          category: 'Software Development',
          description:
            'A software project focused on organizing hospital-related information and exploring how digital systems can simplify healthcare administration.',
          overview:
            'Explores how clinical staff and administrators can coordinate patient records, appointment schedules, and department overviews in one clear dashboard.',
          purpose:
            'Reduce administrative friction by centralizing records, scheduling, and status tracking in a structured relational model.',
          approach:
            'Built around clean entity relationships, role-focused dashboard views, and readable tabular summaries using placeholder sample data.',
          statusLabel: 'Concept Preview',
          isConceptual: true,
          tags: ['Software Engineering', 'Dashboard UI', 'SQL Modeling', 'Concept Preview'],
          mockupType: 'hospital',
        },
      ],
    },
    {
      id: 'devops',
      number: '03',
      title: 'DevOps Engineer',
      navLabel: 'DevOps',
      tagline: 'Reliable pipelines, environment parity, and automation discipline.',
      intro:
        'Building repeatable deployment workflows, automated checks, and resilient environments that keep software shipping smoothly.',
      color: '#6d8b74',
      frameColor: '#526b58',
      accentGlow: 'rgba(109, 139, 116, 0.24)',
      highlights: [
        'CI/CD Pipeline Concepts',
        'Environment & Build Automation',
        'Linux & Scripting Fundamentals',
        'Service Health & Rate Limiting',
        'Security-First Configuration',
      ],
      projects: [
        {
          id: 'devops-workflow',
          number: '03',
          title: 'DevOps & Automation Stack',
          subtitle: 'Build, validation, and deployment workflow architecture.',
          category: 'DevOps Engineer',
          description:
            'An exploration of practical DevOps practices—combining automated validation, environment configuration, and structured release pipelines for modern web and software projects.',
          overview:
            'Focuses on repeatable builds, clean environment separation, and automated health verification before code reaches users.',
          purpose:
            'Eliminate manual deployment errors and ensure consistent behavior across local and production environments.',
          approach:
            'Combines modular scripting, strict input/schema validation, rate-limited APIs, and clear observability.',
          statusLabel: 'Workflow Architecture',
          isConceptual: true,
          tags: ['DevOps', 'Automation', 'CI/CD', 'Concept Preview'],
          mockupType: 'devops',
        },
      ],
    },
    {
      id: 'web-vibe',
      number: '04',
      title: 'Web & Vibe Coding',
      navLabel: 'Web & Vibe',
      tagline: 'Expressive web interfaces, rapid AI-assisted builds, and queue systems.',
      intro:
        'Crafting responsive web experiences, rapid vibe-coded prototypes, and structured Queue Management System interfaces.',
      color: '#d46b27',
      frameColor: '#a65018',
      accentGlow: 'rgba(212, 107, 39, 0.28)',
      highlights: [
        'Responsive Web Development',
        'AI-Assisted Vibe Coding',
        'Esports & Community Interfaces',
        'Interactive UI Prototyping',
        'Queue Management System',
      ],
      projects: [
        {
          id: 'pubg-esports',
          number: '03',
          title: 'PUBG Esports Management Website',
          subtitle: 'Competitive tournament & roster management concept.',
          category: 'Web Development',
          description:
            'A web development project focused on the organization and management of competitive PUBG esports activities.',
          overview:
            'Presents an esports hub concept covering tournament listings, team registration flows, match schedules, and live-style standings.',
          purpose:
            'Give organizers and competitive squads a clear, high-contrast platform to coordinate events without spreadsheet chaos. (Independent project; not affiliated with PUBG or its publishers.)',
          approach:
            'Designed with high-contrast dark UI, scannable bracket/schedule tables, and responsive mobile-first layouts.',
          statusLabel: 'Concept Preview',
          isConceptual: true,
          tags: ['Web Development', 'Esports UI', 'Tournaments', 'Concept Preview'],
          mockupType: 'esports',
        },
        {
          id: 'vibe-coding',
          number: '04',
          title: 'Vibe Coding Projects',
          subtitle: 'AI-assisted rapid prototyping from idea to working software.',
          category: 'AI-Assisted Development',
          description:
            'A collection of projects exploring AI-assisted software creation, rapid prototyping and the process of transforming ideas into functional digital experiences.',
          overview:
            'Showcases how modern AI-assisted workflows accelerate iteration—turning rough concepts into testable, interactive software.',
          purpose:
            'Compress the distance between an initial software idea and a usable prototype while keeping code clean and maintainable.',
          approach:
            'Iterative prompt-driven engineering paired with manual code review, UI refinement, and functional testing.',
          statusLabel: 'Ongoing Exploration',
          isConceptual: true,
          tags: ['Vibe Coding', 'AI-Assisted Dev', 'Rapid Prototyping', 'Concept Preview'],
          mockupType: 'vibe-coding',
        },
        {
          id: 'queue-management-system',
          number: '05',
          title: 'Queue Management System',
          subtitle: 'Structured token routing, counter assignment & live queue table.',
          category: 'Web & Vibe Coding',
          description:
            'A web-based Queue Management System focused on organizing visitor flow, issuing digital tokens, assigning service counters, and reducing waiting-room bottlenecks.',
          overview:
            'Displays a real-time style queue table tracking active tokens, assigned counters, priority/category tags, and current service status.',
          purpose:
            'Replace manual paper queues with an organized, transparent digital waiting and counter-dispatch experience.',
          approach:
            'Built around clean tabular state updates, clear status badges, and fast counter-call interactions using sample queue data.',
          statusLabel: 'Concept Preview',
          isConceptual: true,
          tags: ['Queue System', 'Token Routing', 'Dashboard Table', 'Concept Preview'],
          mockupType: 'queue',
        },
      ],
    },
  ] as DoorConfig[],

  timeline: [
    {
      id: 'bsse-current',
      year: '2026',
      dateLabel: '2026 — Present',
      title: 'BS Software Engineering — University of Sargodha',
      subtitle: 'Undergraduate Software Engineering Student',
      description:
        'Currently pursuing my Bachelor of Science in Software Engineering at the University of Sargodha, building a strong foundation in algorithms, software design, and modern AI-assisted development.',
    },
    {
      id: 'vibe-coding-ai',
      year: '2026',
      dateLabel: 'Current Focus',
      isConfigurableDate: true,
      title: 'Exploring Vibe Coding & AI-Assisted Development',
      subtitle: 'Pro-Level Antigravity User & Rapid Prototyper',
      description:
        'Combining software engineering fundamentals with AI-assisted workflows and vibe coding to rapidly transform ideas into functional digital experiences.',
    },
    {
      id: 'ielts-band-7',
      year: 'Band 7.0',
      dateLabel: 'Milestone (Date Configurable)',
      isConfigurableDate: true,
      title: 'Achieving IELTS Overall Band 7.0',
      subtitle: 'Academic English & Peer Mentoring',
      description:
        'Earned an overall IELTS Band 7.0, enabling me to guide aspiring test takers on exam format, study planning, and practical strategies across Listening, Reading, Writing, and Speaking.',
    },
    {
      id: 'ai-voice-chatbots',
      year: 'AI',
      dateLabel: 'Milestone (Date Configurable)',
      isConfigurableDate: true,
      title: 'Exploring AI Voice Agents & Chatbots',
      subtitle: 'Conversational AI & N8N Automations',
      description:
        'Investigated conversational AI interfaces, voice-driven user experiences, and automated workflows to make digital interactions more natural and efficient.',
    },
    {
      id: 'software-projects',
      year: 'Build',
      dateLabel: 'Milestone (Date Configurable)',
      isConfigurableDate: true,
      title: 'Building Practical Software & Web Projects',
      subtitle: 'Hospital Management, Esports & Web Systems',
      description:
        'Applied programming and UI/UX thinking to real-world domains including healthcare administration concepts and competitive esports management interfaces.',
    },
    {
      id: 'databases-web',
      year: 'Web',
      dateLabel: 'Milestone (Date Configurable)',
      isConfigurableDate: true,
      title: 'Exploring Databases & Web Development',
      subtitle: 'SQL, Java, PHP, HTML & CSS',
      description:
        'Expanded into relational database modeling with SQL, object-oriented programming in Java, server-side PHP, and responsive frontend styling with HTML and CSS.',
    },
    {
      id: 'programming-fundamentals',
      year: 'Start',
      dateLabel: 'Foundation (Date Configurable)',
      isConfigurableDate: true,
      title: 'Learning Programming Fundamentals & Python / C++',
      subtitle: 'Core Logic & Problem Solving',
      description:
        'Started my journey with programming fundamentals, developing strong problem-solving skills in C++ and advancing to pro-level Python development.',
    },
  ] as TimelineEntry[],
};
