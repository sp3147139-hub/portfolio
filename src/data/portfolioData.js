export const PERSONAL_INFO = {
  name: 'Suhas Patil',
  role: 'Software Engineer & AI/ML Developer',
  tagline:
    'Building intelligent systems, algorithm visualizers, and cross-platform applications with Python, React, and Flutter.',
  location: 'Pune, Maharashtra, India',
  university: 'DPGU School of Technology and Research',
  graduationYear: '2029',
  github: 'https://github.com/sp3147139-hub',
  linkedin: 'https://www.linkedin.com/in/suhas-patil-877986327',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'ai-data',
    title: 'AI, Data & Core CS',
    description:
      'Foundational problem-solving, machine learning workflows, and structured data querying.',
    skills: [
      {
        name: 'Python',
        level: 'Core Language',
        detail: 'Scripting, algorithm modeling, and AI/ML pipelines',
      },
      {
        name: 'AI / ML',
        level: 'Specialization',
        detail: 'Applied machine learning, autonomous agent workflows, and data analysis',
      },
      {
        name: 'Data Structures & Algorithms',
        level: 'Core CS',
        detail: 'Trees, graphs, dynamic programming, and complexity optimization',
      },
      {
        name: 'SQL',
        level: 'Data Layer',
        detail: 'Relational schema design, joins, aggregations, and querying',
      },
    ],
  },
  {
    id: 'app-dev',
    title: 'Web, Mobile & Cloud',
    description:
      'Modern interfaces and real-time cloud-backed applications across web and mobile.',
    skills: [
      {
        name: 'React',
        level: 'Frontend',
        detail: 'Component-driven UIs, hooks, state management, and responsive layouts',
      },
      {
        name: 'Flutter',
        level: 'Cross-Platform',
        detail: 'Native-compiled mobile interfaces and travel-focused UX flows',
      },
      {
        name: 'Firebase',
        level: 'Backend & Auth',
        detail: 'Authentication, Firestore real-time data, and cloud app integration',
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'multimodal-attendance-engagement-agent',
    title: 'Multimodal Attendance & Engagement Agent',
    subtitle: 'AI-Powered Classroom Intelligence & Session Analytics',
    status: 'Featured Project',
    featured: true,
    description:
      'An AI-powered classroom intelligence system that combines computer vision and aggregate classroom audio activity analysis to support attendance tracking, heuristic engagement estimation, session analytics, and rule-based teaching recommendations—without claiming scientifically validated attention measurements or individual speaker identification.',
    highlights: [
      'Computer vision-based attendance tracking and heuristic visual engagement indicators',
      'Aggregate classroom audio activity analysis (no individual speaker identification) with multimodal signal fusion',
      'Session analytics visualizations, rule-based teaching recommendations, and local SQLite data storage',
    ],
    features: [
      'Computer vision-based attendance tracking',
      'Heuristic visual engagement indicators',
      'Aggregate classroom audio activity analysis',
      'Multimodal signal fusion',
      'Session analytics & Matplotlib visualizations',
      'Rule-based teaching recommendations',
      'Local SQLite data storage',
    ],
    techStack: [
      'Python',
      'OpenCV',
      'MediaPipe',
      'NumPy',
      'Matplotlib',
      'SQLite',
      'Flask',
      'HTML / CSS / JS',
      'pytest',
    ],
    githubUrl:
      'https://github.com/sp3147139-hub/Multimodal-Attendance-And-Engagement-Agent',
    accent: 'from-[#2563EB]/40 via-[#3B82F6]/25 to-[#60A5FA]/10',
  },
  {
    id: 'algovision-ai',
    title: 'AlgoVision-AI',
    subtitle: 'Python-Based Data Structures & Algorithms Visualizer',
    status: 'In Development',
    description:
      'An interactive visualization tool designed to demystify how core data structures and algorithms execute step by step, helping learners build intuition for time and space complexity.',
    highlights: [
      'Step-by-step execution tracing for sorting, searching, and graph traversal algorithms',
      'Python-driven state transitions with clear visual feedback on comparisons and swaps',
      'Built to bridge theoretical DSA concepts with intuitive visual debugging',
    ],
    techStack: ['Python', 'Data Structures & Algorithms', 'AI/ML'],
    githubUrl: 'https://github.com/sp3147139-hub',
    accent: 'from-blue-500/20 via-cyan-500/10 to-transparent',
  },
  {
    id: 'buddygo',
    title: 'BuddyGo',
    subtitle: 'Cross-Platform Travel Companion App',
    status: 'In Development',
    description:
      'A mobile travel companion application built with Flutter and Firebase to help travelers organize itineraries, coordinate trips, and access real-time trip updates in one place.',
    highlights: [
      'Cross-platform mobile UI engineered with Flutter for smooth navigation',
      'Real-time data synchronization and user authentication powered by Firebase',
      'Structured around practical trip planning and companion coordination workflows',
    ],
    techStack: ['Flutter', 'Firebase', 'Dart'],
    githubUrl: 'https://github.com/sp3147139-hub',
    accent: 'from-indigo-500/20 via-blue-500/10 to-transparent',
  },
  {
    id: 'datagenius',
    title: 'DataGenius',
    subtitle: 'Autonomous AI Data Analyst',
    status: 'In Development',
    description:
      'An autonomous AI data analysis project focused on automating exploratory data analysis, generating SQL/Python insights, and surfacing clear patterns from raw datasets.',
    highlights: [
      'Automated dataset profiling, cleaning workflows, and anomaly inspection',
      'Combines Python analytical tooling with SQL querying and AI-assisted reasoning',
      'Focused on turning raw tabular data into structured, actionable summaries',
    ],
    techStack: ['Python', 'AI/ML', 'SQL'],
    githubUrl: 'https://github.com/sp3147139-hub',
    accent: 'from-sky-500/20 via-blue-600/10 to-transparent',
  },
];

export const EDUCATION = [
  {
    institution: 'DPGU School of Technology and Research',
    degree: 'Bachelor of Technology (B.Tech) — Computer Science & Engineering',
    location: 'Pune, Maharashtra, India',
    period: 'Expected Graduation: 2029',
    status: 'Currently Pursuing',
    focusAreas: [
      'Data Structures & Algorithms',
      'Artificial Intelligence & Machine Learning',
      'Database Management & SQL',
      'Software Engineering & Application Development',
    ],
  },
];

export const CERTIFICATION_TRACKS = [
  {
    title: 'Python & Data Structures Mastery',
    provider: 'Self-Directed & Academic Track',
    status: 'Active Learning',
    description:
      'Focused on algorithmic problem solving, graph & tree structures, and clean Pythonic implementations.',
  },
  {
    title: 'Applied AI / Machine Learning Foundations',
    provider: 'Academic & Project-Based Track',
    status: 'Active Learning',
    description:
      'Building hands-on foundations in data preprocessing, model evaluation, and autonomous AI workflows.',
  },
  {
    title: 'Cross-Platform & Cloud App Engineering',
    provider: 'Flutter, React & Firebase Track',
    status: 'Active Learning',
    description:
      'Developing full-stack web and mobile architectures with real-time cloud databases and modern UI systems.',
  },
];
