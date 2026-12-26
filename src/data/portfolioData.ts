export type ProjectCategory = 'All' | 'Full-Stack Web' | 'Mobile / Android';

export interface PersonalInfo {
  name: string;
  initials: string;
  handle: string;
  roleHeadline: string;
  roles: string[];
  statusBadge: string;
  pitch: string;
  degree: string;
  college: string;
  location: string;
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  resumeHighlights: {
    cgpa: string;
    gradYear: string;
    focus: string;
    summary: string;
  };
}

export interface SkillItem {
  name: string;
  context: string;
  highlight?: boolean;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: SkillItem[];
}

export interface ArchitectureStep {
  layer: string;
  title: string;
  detail: string;
  accent: 'cyan' | 'emerald' | 'indigo' | 'amber';
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  roleBadge: string;
  year: string;
  summary: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl: string;
  accentColor: 'cyan' | 'emerald' | 'indigo';
  metrics: { label: string; value: string }[];
  caseStudy: {
    problemStatement: string;
    realWorldImpact: string;
    keyFeatures: string[];
    architectureFlow: ArchitectureStep[];
    challenges: {
      challenge: string;
      solution: string;
    }[];
  };
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  type: 'education' | 'project' | 'hackathon' | 'certification';
  description: string;
  tags: string[];
}

export interface CodingProfile {
  platform: string;
  handle: string;
  url: string;
  primaryStat: string;
  primaryLabel: string;
  secondaryStat: string;
  accent: 'cyan' | 'emerald' | 'indigo' | 'amber';
}

export const portfolioData: {
  personal: PersonalInfo;
  skillCategories: SkillCategory[];
  projects: Project[];
  timeline: TimelineItem[];
  codingProfiles: CodingProfile[];
  dsaTopics: string[];
} = {
  personal: {
    name: 'Kavikumar M',
    initials: 'KM',
    handle: 'kavikumar-dev',
    roleHeadline: 'Software Engineer & Full-Stack Developer',
    roles: [
      'Full-Stack Developer',
      'Software Developer',
      'Frontend Developer',
      'Android & Kotlin Developer',
    ],
    statusBadge: 'Available for Full-Time SDE / Full-Stack Roles • Class of 2027',
    pitch:
      'B.E. Computer Science & Engineering graduate with knowledge of Java, C, Python, React, and Spring Boot—building reliable, user-friendly software solutions.',
    degree: 'B.E. in Computer Science and Engineering',
    college: 'JP College of Engineering, Tenkasi',
    location: 'Tamil Nadu, India',
    email: 'Kavi426411@gmail.com',
    phone: '8508388064',
    githubUrl: 'https://github.com/kavikumar-dev',
    linkedinUrl: 'https://linkedin.com/in/kavikumar-dev',
    resumeUrl: './resume.pdf',
    resumeFileName: 'Kavikumar_M_Resume.pdf',
    resumeHighlights: {
      cgpa: '6.6 / 10.0',
      gradYear: '2027',
      focus: 'Full-Stack Development, Java, Spring Boot, React & Kotlin',
      summary:
        'B.E. Computer Science and Engineering graduate with knowledge of Java, C, Python, and modern web technologies. Seeking an entry-level software development opportunity to apply technical knowledge and contribute to reliable, user-friendly software solutions.',
    },
  },

  skillCategories: [
    {
      id: 'languages',
      label: 'Languages',
      description: 'Core programming languages for systems, web, mobile, and algorithmic problem solving.',
      skills: [
        { name: 'Java', context: 'Primary DSA & OOP language', highlight: true },
        { name: 'JavaScript (ES6+)', context: 'Async/await, closures, DOM & Node', highlight: true },
        { name: 'TypeScript', context: 'Type-safe React & Node APIs', highlight: true },
        { name: 'Kotlin', context: 'Android app UI & coroutine flows' },
        { name: 'SQL', context: 'Relational schemas, joins & indexing' },
        { name: 'Python', context: 'Scripting, automation & problem solving' },
      ],
    },
    {
      id: 'frontend-mobile',
      label: 'Frontend & Mobile',
      description: 'Responsive web interfaces and native Android experiences built for speed and accessibility.',
      skills: [
        { name: 'React.js', context: 'Hooks, Context, SPA routing & state', highlight: true },
        { name: 'Tailwind CSS', context: 'Design systems & utility-first UI', highlight: true },
        { name: 'Android SDK', context: 'Activities, Fragments, Location & Permissions', highlight: true },
        { name: 'Jetpack / XML UI', context: 'Material 3 components & constraint layouts' },
      ],
    },
    {
      id: 'backend-db',
      label: 'Backend & Databases',
      description: 'RESTful services, authentication pipelines, and schema design for production web apps.',
      skills: [
        { name: 'Node.js', context: 'Event-driven backend services & middleware', highlight: true },
        { name: 'Express.js', context: 'Modular routers, validation & error handling', highlight: true },
        { name: 'MongoDB', context: 'Mongoose schemas, aggregation & indexing', highlight: true },
        { name: 'RESTful APIs', context: 'Versioned endpoints, pagination & status codes' },
        { name: 'Auth (JWT / OAuth)', context: 'Stateless tokens, RBAC & refresh flows' },
        { name: 'SQL', context: 'Relational schemas, joins & indexing' },
      ],
    },
    {
      id: 'core-tools',
      label: 'Tools',
      description: 'Engineering workflows and developer tools for reliable software delivery.',
      skills: [
        { name: 'Git / GitHub', context: 'Branching, PR reviews & rebase workflows', highlight: true },
        { name: 'Postman', context: 'API collections, env vars & integration tests' },
        { name: 'Vite', context: 'Fast HMR bundling & build optimization' },
      ],
    },
  ],

  projects: [
    {
      id: 'alumniconnect',
      title: 'AlumniConnect',
      tagline: 'Full-Stack Mentorship, Career Guidance & Referral Platform',
      category: 'Full-Stack Web',
      roleBadge: 'Solo Full-Stack Build',
      year: '2026',
      summary:
        'A full-stack MERN platform bridging the gap between final-year students and verified alumni for 1:1 mentorship, internship leads, and structured job referrals.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Tailwind CSS'],
      liveUrl: 'https://alumniconnect-demo.vercel.app',
      githubUrl: 'https://github.com/kavikumar-dev/alumniconnect',
      accentColor: 'cyan',
      metrics: [
        { label: 'Architecture', value: 'MERN + RBAC' },
        { label: 'API Endpoints', value: '24+ REST' },
        { label: 'Auth Security', value: 'JWT + Bcrypt' },
      ],
      caseStudy: {
        problemStatement:
          'Students at tier-2/3 engineering colleges often lack structured access to alumni working in target product companies, resulting in missed referral windows and fragmented career guidance across informal chat groups.',
        realWorldImpact:
          'Centralized alumni discovery, mentorship slot requests, and verified referral postings into one role-based portal—cutting cold-outreach friction and enabling searchable domain/company matching.',
        keyFeatures: [
          'Role-Based Access Control (Student, Alumni, Admin) powered by JWT & protected route middleware',
          'Smart directory with multi-filter search by graduation batch, company, tech stack, and mentorship availability',
          'Referral & Internship Board where alumni post openings with direct application tracking',
          'Mentorship request workflow with status lifecycle (Pending → Accepted → Scheduled)',
        ],
        architectureFlow: [
          {
            layer: 'Client Layer',
            title: 'React SPA + Tailwind UI',
            detail: 'Protected routes, optimistic UI updates, and debounced directory search.',
            accent: 'cyan',
          },
          {
            layer: 'API & Auth',
            title: 'Express.js + JWT Middleware',
            detail: 'Role verification guards, request payload validation, and centralized error handler.',
            accent: 'indigo',
          },
          {
            layer: 'Data Layer',
            title: 'MongoDB + Mongoose',
            detail: 'Indexed user profiles, referral listings, and mentorship request documents.',
            accent: 'emerald',
          },
        ],
        challenges: [
          {
            challenge: 'Preventing unauthorized referral posting or unverified alumni impersonation.',
            solution:
              'Implemented an admin verification flag on alumni accounts and enforced role-level middleware checks on every mutation endpoint.',
          },
          {
            challenge: 'Directory queries slowing down as filter combinations grew.',
            solution:
              'Added compound MongoDB indexes on company, graduationYear, and skills, paired with cursor/page-based pagination.',
          },
        ],
      },
    },
    {
      id: 'shield-her',
      title: 'Shield Her',
      tagline: 'Android Women’s Safety & Live Travel Monitoring App',
      category: 'Mobile / Android',
      roleBadge: 'UI & Frontend Lead',
      year: '2026',
      summary:
        'A Kotlin-based Android safety companion featuring one-tap SOS alerts, live GPS location sharing, Guardian Mode travel tracking, and community-reported safety flags.',
      techStack: ['Kotlin', 'Android SDK', 'Jetpack / XML UI', 'Material 3', 'Fused Location API'],
      githubUrl: 'https://github.com/kavikumar-dev/shield-her',
      accentColor: 'emerald',
      metrics: [
        { label: 'Platform', value: 'Android (Kotlin)' },
        { label: 'SOS Trigger', value: '< 1.2s Flow' },
        { label: 'My Role', value: 'UI & Frontend' },
      ],
      caseStudy: {
        problemStatement:
          'During late commutes or solo travel, existing safety apps often bury emergency actions behind multi-screen menus or fail to give trusted guardians real-time context.',
        realWorldImpact:
          'Designed a calm, high-contrast, thumb-reachable interface where users can trigger SOS in a single gesture, toggle Guardian Mode for route check-ins, and view community safety flags.',
        keyFeatures: [
          'One-tap emergency SOS trigger with visual countdown & instant cancellation guard against false alarms',
          'Guardian Mode dashboard displaying live trip status, ETA, and trusted contact sync',
          'Community Safety Flags map overlay highlighting well-lit zones and user-reported cautions',
          'Accessible Material 3 UI engineered for high-stress, low-light, one-handed usability',
        ],
        architectureFlow: [
          {
            layer: 'Presentation',
            title: 'Kotlin Activities & XML / Material 3',
            detail: 'High-contrast SOS trigger, bottom-sheet guardian controls, and state-driven UI.',
            accent: 'emerald',
          },
          {
            layer: 'Device Services',
            title: 'Fused Location & Permissions',
            detail: 'Runtime permission handling and battery-conscious background location updates.',
            accent: 'cyan',
          },
          {
            layer: 'Alert Dispatch',
            title: 'SMS / Live Coordinate Payload',
            detail: 'Formats Google Maps coordinate links and dispatches emergency alerts to guardians.',
            accent: 'amber',
          },
        ],
        challenges: [
          {
            challenge: 'Making the SOS button unmistakable without causing accidental triggers in a pocket.',
            solution:
              'Built a press-and-hold / quick-confirm micro-interaction with a 3-second cancelable countdown ring and haptic feedback.',
          },
          {
            challenge: 'Handling Android runtime location permissions gracefully across OS versions.',
            solution:
              'Created a step-by-step permission onboarding sheet explaining why foreground/background location is needed before requesting system dialogs.',
          },
        ],
      },
    },
    {
      id: 'codesync-pad',
      title: 'CodeSync Workspace',
      tagline: 'Real-Time Collaborative Technical Interview Pad',
      category: 'Full-Stack Web',
      roleBadge: 'Full-Stack Engineer',
      year: '2025',
      summary:
        'A browser-based collaborative coding pad built for mock technical interviews, featuring shareable room URLs, language presets, and synced problem prompts.',
      techStack: ['React.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Vite'],
      liveUrl: 'https://codesync-pad-demo.vercel.app',
      githubUrl: 'https://github.com/kavikumar-dev/codesync-workspace',
      accentColor: 'cyan',
      metrics: [
        { label: 'Sync Mode', value: 'Room-Based' },
        { label: 'UI Theme', value: 'IDE Dark' },
        { label: 'Build Tool', value: 'Vite + TS' },
      ],
      caseStudy: {
        problemStatement:
          'Peer mock interviews often rely on screen-sharing a local IDE, making it awkward for the interviewer to annotate code or paste test cases.',
        realWorldImpact:
          'Enables two peers to join a lightweight room link and collaborate on Java/JS/Python snippets with a built-in scratchpad and timer.',
        keyFeatures: [
          'Instant room creation with unique shareable session IDs',
          'Split-pane layout with problem statement panel, monospace editor, and test-case notes',
          'Built-in 45-minute interview countdown timer and quick language template switcher',
        ],
        architectureFlow: [
          {
            layer: 'Editor UI',
            title: 'React + Monospace Workspace',
            detail: 'Keyboard-friendly tab indentation, line numbers, and responsive split panes.',
            accent: 'cyan',
          },
          {
            layer: 'Session Sync',
            title: 'Node.js Room State Server',
            detail: 'Broadcasts document diffs and active participant presence per room.',
            accent: 'indigo',
          },
        ],
        challenges: [
          {
            challenge: 'Preventing cursor jumps when remote updates arrive while typing.',
            solution:
              'Debounced local broadcasts and preserved selection offsets relative to incoming patch boundaries.',
          },
        ],
      },
    },
  ],

  timeline: [
    {
      id: 'edu-be',
      period: '2023 — 2027',
      title: 'B.E. in Computer Science & Engineering',
      organization: 'JP College of Engineering, Tenkasi • CGPA: 6.6',
      type: 'education',
      description:
        'Completed undergraduate studies in Computer Science & Engineering, aiming to leverage full-stack development and problem-solving skills in a software engineering role.',
      tags: ['CGPA: 6.6', 'Core CS', 'Java, C & Python'],
    },
    {
      id: 'edu-hsc',
      period: '2021 — 2022',
      title: 'Higher Secondary Certificate (HSC — Bio Maths)',
      organization: 'Government Boys Higher Secondary School, Kadaiyanallur • 69.67%',
      type: 'education',
      description:
        'Completed Higher Secondary Education (12th) in the Bio-Mathematics stream with 69.67%.',
      tags: ['HSC (12th)', 'Bio Maths', '69.67%'],
    },
    {
      id: 'edu-sslc',
      period: '2019 — 2020',
      title: 'Secondary School Leaving Certificate (SSLC — 10th)',
      organization: 'Government High School, Idaikal • 83.60%',
      type: 'education',
      description:
        'Completed Secondary Education (10th) with 83.60%.',
      tags: ['SSLC (10th)', '83.60%'],
    },
  ],

  codingProfiles: [
    {
      platform: 'LeetCode',
      handle: '@Kavikumar_M',
      url: 'https://leetcode.com/u/Kavikumar_M/',
      primaryStat: '220+',
      primaryLabel: 'Problems Solved',
      secondaryStat: 'Easy / Medium / Hard • Java',
      accent: 'amber',
    },
    {
      platform: 'GeeksforGeeks',
      handle: '@kavi42m4se',
      url: 'https://www.geeksforgeeks.org/profile/kavi42m4se',
      primaryStat: '140+',
      primaryLabel: 'DSA & CS Articles/Solved',
      secondaryStat: 'Trees, DP, Graphs & DBMS',
      accent: 'emerald',
    },
    {
      platform: 'HackerRank',
      handle: '@kavi426411',
      url: 'https://www.hackerrank.com/profile/kavi426411',
      primaryStat: '5★',
      primaryLabel: 'Java & SQL Badges',
      secondaryStat: 'Problem Solving Certified',
      accent: 'cyan',
    },
    {
      platform: 'GitHub',
      handle: '@kavikumar-dev',
      url: 'https://github.com/kavikumar-dev',
      primaryStat: '15+',
      primaryLabel: 'Public Repositories',
      secondaryStat: 'MERN, Kotlin & TypeScript',
      accent: 'indigo',
    },
  ],

  dsaTopics: [
    'Arrays & Hashing',
    'Two Pointers & Sliding Window',
    'Trees & Binary Search Trees',
    'Graphs (BFS / DFS / Dijkstra)',
    'Dynamic Programming',
    'Recursion & Backtracking',
    'Stacks, Queues & Heaps',
    'SQL Joins & Indexing',
  ],
};
