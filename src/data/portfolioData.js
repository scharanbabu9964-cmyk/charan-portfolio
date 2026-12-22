export const PROFILE = {
  name: 'S Charan Babu',
  shortCode: 'SCB',
  headline: 'I build full-stack and AI-powered web apps',
  subheadline:
    '2026 BCA graduate in Bengaluru seeking software engineering, infrastructure, and data analytics roles.',
  email: 'scharanbabu9964@gmail.com',
  github: 'https://github.com/scharanbabu9964-cmyk',
  githubHandle: 'github.com/scharanbabu9964-cmyk',
  linkedin: 'https://www.linkedin.com/in/scharan-babu9964',
  linkedinHandle: 'linkedin.com/in/scharan-babu9964',
  resumeUrl: './S_Charan_Babu_Resume.pdf'
};

export const CIRCUIT_NODES = [
  { id: 'projects', label: 'Projects', sub: '03 DEVICES', color: '#FFB020' },
  { id: 'skills', label: 'Skills', sub: 'KEYCAP MATRIX', color: '#2DD4BF' },
  { id: 'experience', label: 'Experience', sub: 'NH INTERNSHIP', color: '#2DD4BF' },
  { id: 'education', label: 'Education', sub: 'BCA 2023-2026', color: '#FFB020' },
  { id: 'contact', label: 'Contact', sub: 'I/O BUS', color: '#2DD4BF' }
];

export const PROJECTS = [
  {
    id: 'meditriage-ai',
    name: 'MediTriage-AI',
    deviceTag: 'DEV_01 // AI TRIAGE MODULE',
    summary:
      'AI-assisted triage and healthcare workflow concept project. [Project summary placeholder — add verified description and outcomes when ready.]',
    isPlaceholder: true,
    problem:
      '[Problem Placeholder] Describe the specific patient intake or clinical triage bottleneck MediTriage-AI addresses once finalized.',
    features: [
      '[Feature Placeholder 1] Symptom intake & structured triage workflow (add verified implementation details)',
      '[Feature Placeholder 2] Priority routing & clinician dashboard view',
      '[Feature Placeholder 3] Input validation and audit logging'
    ],
    techStack: ['Python', 'React', 'REST APIs', '[Add verified ML / DB tools]'],
    demoUrl: null,
    demoLabel: '[Demo URL Placeholder — Add Deployed Link]',
    githubUrl: 'https://github.com/scharanbabu9964-cmyk',
    githubLabel: 'github.com/scharanbabu9964-cmyk (Repo link placeholder)'
  },
  {
    id: 'visionchef',
    name: 'VisionChef',
    deviceTag: 'DEV_02 // CONTAINERIZED AI PLATFORM',
    summary:
      'AI-powered culinary full-stack platform with decoupled REST backend, multi-stage Docker builds, JWT + RBAC, and sub-150ms async uploads.',
    isPlaceholder: false,
    problem:
      'Full-stack AI media applications often face blocking multipart file upload bottlenecks, environment drift between local and deployment hosts, and unprotected administrative endpoints.',
    features: [
      'Decoupled React frontend & Node.js/Express REST API handling asynchronous multipart file uploads at sub-150ms response latency',
      'Containerized frontend and backend services using Docker with reproducible multi-stage builds',
      'Multi-tier Role-Based Access Control (RBAC) and secure JWT authentication protecting admin routes and user assets'
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'Docker', 'REST APIs', 'JWT', 'RBAC'],
    demoUrl: null,
    demoLabel: '[Demo URL Placeholder — Add Deployed Link]',
    githubUrl: 'https://github.com/scharanbabu9964-cmyk',
    githubLabel: 'github.com/scharanbabu9964-cmyk (Profile — add repo slug)'
  },
  {
    id: 'smartlot',
    name: 'SmartLot',
    deviceTag: 'DEV_03 // CI/CD GATED PARKING SYSTEM',
    summary:
      'Smart parking management system with Spring Boot REST APIs, Jenkins & GitLab CI pipelines, 85%+ JUnit coverage gates, and 100+ concurrent request benchmarks.',
    isPlaceholder: false,
    problem:
      'Manual parking coordination lacked automated multi-role workflows across drivers, hosts, and admins, real-time occupancy visibility, and automated release quality gates.',
    features: [
      'Automated build, JUnit testing, and container deployment pipelines via Jenkins and GitLab CI enforcing Git branch protection and 85%+ test coverage gates',
      'End-to-end reservation backend with Spring Boot REST APIs benchmarked to support 100+ concurrent requests',
      'Interactive Recharts analytics dashboards and geospatial map interfaces for real-time occupancy monitoring'
    ],
    techStack: ['Java', 'Spring Boot', 'React', 'Jenkins', 'GitLab CI', 'JUnit', 'Recharts'],
    demoUrl: null,
    demoLabel: '[Demo URL Placeholder — Add Deployed Link]',
    githubUrl: 'https://github.com/scharanbabu9964-cmyk',
    githubLabel: 'github.com/scharanbabu9964-cmyk (Profile — add repo slug)'
  }
];

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    accent: 'amber',
    items: ['Java', 'Python', 'SQL', 'C++', 'JavaScript']
  },
  {
    title: 'Backend and data',
    accent: 'teal',
    items: ['Spring Boot', 'PostgreSQL', 'MySQL', 'Redis']
  },
  {
    title: 'Cloud and tools',
    accent: 'amber',
    items: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Git']
  }
];

export const EXPERIENCE = {
  role: 'AI and Machine Learning Intern',
  company: 'NH Networkers Home (Victor Chasex Pvt. Ltd.)',
  location: 'Bengaluru, India',
  period: 'Feb 2026 – Mar 2026',
  highlights: [
    'Engineered automated data preprocessing, outlier detection, and feature extraction pipelines using Python, Pandas, and Scikit-learn for production modeling.',
    'Refined data cleaning, imputation, and cross-validation workflows, boosting model predictive accuracy by 20% across internal enterprise benchmark evaluations.',
    'Ranked in the top 5% of candidates across internal engineering assessments.',
    'Collaborated in daily Agile stand-ups, maintaining modular Git version control, unit tests, and technical documentation for delivery handoffs.'
  ]
};

export const EDUCATION = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Krupanidhi Degree College, Bengaluru',
    period: '2023 – 2026',
    score: 'CGPA: 8.22 / 10'
  },
  {
    degree: 'Pre-University Course (PUC) – CEBA',
    institution: 'St. Francis PU College, Bengaluru',
    period: '2021 – 2023',
    score: 'Score: 89.0%'
  }
];
