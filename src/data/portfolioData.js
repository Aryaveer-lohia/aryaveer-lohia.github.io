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
// Keep the GitHub link and label specific to the public material for each project.
export const projectsData = [
  {
    id: "mini-crm",
    title: "MINI CRM",
    subtitle: "Client Lead Management System",
    group: "engineering",
    category: "Internship · Full Stack",
    tag: "FUTURE INTERNS",
    cardVisualType: "crm",
    githubUrl: "https://github.com/Aryaveer-lohia/Client-Lead-Management-System",
    githubLabel: "VIEW SOURCE",
    description:
      "A contact form captures a potential client’s first message. The dashboard gives the team a place to track each conversation, from the first follow-up to a conversion.",
    myContribution:
      "I built the React interface and Express API for my second assignment at Future Interns. I used MongoDB to keep follow-up notes and status changes with each lead.",
    highlights: [
      "Separate public enquiry form and authenticated dashboard",
      "Search by name, email or company and filter by status or source",
      "Append notes in chronological order with a single database update",
      "Track conversions and recent activity with Recharts",
    ],
    techStack: ["React", "Express", "MongoDB", "Node.js", "Mongoose", "Recharts"],
    role: "Full Stack Developer Intern",
    context: { type: "Future Interns · Task 2", status: "Public repository", year: "2026" },
  },
  {
    id: "checkout-lint",
    title: "CHECKOUT-LINT",
    subtitle: "Cross-platform Git path checker",
    group: "engineering",
    category: "Developer Tools · CLI",
    tag: "OPEN SOURCE",
    cardVisualType: "lint",
    githubUrl: "https://github.com/Aryaveer-lohia/checkout-lint",
    githubLabel: "VIEW SOURCE",
    description:
      "Two files in my C exercises shared a folder called “day 10” with a trailing space. That tiny difference can prevent a Windows checkout. I built checkout-lint to catch problems like this before a teammate tries to clone the project.",
    myContribution:
      "I wrote a Node.js command-line tool that reads paths directly from Git and packaged it as a GitHub Action. It can inspect a bare repository even when the files cannot be checked out.",
    highlights: [
      "Detects names that collide on case-insensitive file systems",
      "Reports a shared invalid directory once across multiple files",
      "Tests reproduce problematic paths without creating them on disk",
      "Runs with Git and Node.js 20 or later, with no runtime packages",
    ],
    techStack: ["Node.js", "Git", "GitHub Actions", "JavaScript"],
    role: "Author & Developer",
    context: { type: "Developer Tool", status: "MIT licence", year: "2026" },
  },
  {
    id: "healing-handz",
    title: "HEALING HANDZ",
    subtitle: "Physical therapy clinic website and staff portal",
    group: "client",
    category: "Client · Healthcare",
    tag: "LIVE WEBSITE",
    image: "./assets/healing.png",
    cardVisualType: "healing",
    liveUrl: "https://healinghandz.com/",
    githubUrl: "https://github.com/Aryaveer-lohia/Healing-Handz",
    githubLabel: "GITHUB PROTOTYPE",
    description:
      "Patients can explore therapy services, read testimonials and enquire about appointments. The accompanying staff portal lets the clinic update its content without editing the website’s code.",
    myContribution:
      "I designed the responsive site, built its frontend in vanilla JavaScript and developed the PHP tools for managing clinic content. The GitHub repository contains the public prototype.",
    highlights: [
      "Service pages for orthopaedic, sports and paediatric therapy",
      "Appointment enquiries with form validation",
      "Staff controls for service descriptions, testimonials and photos",
    ],
    techStack: ["JavaScript", "PHP", "CSS", "HTML", "JSON"],
    role: "Lead Developer & UI Designer",
    context: { type: "Client Project", status: "Live in production", year: "2024 – Present" },
  },
  {
    id: "gau-amrit-farms",
    title: "GAU AMRIT FARMS",
    subtitle: "Dairy storefront and milk subscription planner",
    group: "client",
    category: "Client · E-commerce",
    tag: "LIVE WEBSITE",
    image: "./assets/gauamrit.jpg",
    cardVisualType: "gauamrit",
    liveUrl: "https://gauamritfarms.com/",
    githubUrl: "https://github.com/Aryaveer-lohia/Aryaveer-lohia/blob/main/gau-amrit-farms.md",
    githubLabel: "GITHUB CASE STUDY",
    description:
      "A Faridabad dairy needed to handle both one-time purchases and daily deliveries. Customers can send a basket through WhatsApp or use a separate planner to estimate the monthly cost of milk.",
    myContribution:
      "I designed the storefront and built the catalogue, basket and subscription planner. The GitHub case study walks through the customer experience while keeping the client’s source code private.",
    highlights: [
      "Prices and stock availability for individual pack sizes",
      "Itemised WhatsApp order with the selected products and subtotal",
      "Monthly estimate based on litres per day, price per litre and 30 days",
    ],
    techStack: ["JavaScript", "HTML", "CSS", "Node.js"],
    role: "Full Stack Developer & Designer",
    context: { type: "Client Project", status: "Live in production", year: "2024 – Present" },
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
  projects: projectsData.map((project) => `${project.title} — ${project.githubUrl}`),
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
