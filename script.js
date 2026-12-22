'use strict';

(function () {
  const META_THEME = document.querySelector('meta[name="color-scheme"]');
  const THEME_TOGGLE = document.getElementById('theme-toggle');
  const THEME_LABEL = document.getElementById('theme-label');
  const THEME_STORAGE_KEY = 'portfolio-theme';
  const TEMPLATE_STORAGE_KEY = 'portfolio-template';

  const TEMPLATE_NAMES = {
    cyber: 'ACTIVE: CYBER MECHA HUD',
    shonen: 'ACTIVE: SHONEN ARCADE UI',
    system: 'ACTIVE: SYSTEM RPG WINDOW'
  };

  function getActiveTheme() {
    return META_THEME && META_THEME.content === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    if (!META_THEME) return;
    META_THEME.content = theme;
    document.documentElement.dataset.theme = theme;
    if (THEME_TOGGLE && THEME_LABEL) {
      const isLight = theme === 'light';
      THEME_TOGGLE.setAttribute('aria-pressed', String(isLight));
      THEME_TOGGLE.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
      THEME_LABEL.textContent = isLight ? 'LIGHT HUD' : 'DARK HUD';
    }
  }

  applyTheme(getActiveTheme());

  if (THEME_TOGGLE) {
    THEME_TOGGLE.addEventListener('click', () => {
      const nextTheme = getActiveTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch (e) {
        // Ignore storage errors
      }
    });
  }

  // Template Switcher (3 Distinct UX Templates)
  const templateButtons = document.querySelectorAll('[data-template-choice]');
  const templateStatus = document.getElementById('template-status');

  function applyTemplate(tpl) {
    const valid = TEMPLATE_NAMES[tpl] ? tpl : 'cyber';
    document.documentElement.dataset.template = valid;
    templateButtons.forEach((btn) => {
      const selected = btn.dataset.templateChoice === valid;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });
    if (templateStatus) {
      templateStatus.textContent = TEMPLATE_NAMES[valid];
    }
  }

  applyTemplate(document.documentElement.dataset.template || 'cyber');

  templateButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.templateChoice;
      applyTemplate(chosen);
      try {
        localStorage.setItem(TEMPLATE_STORAGE_KEY, chosen);
      } catch (e) {
        // Ignore storage errors
      }
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === THEME_STORAGE_KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
      applyTheme(event.newValue);
    }
    if (event.key === TEMPLATE_STORAGE_KEY && TEMPLATE_NAMES[event.newValue]) {
      applyTemplate(event.newValue);
    }
  });

  // Mobile Stage Drawer Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobilePanel = document.getElementById('mobile-nav-panel');
  if (mobileBtn && mobilePanel) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = !mobilePanel.hidden;
      mobilePanel.hidden = isOpen;
      mobileBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobilePanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobilePanel.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Pipeline Scroll Spy
  const stageOrder = ['about', 'skills', 'experience', 'projects', 'contact'];
  const stageLinks = document.querySelectorAll('[data-stage]');
  const sections = document.querySelectorAll('[data-stage-section]');
  const progressFill = document.getElementById('pipeline-progress');

  function setActiveStage(stageId) {
    stageLinks.forEach((link) => {
      const matches = link.dataset.stage === stageId;
      link.classList.toggle('is-active', matches);
      if (matches) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (progressFill) {
      const idx = stageOrder.indexOf(stageId);
      const pct = idx >= 0 ? ((idx + 1) / stageOrder.length) * 100 : 20;
      progressFill.style.width = `${pct}%`;
    }
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveStage(visible[0].target.dataset.stageSection);
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.15, 0.4, 0.7]
      }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Reliable Email Copy + Multi-Channel Composer Dialog
  const EMAIL_ADDRESS = 'scharanbabu9964@gmail.com';
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  const emailDialog = document.getElementById('email-dialog');
  const modalCopyBtn = document.getElementById('modal-copy-email');
  const modalCopyStatus = document.getElementById('modal-copy-status');
  const subjectInput = document.getElementById('email-subject');
  const bodyInput = document.getElementById('email-body');
  const gmailLink = document.getElementById('gmail-compose-link');
  const outlookLink = document.getElementById('outlook-compose-link');
  const mailtoLink = document.getElementById('mailto-compose-link');

  async function copyEmailToClipboard(statusTarget) {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      if (statusTarget) statusTarget.textContent = `COPIED: ${EMAIL_ADDRESS}`;
    } catch (e) {
      if (statusTarget) statusTarget.textContent = `EMAIL: ${EMAIL_ADDRESS}`;
    }
  }

  function updateEmailLinks() {
    const subject = encodeURIComponent((subjectInput && subjectInput.value) || 'SDE Infrastructure Opportunity');
    const body = encodeURIComponent((bodyInput && bodyInput.value) || '');
    if (gmailLink) {
      gmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}&su=${subject}&body=${body}`;
    }
    if (outlookLink) {
      outlookLink.href = `https://outlook.live.com/mail/0/deeplink/compose?to=${EMAIL_ADDRESS}&subject=${subject}&body=${body}`;
    }
    if (mailtoLink) {
      mailtoLink.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
    }
  }

  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', () => copyEmailToClipboard(copyStatus));
  }

  if (modalCopyBtn && modalCopyStatus) {
    modalCopyBtn.addEventListener('click', () => copyEmailToClipboard(modalCopyStatus));
  }

  if (subjectInput) subjectInput.addEventListener('input', updateEmailLinks);
  if (bodyInput) bodyInput.addEventListener('input', updateEmailLinks);
  updateEmailLinks();

  document.querySelectorAll('.open-email-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!emailDialog) return;
      updateEmailLinks();
      if (modalCopyStatus) modalCopyStatus.textContent = '';
      emailDialog.showModal();
    });
  });

  // Case Study Data (Strictly from S Charan Babu's resume)
  const CASE_STUDIES = {
    smartlot: {
      tag: 'DEPLOY #01 // CI/CD GATED RESERVATION PLATFORM',
      title: 'SmartLot — Smart Parking Management System',
      problem:
        'Manual parking reservations lacked multi-role workflow automation across drivers, hosts, and administrators, real-time occupancy visibility, and automated quality gates before code reached deployment.',
      approach:
        'Built an end-to-end Spring Boot REST API platform with automated workflows and interactive Recharts + geospatial map dashboards. Enforced Git branch protection alongside Jenkins and GitLab CI pipelines running automated builds, JUnit test gates, and container deployments.',
      result:
        'Benchmarked to support 100+ concurrent requests while enforcing 85%+ automated JUnit test coverage gates prior to every container release.',
      stack: ['Java', 'Spring Boot', 'React', 'Jenkins', 'GitLab CI', 'JUnit', 'Recharts'],
      svg: `
        <svg viewBox="0 0 720 210" role="img" aria-labelledby="svg-smartlot-title">
          <title id="svg-smartlot-title">SmartLot CI/CD and Spring Boot Architecture</title>
          <defs>
            <marker id="arrow-sl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"></path>
            </marker>
          </defs>
          <rect x="14" y="28" width="142" height="62" rx="4" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="85" y="54" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">GIT BRANCH</text>
          <text x="85" y="73" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">Protected PRs</text>

          <line x1="156" y1="59" x2="196" y2="59" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-sl)"/>

          <rect x="198" y="28" width="160" height="62" rx="4" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="278" y="54" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">JENKINS / GITLAB CI</text>
          <text x="278" y="73" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">JUnit 85%+ Gate</text>

          <line x1="358" y1="59" x2="398" y2="59" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-sl)"/>

          <rect x="400" y="28" width="145" height="62" rx="4" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="472" y="54" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">SPRING BOOT API</text>
          <text x="472" y="73" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">100+ Concurrent Reqs</text>

          <line x1="545" y1="59" x2="582" y2="59" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-sl)"/>

          <rect x="584" y="28" width="122" height="62" rx="4" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="645" y="54" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">CONTAINER</text>
          <text x="645" y="73" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">Release Target</text>

          <line x1="472" y1="90" x2="472" y2="128" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-sl)"/>

          <rect x="198" y="130" width="508" height="58" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" stroke-width="1.5"/>
          <text x="452" y="154" text-anchor="middle" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">REACT + RECHARTS + GEOSPATIAL MAP UI</text>
          <text x="452" y="173" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">Drivers · Hosts · Administrators — Real-Time Occupancy Monitoring</text>
        </svg>
      `
    },
    visionchef: {
      tag: 'DEPLOY #02 // CONTAINERIZED AI FULL-STACK PLATFORM',
      title: 'VisionChef — AI-Powered Culinary Platform',
      problem:
        'Full-stack AI media platforms often suffer from slow blocking file uploads, runtime environment drift between developer machines and deployment hosts, and exposed administrative routes.',
      approach:
        'Architected a decoupled React frontend and Node.js / Express REST backend handling asynchronous multipart file uploads. Containerized both services with multi-stage Docker builds and secured endpoints with JWT authentication and multi-tier Role-Based Access Control (RBAC).',
      result:
        'Achieved sub-150ms asynchronous multipart upload response latency, eliminated runtime environment discrepancies via reproducible multi-stage containers, and protected administrative assets with RBAC.',
      stack: ['React', 'Node.js', 'Express.js', 'Docker', 'REST APIs', 'JWT', 'RBAC'],
      svg: `
        <svg viewBox="0 0 720 210" role="img" aria-labelledby="svg-visionchef-title">
          <title id="svg-visionchef-title">VisionChef Docker Multi-Stage and RBAC Architecture</title>
          <defs>
            <marker id="arrow-vc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"></path>
            </marker>
          </defs>
          <rect x="16" y="34" width="150" height="66" rx="4" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="91" y="60" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">REACT CONTAINER</text>
          <text x="91" y="80" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">Multi-Stage Build</text>

          <line x1="166" y1="67" x2="216" y2="67" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-vc)"/>

          <rect x="218" y="34" width="156" height="66" rx="4" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="296" y="60" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">JWT + RBAC GUARD</text>
          <text x="296" y="80" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">Multi-Tier Auth</text>

          <line x1="374" y1="67" x2="424" y2="67" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-vc)"/>

          <rect x="426" y="34" width="278" height="66" rx="4" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="565" y="60" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">NODE / EXPRESS CONTAINER</text>
          <text x="565" y="80" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">Async Multipart Uploads (&lt;150ms)</text>

          <rect x="16" y="130" width="688" height="54" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" stroke-width="1.5"/>
          <text x="360" y="153" text-anchor="middle" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">REPRODUCIBLE DOCKER RUNTIME</text>
          <text x="360" y="171" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">Decoupled Frontend &amp; Backend Images · Zero Environment Drift</text>
        </svg>
      `
    },
    capstone: {
      tag: 'DEPLOY #03 // BEST PROJECT AWARD (DEC 2025)',
      title: 'Final Year Capstone Project — Lead Developer',
      problem:
        'Client-side data retrieval workflows suffered from redundant iterations and unvalidated payloads, creating processing bottlenecks and inconsistent application output.',
      approach:
        'Led a developer team at Krupanidhi Degree College to design and deploy 3 production-grade web applications in React and JavaScript (ES6+). Re-architected underlying data structures to eliminate redundant loops and introduced structured data validation layers.',
      result:
        'Reduced processing latency by 30%, improved output accuracy by 20%, and presented the architecture to a faculty panel—winning the Best Project Award (Dec 2025).',
      stack: ['React', 'JavaScript (ES6+)', 'REST APIs', 'Data Structures', 'Validation Layers'],
      svg: `
        <svg viewBox="0 0 720 210" role="img" aria-labelledby="svg-capstone-title">
          <title id="svg-capstone-title">Final Year Capstone Optimization Architecture</title>
          <defs>
            <marker id="arrow-cp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"></path>
            </marker>
          </defs>
          <rect x="16" y="34" width="190" height="68" rx="4" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="111" y="60" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">REST CLIENT LAYER</text>
          <text x="111" y="80" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">3 React Web Apps</text>

          <line x1="206" y1="68" x2="256" y2="68" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-cp)"/>

          <rect x="258" y="34" width="210" height="68" rx="4" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="363" y="60" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">DATA STRUCTURE ENGINE</text>
          <text x="363" y="80" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">-30% Processing Latency</text>

          <line x1="468" y1="68" x2="518" y2="68" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-cp)"/>

          <rect x="520" y="34" width="184" height="68" rx="4" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="612" y="60" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">VALIDATION LAYER</text>
          <text x="612" y="80" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">+20% Output Accuracy</text>

          <rect x="16" y="130" width="688" height="54" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" stroke-width="1.5"/>
          <text x="360" y="153" text-anchor="middle" fill="var(--text-primary)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">FACULTY PANEL REVIEW // DEC 2025</text>
          <text x="360" y="171" text-anchor="middle" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-size="11">Awarded Best Project Award — Krupanidhi Degree College</text>
        </svg>
      `
    }
  };

  const caseDialog = document.getElementById('case-study-dialog');
  const dialogTag = document.getElementById('dialog-project-tag');
  const dialogTitle = document.getElementById('dialog-project-title');
  const dialogProblem = document.getElementById('dialog-problem');
  const dialogApproach = document.getElementById('dialog-approach');
  const dialogArchitecture = document.getElementById('dialog-architecture');
  const dialogResult = document.getElementById('dialog-result');
  const dialogStack = document.getElementById('dialog-stack');

  function openCaseStudy(projectKey) {
    const data = CASE_STUDIES[projectKey];
    if (!data || !caseDialog) return;

    dialogTag.textContent = data.tag;
    dialogTitle.textContent = data.title;
    dialogProblem.textContent = data.problem;
    dialogApproach.textContent = data.approach;
    dialogArchitecture.innerHTML = data.svg;
    dialogResult.textContent = data.result;

    dialogStack.replaceChildren(
      ...data.stack.map((tech) => {
        const li = document.createElement('li');
        li.textContent = tech;
        return li;
      })
    );

    caseDialog.showModal();
  }

  document.querySelectorAll('.case-study-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openCaseStudy(btn.dataset.project);
    });
  });

  // Shared dialog close + Safari light-dismiss fallback
  [caseDialog, emailDialog].forEach((dlg) => {
    if (!dlg) return;
    dlg.addEventListener('close', () => {
      dlg.returnValue = '';
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dlg.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      dlg.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) {
          dlg.close();
        }
      });
    }
  });
})();
