export const PROFILE = {
  name: 'S Charan Babu',
  shortCode: 'SCB',
  location: 'Bengaluru, India',
  headline: 'Providing the best engineering experience.',
  summary:
    "I'm S Charan Babu, a 2026 BCA graduate (8.22/10.0 CGPA) from Krupanidhi Degree College, Bengaluru, focused on backend infrastructure, full-stack web engineering, AI/ML data pipelines, and data analytics. During my AI Engineering internship at Networkers Home, I engineered automated preprocessing and cross-validation pipelines that boosted predictive accuracy by 20% and ranked in the top 5% of internal engineering assessments. I also build containerized, CI/CD-gated platforms (85%+ JUnit coverage, 100+ concurrent requests, sub-150ms API latency) and won the Best Project Award for cutting processing latency by 30%.",
  email: 'scharanbabu9964@gmail.com',
  github: 'https://github.com/scharanbabu9964-cmyk',
  githubHandle: 'github.com/scharanbabu9964-cmyk',
  linkedin: 'https://www.linkedin.com/in/scharan-babu9964',
  linkedinHandle: 'linkedin.com/in/scharan-babu9964',
  resumeUrl: './S_Charan_Babu_Resume.pdf'
};

export const CONSTELLATION_TILES = [
  { name: 'Python', tag: 'PY', accent: '#38bdf8' },
  { name: 'Java', tag: 'JVM', accent: '#a855f7' },
  { name: 'Spring Boot', tag: 'BOOT', accent: '#2dd4bf' },
  { name: 'Docker', tag: 'CTR', accent: '#00d8ff' },
  { name: 'Kubernetes', tag: 'K8S', accent: '#818cf8' },
  { name: 'Jenkins', tag: 'CI/CD', accent: '#f472b6' },
  { name: 'AWS', tag: 'EC2/S3', accent: '#38bdf8' },
  { name: 'PostgreSQL', tag: 'SQL', accent: '#2dd4bf' },
  { name: 'React', tag: 'UI', accent: '#a855f7' },
  { name: 'Redis', tag: 'CACHE', accent: '#00d8ff' }
];

export const PROJECTS = [
  {
    id: 'smartlot',
    name: 'SmartLot',
    deviceTag: 'DEPLOY_01 // CI/CD GATED PARKING SYSTEM',
    metric: '85%+ JUnit Gate · 100+ Concurrent Reqs',
    summary:
      'End-to-end reservation backend with Spring Boot REST APIs, Jenkins & GitLab CI pipelines, and real-time Recharts geospatial occupancy maps.',
    codeFile: 'Jenkinsfile · SmartLotController.java',
    codeLines: [
      'pipeline { agent any',
      '  stage("Test Gate") { junit coverage >= 85% }',
      '  stage("Bench") { target: "100+ concurrent reqs" }',
      '  stage("Deploy") { container("smartlot-api") }'
    ],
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
    name: 'VisionChef',
    deviceTag: 'DEPLOY_02 // CONTAINERIZED AI PLATFORM',
    metric: 'Sub-150ms Upload Latency · Multi-Stage Docker',
    summary:
      'Decoupled full-stack culinary AI platform with multi-stage Docker builds, JWT authentication, and multi-tier RBAC.',
    codeFile: 'Dockerfile · authMiddleware.js',
    codeLines: [
      'FROM node:20-alpine AS builder',
      'RUN npm ci && npm run build',
      'app.post("/upload", jwtGuard, rbac(["admin"]),',
      '  asyncHandler) // latency < 150ms'
    ],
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
    name: 'Final Year Capstone Suite',
    deviceTag: 'DEPLOY_03 // BEST PROJECT AWARD (DEC 2025)',
    metric: '-30% Processing Latency · +20% Output Accuracy',
    summary:
      'Led a developer team to ship 3 production-grade React web apps, re-architecting data structures and validation layers.',
    codeFile: 'dataPipeline.js · validator.js',
    codeLines: [
      'const indexMap = buildLookupIndex(records);',
      '// eliminated redundant O(n^2) scans -> -30% latency',
      'const verified = validateSchema(payload);',
      '// structured validation -> +20% accuracy'
    ],
    isPlaceholder: false,
    problem:
      'Data retrieval workflows suffered from redundant iterations and unvalidated payloads, creating processing bottlenecks and inconsistent application output.',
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
    name: 'MediTriage-AI',
    deviceTag: 'DEPLOY_04 // CONCEPT PLACEHOLDER',
    metric: 'Placeholder Entry — Add Verified Metrics',
    summary:
      'AI-assisted triage workflow concept. [Placeholder summary — add verified problem, features, and links when ready.]',
    codeFile: 'triage_service.py // placeholder',
    codeLines: [
      '# Placeholder module for MediTriage-AI',
      'def evaluate_intake(payload: dict):',
      '    # Add verified triage logic & metrics',
      '    return {"status": "placeholder"}'
    ],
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

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    items: ['Java', 'Python', 'SQL', 'C++', 'JavaScript (ES6+)']
  },
  {
    title: 'Backend, Data & Caching',
    items: ['Spring Boot', 'Spring MVC', 'Node.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'MySQL', 'Redis', 'JWT & RBAC']
  },
  {
    title: 'Cloud, DevOps & AI/ML',
    items: ['Docker', 'Kubernetes', 'AWS (EC2, S3)', 'Jenkins', 'GitLab CI', 'Git', 'JUnit', 'Postman', 'Scikit-learn', 'Pandas', 'NumPy']
  }
];

export const EXPERIENCE = {
  role: 'AI Engineering Intern',
  company: 'Networkers Home (Victor Chasex Pvt. Ltd.)',
  location: 'Bengaluru, India',
  period: 'Feb 2026 – Mar 2026',
  highlights: [
    'Engineered automated data preprocessing, outlier detection, and feature extraction pipelines using Python, Pandas, and Scikit-learn for production modeling.',
    'Refined data cleaning, imputation, and cross-validation workflows, boosting model predictive accuracy by 20% across internal enterprise benchmark evaluations.',
    'Ranked in the top 5% of candidates across internal engineering assessments, demonstrating strong algorithmic problem-solving and system implementation skills.',
    'Collaborated with cross-functional engineers in daily Agile stand-ups, maintaining modular Git version control, unit tests, and technical documentation for delivery handoffs.'
  ]
};

export const EDUCATION = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Krupanidhi Degree College, Bengaluru',
    period: '2023 – 2026',
    score: 'CGPA: 8.22 / 10.0'
  },
  {
    degree: 'Pre-University Course (PUC) – CEBA',
    institution: 'St. Francis PU College, Bengaluru',
    period: '2021 – 2023',
    score: 'Score: 89.0%'
  }
];

export const CERTIFICATIONS = [
  { title: 'Best Project Award — Final Year Technical Presentation, Krupanidhi Degree College', date: 'Dec 2025' },
  { title: 'AI Internship Certification — Networkers Home / Victor Chasex Pvt. Ltd.', date: '2026' },
  { title: 'GenAI Data Analytics Job Simulation — Tata', date: '2026' }
];
