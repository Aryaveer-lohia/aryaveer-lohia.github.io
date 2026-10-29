/**
 * ============================================================
 * ARYAVEER LOHIA — PORTFOLIO DATA
 * ============================================================
 * Edit this file to update every section of the portfolio.
 * See CONFIGURE.md at the project root for a full guide.
 *
 * Rules for editing:
 * - Only add verified, truthful information.
 * - Set a field to null if the information is unavailable.
 * - Never invent URLs, metrics, or credentials.
 * ============================================================
 */

// ─── PERSONAL INFORMATION ────────────────────────────────────────────────────

export const personalInfo = {
  name: "Aryaveer Lohia",
  initials: "AL",
  role: "Full Stack Web Developer",
  specialization: "Cybersecurity & Web Experiences",
  tagline: "I DESIGN & CODE EXPERIENCES",
  subTagline:
    "Full Stack Web Developer crafting immersive digital experiences with clean code and creative interactions.",
  status: "AVAILABLE FOR FREELANCE",
  statusSub: "LET'S BUILD SOMETHING EPIC",
  location: "Dehradun / Gurugram, India",

  // Update this when you have an accurate count.
  completedProjectsCount: "20+",

  education: [
    {
      institution: "UPES Dehradun",
      degree: "B.Tech in Computer Science Engineering (Cybersecurity)",
      period: "2025 \u2013 2029",
      description:
        "Focusing on core computer science foundations, algorithms, data structures, network security, and secure software development practices.",
    },
    {
      institution: "Suncity School, Gurugram",
      degree: "Senior Secondary (Science & Physical Education)",
      period: "Class of 2025",
      description:
        "Cultivated disciplined problem-solving, analytical thinking, and a scientific approach to computing.",
    },
  ],

  socials: {
    // Replace null values below with your real URLs when available.
    github: "https://github.com/Aryaveer-lohia",
    linkedin: "https://www.linkedin.com/in/aryaveer-lohia-91b535310",
    email: "aryaveerlohia2006@gmail.com",
    instagram: null, // Set to your Instagram URL, e.g. "https://instagram.com/yourusername"
  },

  // Path to your resume PDF inside the /public folder.
  resumePath: "./assets/Aryaveer_Lohia_Resume.pdf",
};

// ─── PROJECTS ────────────────────────────────────────────────────────────────
//
// cardVisualType — controls the SVG illustration on the card.
//   Options: "healing" | "gauamrit" | "typing" | "deepfake"
//
// image — relative path from /public (e.g. "./assets/healing.png"), or null.
//   Screenshots appear as the card background behind the SVG art overlay.
//
// liveUrl — a verified live URL, or null.
// githubUrl — a public GitHub repo URL, or null for private/unavailable.

export const projectsData = [
  {
    id: "healing-handz",
    title: "HEALING HANDZ",
    subtitle: "Physical Therapy Clinic Website & Admin Portal",
    category: "Client \u00b7 Web Platform",
    tag: "LIVE PRODUCTION",
    image: "./assets/healing.png",
    cardVisualType: "healing",

    liveUrl: "https://healinghandz.com",
    githubUrl: null, // Private client repository

    description:
      "A production healthcare web platform built for Healing Handz, a physical therapy clinic. The site enables patients to discover therapy services, submit appointment inquiries, and read client testimonials. A custom administrative content-editing portal lets non-technical clinic staff update service cards, testimonials, and media without engineering intervention.",

    myContribution:
      "Sole developer and UI designer. Designed the visual identity, built the responsive frontend from scratch, engineered the PHP-backed admin portal with authentication, and deployed the platform to production.",

    highlights: [
      "Custom admin portal with authentication — staff update therapies, testimonials, and team bios in real time without touching code",
      "Appointment inquiry system with client-side validation and email notification routing",
      "Service showcase covering orthopedic, sports rehabilitation, geriatric, and paediatric physical therapy",
      "Lightweight vanilla stack (no heavy framework) delivering fast page loads",
      "Fully responsive layout tested across mobile, tablet, and desktop viewports",
    ],

    techStack: ["HTML5", "CSS3 / SCSS", "JavaScript (Vanilla)", "PHP", "JSON File Storage", "Responsive Design"],

    role: "Lead Developer & UI Designer",

    context: {
      type: "Client Project",
      status: "Live in Production",
      year: "2024 \u2013 Present",
    },
  },
  {
    id: "gau-amrit-farms",
    title: "GAU AMRIT FARMS",
    subtitle: "Organic Dairy Startup Website & Subscription Platform",
    category: "Client \u00b7 Startup",
    tag: "IN DEVELOPMENT",
    image: "./assets/gauamrit.jpg",
    cardVisualType: "gauamrit",

    liveUrl: null, // Not publicly deployed — no verified URL yet
    githubUrl: null,

    description:
      "An end-to-end digital platform for Gau Amrit Farms, an organic A2 dairy and farm-fresh startup. The site presents the farm's product range \u2014 A2 milk, bilona ghee, paneer, and cold-pressed organic items \u2014 alongside a daily and weekly delivery subscription planner. An administrative dashboard handles inventory visibility and order management for the farm team.",

    myContribution:
      "Full stack developer and visual designer. Responsible for the editorial brand identity, product catalog architecture, subscription planner UI, and the administrative dashboard backend.",

    highlights: [
      "Editorial product catalog with earthy visual identity reflecting the farm's artisanal, organic brand",
      "Daily and weekly recurring subscription planner for fresh morning deliveries",
      "Administrative dashboard for inventory, delivery-route management, and customer order tracking",
      "Cart state with persistent session storage for uninterrupted browsing",
      "Typography-led design combining Indian heritage aesthetics with modern editorial structure",
    ],

    techStack: ["HTML5", "Modern CSS", "JavaScript (ES6+)", "Node.js / Express", "JSON Storage", "REST-style APIs"],

    role: "Full Stack Developer & Brand Designer",

    context: {
      type: "Client Project",
      status: "Under Active Development",
      year: "2024 \u2013 Present",
    },
  },
  {
    id: "typing-speed-race",
    title: "TYPING SPEED RACE",
    subtitle: "Real-Time Competitive Typing Benchmark & Metrics Engine",
    category: "College \u00b7 Web App",
    tag: "COLLEGE PROJECT",
    image: null,
    cardVisualType: "typing",

    liveUrl: null,
    githubUrl: "https://github.com/Aryaveer-lohia",

    description:
      "A gamified browser-based typing benchmark built as a college project. Implements real-time WPM and CPM calculation, accuracy tracking with error backtracing, and dynamic difficulty passages. The interface draws on a futuristic HUD aesthetic inspired by cyberpunk telemetry dashboards.",

    myContribution:
      "Sole developer. Designed and implemented the keystroke tracking engine, accuracy calculation logic, passage rendering, and the visual HUD interface entirely in vanilla JavaScript.",

    highlights: [
      "High-precision keystroke tracking with millisecond-accurate timestamp deltas for WPM and CPM computation",
      "Live character-level error highlighting with backspace penalty mechanics and net vs. gross WPM",
      "Dynamic passage library with varying difficulty levels to train typing speed progressively",
      "Personal best score persistence and session analytics via browser localStorage",
      "Futuristic cyberpunk HUD aesthetic with custom CSS animations and zero dependencies",
    ],

    techStack: ["JavaScript (ES6+)", "HTML5", "CSS3 Animations", "Web Audio API", "localStorage API"],

    role: "Creator & Frontend Developer",

    context: {
      type: "College Project",
      status: "Completed",
      year: "2025",
    },
  },
  {
    id: "deepfake-detector",
    title: "DEEPFAKE DETECTOR",
    subtitle: "Biometric Artifact & Synthetic Media Forensics System",
    category: "College \u00b7 Cybersecurity",
    tag: "COLLEGE PROJECT",
    image: null,
    cardVisualType: "deepfake",

    liveUrl: null,
    githubUrl: "https://github.com/Aryaveer-lohia",

    description:
      "An academic cybersecurity and computer vision project aimed at identifying AI-generated synthetic media and facial manipulation. The system examines spatial inconsistencies, boundary warping artifacts, and frequency spectrum anomalies in video frames to flag potential deepfakes \u2014 an intersection of Aryaveer's cybersecurity specialization and practical Python development.",

    myContribution:
      "Researcher and developer. Designed the frame-analysis pipeline, implemented facial landmark inspection using OpenCV, and created the interactive confidence-score dashboard prototype.",

    highlights: [
      "Frame-by-frame facial landmark alignment and boundary consistency inspection across video sequences",
      "Detection of anomalous blending artifacts, unnatural blink frequency, and spatial frequency irregularities",
      "Cybersecurity threat modelling covering synthetic identity fraud and AI-assisted impersonation risks",
      "Prototype dashboard visualising per-frame confidence scores and detection heatmaps",
      "Academic research into media forensics as part of the Cybersecurity specialization at UPES",
    ],

    techStack: ["Python 3", "OpenCV", "NumPy", "Media Forensics Analysis", "Cybersecurity Threat Modelling"],

    role: "Researcher & Developer",

    context: {
      type: "College Project",
      status: "Academic Research",
      year: "2025 \u2013 2026",
    },
  },
];

// ─── SKILLS ──────────────────────────────────────────────────────────────────
//
// level options: "Advanced" | "Proficient" | "Intermediate" | "Learning"
// Only list skills actively used in real projects, coursework, or repos.

export const skillsData = {
  categories: [
    {
      id: "frontend",
      title: "Frontend Engineering",
      icon: "Code",
      skills: [
        { name: "HTML5 & Semantic Markup", level: "Advanced" },
        { name: "Modern CSS3 / SCSS / Flexbox / Grid", level: "Advanced" },
        { name: "JavaScript (ES6+ & DOM APIs)", level: "Advanced" },
        { name: "Responsive & Mobile-First Design", level: "Advanced" },
        { name: "React & Vite Ecosystem", level: "Proficient" },
        { name: "Three.js & 3D Web Graphics", level: "Intermediate" },
      ],
    },
    {
      id: "programming",
      title: "Programming & Core CS",
      icon: "Terminal",
      skills: [
        { name: "Python", level: "Proficient" },
        { name: "C Language", level: "Proficient" },
        { name: "Data Structures & Algorithms", level: "Intermediate" },
        { name: "Object-Oriented Programming", level: "Proficient" },
        { name: "Algorithmic Problem Solving", level: "Proficient" },
      ],
    },
    {
      id: "cybersecurity",
      title: "Cybersecurity & Systems",
      icon: "Shield",
      skills: [
        { name: "Linux System Administration (Ubuntu)", level: "Proficient" },
        { name: "Network Security Fundamentals", level: "Intermediate" },
        { name: "Web Security & Authentication Basics", level: "Intermediate" },
        { name: "Cybersecurity Threat Analysis", level: "Intermediate" },
        { name: "Secure Coding Practices", level: "Intermediate" },
        { name: "Media Forensics (Academic)", level: "Intermediate" },
      ],
    },
    {
      id: "tools",
      title: "Tools & Platforms",
      icon: "Cpu",
      skills: [
        { name: "Git & GitHub Version Control", level: "Advanced" },
        { name: "VS Code", level: "Advanced" },
        { name: "Vercel & Netlify Deployment", level: "Proficient" },
        { name: "Browser DevTools & Performance Profiling", level: "Proficient" },
        { name: "Google Colab (Python / ML)", level: "Proficient" },
        { name: "Figma / UI Design Tools", level: "Intermediate" },
      ],
    },
  ],
};

// ─── EXPERIENCE ───────────────────────────────────────────────────────────────

export const experienceData = [
  {
    role: "Full Stack Web Development Intern",
    company: "Future Interns",
    period: "2026 \u2013 Present",
    type: "Internship",
    description:
      "Selected for a structured full stack web development internship, engaging in hands-on frontend and backend modules, architecting responsive interfaces, and collaborating on real-world engineering assignments aligned with industry practices.",
    badges: ["Full Stack", "Web Development", "Internship"],
  },
  {
    role: "Freelance Web Developer",
    company: "Healing Handz \u00b7 Gau Amrit Farms",
    period: "2024 \u2013 Present",
    type: "Freelance",
    description:
      "Delivering end-to-end bespoke web solutions for independent clients across healthcare and organic agriculture sectors. Responsible for visual design, frontend architecture, PHP-backed admin portals, and production deployment.",
    badges: ["Client Delivery", "UI/UX Design", "CMS Portals", "PHP"],
  },
  {
    role: "Computer Science & Cybersecurity Scholar",
    company: "UPES Dehradun",
    period: "2025 \u2013 Present",
    type: "Academic",
    description:
      "Pursuing B.Tech Computer Science Engineering with a focused specialization in Cybersecurity. Coursework spans data structures, operating systems, computer networks, cryptography, and secure software engineering.",
    badges: ["Cybersecurity", "DSA", "Systems", "Networks"],
  },
];

// ─── CERTIFICATIONS & MILESTONES ─────────────────────────────────────────────
//
// Add a new object to `milestones` for each verified certificate or credential.
// status: "Active" | "Completed" | "Upcoming"

export const certificationsData = {
  milestones: [
    {
      title: "Full Stack Web Development Training",
      issuer: "Future Interns",
      date: "In Progress (2026)",
      status: "Active",
      description:
        "Structured curriculum covering modern frontend components, RESTful backend services, database integration, and production deployment workflows.",
    },
    {
      title: "B.Tech Computer Science Engineering (Cybersecurity)",
      issuer: "UPES Dehradun",
      date: "Expected 2029",
      status: "Active",
      description:
        "Undergraduate programme covering algorithms, computer systems, cryptography, network defence, and secure software development.",
    },
    // Add future verified credentials here, for example:
    // {
    //   title: "CompTIA Security+",
    //   issuer: "CompTIA",
    //   date: "2027",
    //   status: "Upcoming",
    //   description: "Industry-standard entry-level cybersecurity certification."
    // },
  ],
  verifiedNote:
    "Only officially verified academic enrolments and completed training programmes are listed. New credentials will be added upon official issuance.",
};

// ─── TERMINAL COMMANDS ───────────────────────────────────────────────────────
// Responses for the interactive terminal card in the hero section.

export const terminalCommands = {
  help: [
    "Available commands:",
    "  whoami    \u2014 Identify Aryaveer",
    "  about     \u2014 Short profile biography",
    "  skills    \u2014 Verified technical proficiencies",
    "  projects  \u2014 Featured project index",
    "  exp       \u2014 Experience & internship details",
    "  contact   \u2014 Verified contact channels",
    "  theme a   \u2014 Switch to Pista & Oat (warm beige)",
    "  theme b   \u2014 Switch to Cocoa & Charcoal (dark)",
    "  theme c   \u2014 Switch to Ink & Stone (architectural)",
    "  clear     \u2014 Clear terminal",
  ],
  whoami: [
    "Full Stack Web Developer",
    "Cybersecurity Enthusiast (UPES Dehradun)",
    "Freelance Builder \u2014 Healing Handz \u00b7 Gau Amrit Farms",
    "Future Interns \u2014 Web Dev Intern",
    "Problem Solver \u00b7 Lifelong Learner",
  ],
  about: [
    "Aryaveer Lohia \u2014 B.Tech CSE (Cybersecurity), UPES Dehradun.",
    "Builds production client websites, interactive 3D web",
    "experiences, and explores secure computing research.",
    "Based in Dehradun & Gurugram, India.",
  ],
  skills: [
    "  Frontend   : HTML5, CSS3/SCSS, JavaScript, React, Three.js",
    "  Languages  : Python, C",
    "  Security   : Network Sec, Linux, Threat Analysis, OpenCV",
    "  Tools      : Git, GitHub, VS Code, Vercel, Colab",
  ],
  projects: [
    "01. Healing Handz     \u2192 healinghandz.com (LIVE)",
    "    Physical therapy clinic site + admin portal",
    "02. Gau Amrit Farms   \u2192 Under development",
    "    Organic A2 dairy & subscription platform",
    "03. Typing Speed Race \u2192 College project",
    "    Real-time WPM benchmark engine",
    "04. Deepfake Detector \u2192 Academic research",
    "    Biometric forensics & synthetic media detection",
  ],
  exp: [
    "\u25ba Future Interns \u2014 Full Stack Web Dev Intern (Current)",
    "\u25ba Freelance \u2014 Healing Handz, Gau Amrit Farms (2024\u2013)",
    "\u25ba UPES Dehradun \u2014 B.Tech CSE Cybersecurity (2025\u2013)",
  ],
  contact: [
    "  Email    : aryaveerlohia2006@gmail.com",
    "  LinkedIn : linkedin.com/in/aryaveer-lohia-91b535310",
    "  GitHub   : github.com/Aryaveer-lohia",
  ],
};
