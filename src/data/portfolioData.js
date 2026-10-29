export const personalInfo = {
  name: "Aryaveer Lohia",
  initials: "AL",
  role: "Full Stack Web Developer",
  specialization: "Cybersecurity & Web Experiences",
  tagline: "I DESIGN & CODE EXPERIENCES",
  subTagline: "Full Stack Web Developer crafting immersive digital experiences with clean code and creative interactions.",
  status: "AVAILABLE FOR FREELANCE",
  statusSub: "LET'S BUILD SOMETHING EPIC",
  location: "Dehradun / Gurugram, India",
  completedProjectsCount: "20+",
  
  education: [
    {
      institution: "UPES Dehradun",
      degree: "B.Tech in Computer Science Engineering (Cybersecurity)",
      period: "2025 — 2029",
      description: "Focusing on core computer science foundations, algorithms, data structures, network security, and secure software development."
    },
    {
      institution: "Suncity School, Gurugram",
      degree: "Senior Secondary (Science & Physical Education)",
      period: "Class of 2025",
      description: "Cultivated disciplined problem-solving, analytical thinking, and scientific approach to computing."
    }
  ],

  socials: {
    github: "https://github.com/Aryaveer-lohia",
    linkedin: "https://www.linkedin.com/in/aryaveer-lohia-91b535310",
    email: "aryaveerlohia2006@gmail.com",
    instagram: "https://instagram.com" // verified fallback handle
  },

  resumePath: "./assets/Aryaveer_Lohia_Resume.pdf"
};

export const projectsData = [
  {
    id: "healing-handz",
    title: "HEALING HANDZ",
    subtitle: "Physical Therapy Clinic & UI-Editing Portal",
    category: "Client / Web Platform",
    tag: "LIVE PRODUCTION",
    image: "./assets/healing.png",
    cardVisualType: "healing",
    liveUrl: "https://healinghandz.com",
    githubUrl: null, // private client repository
    description: "A production healthcare web platform built for a physical therapy clinic. Features responsive patient service discovery, appointment inquiry workflows, and a custom administrative content editing portal enabling staff to update testimonials, therapy cards, and media without engineering intervention.",
    highlights: [
      "Custom administrative portal with authentication for non-technical staff to update clinic content in real time",
      "Interactive therapy showcase covering orthopedic, sports rehab, and geriatric physical therapy modalities",
      "Dynamic booking inquiry flow with client-side form validation and multi-channel notifications",
      "Zero-dependency lightweight vanilla web architecture guaranteeing sub-second load times"
    ],
    techStack: ["HTML5", "CSS3 / SCSS", "JavaScript", "PHP Backend", "JSON Storage", "Responsive Design"],
    role: "Lead Full Stack Developer & UI Designer"
  },
  {
    id: "gau-amrit-farms",
    title: "GAU AMRIT FARMS",
    subtitle: "Organic Dairy Startup & Subscription Platform",
    category: "Startup / E-Commerce",
    tag: "CLIENT SYSTEM",
    image: "./assets/gauamrit.jpg",
    cardVisualType: "gauamrit",
    liveUrl: null, // Development & staging phase
    githubUrl: null,
    description: "An end-to-end digital commerce and subscription platform for an organic A2 dairy and farm-fresh startup. Designed an earthy, editorial aesthetic with daily milk delivery scheduling, product rate-cards, cart state management, and an administrative order management dashboard.",
    highlights: [
      "Modular product catalog showcasing farm-fresh A2 milk, bilona ghee, paneer, and organic cold-pressed items",
      "Daily & weekly recurring subscription planner for fresh morning deliveries",
      "Integrated administrative dashboard for inventory, delivery routes, and customer orders",
      "Bespoke visual identity combining typographic elegance with rustic Indian farm aesthetics"
    ],
    techStack: ["JavaScript", "HTML5", "Modern CSS", "Node.js / Express", "JSON DB", "REST APIs"],
    role: "Full Stack Web Developer & Brand Designer"
  },
  {
    id: "typing-speed-race",
    title: "TYPING SPEED RACE",
    subtitle: "Competitive Keystroke Engine & Metrics Suite",
    category: "Interactive / Web App",
    tag: "COLLEGE PROJECT",
    image: null,
    cardVisualType: "typing",
    liveUrl: null,
    githubUrl: "https://github.com/Aryaveer-lohia",
    description: "An interactive, gamified typing benchmark application built to test and train typing proficiency. Implements real-time WPM (Words Per Minute), raw CPM, accuracy percentages, error backtracing, dynamic difficulty passages, and performance charts.",
    highlights: [
      "High-precision real-time keystroke tracking with millisecond timestamp delta calculations",
      "Live error highlighting, character backspace penalty mechanics, and net vs. gross WPM calculations",
      "Dark futuristic HUD aesthetic inspired by cyberpunk telemetry interfaces",
      "Local score persistence and personal best analytics stored via browser Web Storage"
    ],
    techStack: ["JavaScript (ES6+)", "HTML5 Canvas", "CSS Animations", "Web Audio API", "LocalStorage"],
    role: "Creator & Frontend Developer"
  },
  {
    id: "deepfake-detector",
    title: "DEEPFAKE DETECTOR",
    subtitle: "Biometric Artifact & Media Forensics System",
    category: "Cybersecurity / AI",
    tag: "COLLEGE RESEARCH",
    image: null,
    cardVisualType: "deepfake",
    liveUrl: null,
    githubUrl: "https://github.com/Aryaveer-lohia",
    description: "An academic cybersecurity and computer vision exploration aimed at identifying synthetic media and face manipulation. Examines spatial inconsistencies, unnatural blink frequency, boundary warping, and frequency spectrum anomalies in video frames.",
    highlights: [
      "Exploratory pipeline analyzing facial landmark alignment and boundary consistency across frames",
      "Frame-by-frame artifact inspection highlighting anomalous compression or blending artifacts",
      "Cybersecurity threat modeling for synthetic identity fraud and impersonation risks",
      "Interactive dashboard prototype visualizing confidence scores and detection heatmaps"
    ],
    techStack: ["Python", "OpenCV", "NumPy", "Media Forensics", "Cybersecurity Threat Modeling"],
    role: "Cybersecurity Researcher & Developer"
  }
];

export const skillsData = {
  categories: [
    {
      id: "frontend",
      title: "Frontend Engineering",
      icon: "Code",
      skills: [
        { name: "HTML5 & Semantic Markup", level: "Advanced" },
        { name: "Modern CSS3 / SCSS / Flexbox / Grid", level: "Advanced" },
        { name: "JavaScript (ES6+ & DOM)", level: "Advanced" },
        { name: "React & Vite Ecosystem", level: "Proficient" },
        { name: "Responsive & Mobile-First Design", level: "Advanced" },
        { name: "Three.js & 3D Web Graphics", level: "Intermediate" }
      ]
    },
    {
      id: "programming",
      title: "Programming & Core CS",
      icon: "Terminal",
      skills: [
        { name: "Python", level: "Proficient" },
        { name: "C Language", level: "Proficient" },
        { name: "Data Structures & Algorithms", level: "Intermediate" },
        { name: "Algorithmic Problem Solving", level: "Proficient" },
        { name: "Object-Oriented Programming", level: "Proficient" }
      ]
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
        { name: "Secure Coding Practices", level: "Intermediate" }
      ]
    },
    {
      id: "tools",
      title: "Tools & Platforms",
      icon: "Cpu",
      skills: [
        { name: "Git & GitHub Version Control", level: "Advanced" },
        { name: "VS Code", level: "Advanced" },
        { name: "Google Colab", level: "Proficient" },
        { name: "Vercel & Netlify Deployment", level: "Proficient" },
        { name: "Browser DevTools & Performance Profiling", level: "Proficient" }
      ]
    }
  ]
};

export const experienceData = [
  {
    role: "Full Stack Web Development Intern",
    company: "Future Interns",
    period: "Current",
    type: "Internship / Trainee",
    description: "Engaging in hands-on full stack development modules, architecting responsive frontend interfaces, collaborating on real-world engineering assignments, and refining production-grade web coding practices.",
    badges: ["Full Stack", "Web Development", "Internship"]
  },
  {
    role: "Freelance Web Developer",
    company: "Healing Handz & Gau Amrit Farms",
    period: "2024 — Present",
    type: "Freelance Client Work",
    description: "Delivering end-to-end bespoke web solutions for physical clinic services and organic agriculture startups. Responsible for layout architecture, dynamic admin portals, responsive optimization, and production deployment.",
    badges: ["Client Solutions", "CMS Architecture", "UI/UX Design"]
  },
  {
    role: "Computer Science & Cybersecurity Scholar",
    company: "UPES Dehradun",
    period: "2025 — Present",
    type: "Academic Specialization",
    description: "Undertaking rigorous coursework in computer science engineering with a focused specialization in Cybersecurity, exploring secure networks, operating systems, algorithms, and practical software engineering.",
    badges: ["Cybersecurity", "DSA", "Systems"]
  }
];

export const certificationsData = {
  milestones: [
    {
      title: "Full Stack Web Development Training",
      issuer: "Future Interns",
      date: "In Progress (2026)",
      status: "Active",
      description: "Comprehensive curriculum spanning modern frontend components, backend REST services, and deployment workflows."
    },
    {
      title: "B.Tech Computer Science Engineering (Cybersecurity)",
      issuer: "UPES Dehradun",
      date: "Expected 2029",
      status: "Active",
      description: "Undergraduate curriculum covering DSA, computer systems, cryptology, and network defense."
    }
  ],
  verifiedNote: "Only officially verified academic and training achievements are listed here. New certifications will be populated upon official verification."
};

export const terminalCommands = {
  help: [
    "Available commands:",
    "  about     - Learn more about Aryaveer Lohia",
    "  skills    - List verified technical proficiencies",
    "  projects  - Preview key featured projects",
    "  exp       - View current internship & freelance work",
    "  contact   - Get verified contact channels",
    "  theme     - Switch theme: theme a | theme b | theme c",
    "  clear     - Clear the terminal screen"
  ],
  whoami: [
    "Full Stack Developer",
    "Cybersecurity Enthusiast",
    "Problem Solver",
    "Lifelong Learner"
  ],
  about: [
    "Aryaveer Lohia is a B.Tech Computer Science student specializing",
    "in Cybersecurity at UPES Dehradun. He builds production websites,",
    "interactive 3D web experiences, and explores secure computing."
  ],
  skills: [
    "Languages: Python, C, JavaScript, HTML5, CSS3/SCSS",
    "Frontend: React, Vite, Three.js, Responsive UI",
    "Cybersecurity: Network Security, Linux Ubuntu, Secure Coding",
    "Tools: Git, GitHub, VS Code, Google Colab, Vercel"
  ],
  projects: [
    "1. Healing Handz (Live: healinghandz.com) - Physical therapy clinic & admin portal",
    "2. Gau Amrit Farms - Organic dairy startup & subscription platform",
    "3. Typing Speed Race - Real-time competitive typing benchmark",
    "4. Deepfake Detector - AI & biometric artifact detection research"
  ],
  exp: [
    "• Future Interns — Full Stack Web Development Intern (Current)",
    "• Freelance Developer — Healing Handz, Gau Amrit Farms",
    "• UPES Dehradun — B.Tech CSE (Cybersecurity)"
  ],
  contact: [
    "• Email: aryaveerlohia2006@gmail.com",
    "• LinkedIn: linkedin.com/in/aryaveer-lohia-91b535310",
    "• GitHub: github.com/Aryaveer-lohia"
  ]
};

