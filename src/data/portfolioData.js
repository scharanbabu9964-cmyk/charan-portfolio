export const PROFILE = {
  name: 'S Charan Babu',
  shortCode: 'SCB',
  location: 'Bengaluru, India',
  degree: 'BCA · Krupanidhi Degree College (CGPA 8.22 / 10)',
  languages: 'English, Kannada, Hindi, Telugu',
  focus: 'SDE (Infrastructure) · AI Engineer · Data Analyst · Tech Support',
  email: 'scharanbabu9964@gmail.com',
  github: 'https://github.com/scharanbabu9964-cmyk',
  githubHandle: 'github.com/scharanbabu9964-cmyk',
  linkedin: 'https://www.linkedin.com/in/scharan-babu9964',
  linkedinHandle: 'linkedin.com/in/scharan-babu9964',
  resumeUrl: './S_Charan_Babu_Resume.pdf'
};

export const MARQUEE_ITEMS = [
  'PYTHON',
  'JAVA',
  'SPRING BOOT',
  'DOCKER',
  'KUBERNETES',
  'JENKINS',
  'GITLAB CI',
  'AWS (EC2, S3)',
  'POSTGRESQL',
  'MYSQL',
  'REDIS',
  'REACT',
  'NODE.JS',
  'SCIKIT-LEARN',
  'JUNIT'
];

export const PROJECTS = [
  {
    id: 'smartlot',
    name: 'SMARTLOT',
    deviceTag: 'DEPLOY_01 // CI/CD GATED PARKING PLATFORM',
    metric: '85%+',
    metricLabel: 'JUnit coverage gate',
    year: '2026',
    summary:
      'End-to-end reservation backend with Spring Boot REST APIs, Jenkins & GitLab CI pipelines, and real-time Recharts occupancy maps.',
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
    githubLabel: 'github.com/scharanbabu9964-cmyk'
  },
  {
    id: 'visionchef',
    name: 'VISIONCHEF',
    deviceTag: 'DEPLOY_02 // CONTAINERIZED AI PLATFORM',
    metric: '<150ms',
    metricLabel: 'async upload latency',
    year: '2026',
    summary:
      'Decoupled full-stack culinary AI platform with multi-stage Docker builds, JWT authentication, and multi-tier RBAC.',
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
    githubLabel: 'github.com/scharanbabu9964-cmyk'
  },
  {
    id: 'capstone',
    name: 'CAPSTONE SUITE',
    deviceTag: 'DEPLOY_03 // BEST PROJECT AWARD',
    metric: '-30%',
    metricLabel: 'processing latency',
    year: 'Dec 2025',
    summary:
      'Led a developer team to ship 3 production-grade React web apps, re-architecting data structures and validation layers (+20% accuracy).',
    isPlaceholder: false,
    problem:
      'Client-side data retrieval workflows suffered from redundant iterations and unvalidated payloads, creating processing bottlenecks and inconsistent application output.',
    features: [
      'Led a developer team to design and deploy 3 production-grade web applications in React and JavaScript (ES6+)',
      'Reduced processing latency by 30% by re-architecting underlying data structures and eliminating redundant iterations',
      'Added structured validation layers improving output accuracy by 20%; won Best Project Award at Krupanidhi Degree College'
    ],
    techStack: ['React', 'JavaScript (ES6+)', 'REST APIs', 'Data Structures', 'Validation'],
    demoUrl: null,
    demoLabel: '[Demo URL Placeholder — Add Deployed Link]',
    githubUrl: 'https://github.com/scharanbabu9964-cmyk',
    githubLabel: 'github.com/scharanbabu9964-cmyk'
  },
  {
    id: 'meditriage-ai',
    name: 'MEDITRIAGE-AI',
    deviceTag: 'DEPLOY_04 // CONCEPT PLACEHOLDER',
    metric: 'DRAFT',
    metricLabel: 'placeholder details',
    year: '2026',
    summary:
      'AI-assisted triage workflow concept. [Placeholder summary — add verified problem, features, and links when ready.]',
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
    githubLabel: 'github.com/scharanbabu9964-cmyk (Placeholder)'
  }
];

export const MILESTONES = [
  {
    title: 'AI Engineering Intern',
    subtitle: 'NH Networkers Home (Victor Chasex Pvt. Ltd.) · +20% model accuracy · Top 5% rank',
    date: 'Feb–Mar 2026',
    tag: 'INTERNSHIP'
  },
  {
    title: 'GenAI Data Analytics Simulation',
    subtitle: 'Tata · Enterprise AI analytics & data modeling simulation',
    date: '2026',
    tag: 'CERT'
  },
  {
    title: 'Best Project Award',
    subtitle: 'Final Year Technical Presentation · Krupanidhi Degree College',
    date: 'Dec 2025',
    tag: 'HONOR'
  },
  {
    title: 'BCA Computer Applications',
    subtitle: 'Krupanidhi Degree College, Bengaluru · CGPA 8.22 / 10.0',
    date: '2023–2026',
    tag: 'DEGREE'
  },
  {
    title: 'PUC – CEBA',
    subtitle: 'St. Francis PU College, Bengaluru · Score 89.0%',
    date: '2021–2023',
    tag: 'SCHOOL'
  }
];

export const TOOLKIT_CARDS = [
  {
    index: '01',
    title: 'Cloud, DevOps & Infra',
    description:
      'Automated build, test, and release pipelines with containerization, branch protection, and cloud compute.',
    tags: ['Docker', 'Kubernetes', 'AWS (EC2, S3)', 'Jenkins', 'GitLab CI', 'Git', 'JUnit', 'Postman']
  },
  {
    index: '02',
    title: 'Backend & Data Systems',
    description:
      'RESTful APIs, role-based access control, relational schemas, and low-latency caching layers.',
    tags: ['Java', 'Spring Boot', 'Node.js', 'Express.js', 'PostgreSQL', 'MySQL', 'Redis', 'JWT / RBAC']
  },
  {
    index: '03',
    title: 'AI / ML, Analytics & Core',
    description:
      'High-dimensional preprocessing, feature extraction, cross-validation, and data-structure optimization.',
    tags: ['Python', 'SQL', 'C++', 'JavaScript (ES6+)', 'Scikit-learn', 'Pandas', 'NumPy', 'DSA / OOP']
  }
];
