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
  role: "Cybersecurity Student & Full-Stack Developer",
  specialization: "Cybersecurity",
  tagline: "I DESIGN & CODE EXPERIENCES",
  subTagline: "I study cybersecurity at UPES Dehradun and build full-stack web applications. I’m looking for a cybersecurity internship.",
  status: "OPEN TO INTERNSHIPS",
  statusSub: "Cybersecurity · Full-stack development · Software engineering",
  location: "Dehradun / Gurugram, India",
  bio: [
    "I’m interested in how web applications protect the information people share with them. For my Mini CRM, I built a public enquiry form and a private dashboard. Anyone can submit an enquiry, but only signed-in staff can read the leads and add notes.",
    "I also work with clients. I built a portal that lets clinic staff update treatment pages and a dairy storefront that helps families estimate their monthly delivery costs.",
    "I’m seeking a cybersecurity internship with a focus on application security. I’m also open to full-stack development and software engineering roles.",
  ],

  education: [
    {
      institution: "UPES Dehradun",
      degree: "B.Tech in Computer Science Engineering (Cybersecurity)",
      period: "2025 – 2029 (expected)",
      description: "Data structures and algorithms, operating systems, computer networks and network security.",
    },
    {
      institution: "Suncity School, Gurugram",
      degree: "Senior Secondary · Science and Physical Education",
      period: "Class of 2025",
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
    role: "Full Stack Development Intern",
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
    context: { type: "Client Project", status: "Live in production", year: "2026" },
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
    context: { type: "Client Project", status: "Live in production", year: "2026" },
  },
];


// Reuse the public links from the gallery in the skills and experience sections.
const projectLinks = Object.fromEntries(projectsData.map(p => [p.id, p.githubUrl]));
const portfolioSource = `${personalInfo.socials.github}/aryaveer-lohia.github.io`;

export const skillsData = {
  categories: [
    {
      id: "security",
      title: "Cybersecurity",
      icon: "Shield",
      skills: ["Access control", "Authentication", "Session management", "Rate limiting", "Network security"],
      example: "In Mini CRM, I protected staff routes, used HTTP-only cookies for sign-in and limited repeated login attempts. I also built a cyber safety guide covering phishing and payment scams.",
      links: [
        { label: "CRM architecture", url: `${projectLinks["mini-crm"]}/blob/main/docs/architecture.md` },
        { label: "Cyber safety guide", url: `${personalInfo.socials.github}/Cyber-Sentials` },
      ],
    },
    {
      id: "fullstack",
      title: "Full-stack development",
      icon: "Database",
      skills: ["JavaScript", "React", "Node.js", "Express", "MongoDB", "Mongoose", "PHP", "HTML", "CSS"],
      example: "I built a React dashboard backed by a REST API and MongoDB for Mini CRM. For Healing Handz, I used PHP to give clinic staff control over service descriptions and photos.",
      links: [
        { label: "Mini CRM", url: projectLinks["mini-crm"] },
        { label: "Clinic prototype", url: projectLinks["healing-handz"] },
      ],
    },
    {
      id: "engineering",
      title: "Software engineering",
      icon: "Code",
      skills: ["Git", "GitHub Actions", "Automated testing", "CLI development", "Vite", "Three.js"],
      example: "I wrote regression tests for checkout-lint using Git path strings. That lets me test Windows filename restrictions without creating invalid files on disk.",
      links: [
        { label: "Regression tests", url: `${projectLinks["checkout-lint"]}/blob/main/test/scan.test.js` },
        { label: "Portfolio source", url: portfolioSource },
      ],
    },
    {
      id: "systems",
      title: "Systems & programming",
      icon: "Terminal",
      skills: ["Linux", "Bash", "Python", "C", "Data structures", "Algorithms"],
      example: "My university lab work includes Linux command-line exercises, Bash scripts and Python programs. I also practise problem solving in C.",
      links: [
        { label: "Linux labs", url: `${personalInfo.socials.github}/LINUX-LAB` },
        { label: "Python coursework", url: `${personalInfo.socials.github}/Python-Second-Sem-` },
        { label: "C exercises", url: `${personalInfo.socials.github}/100-days-codding-` },
      ],
    },
  ],
};

export const experienceData = [
  {
    role: "Freelance Web Developer",
    company: "Healing Handz · Gau Amrit Farms",
    period: "June 2026 – Present",
    type: "CLIENT WORK",
    contributions: [
      {
        label: "Healing Handz",
        url: projectLinks["healing-handz"],
        detail: "Built a clinic website and a PHP staff portal. Staff can update therapy descriptions, testimonials and photos without editing code.",
      },
      {
        label: "Gau Amrit Farms",
        url: projectLinks["gau-amrit-farms"],
        detail: "Built a dairy storefront with pack-specific pricing and availability. Added itemised WhatsApp orders and a planner that estimates the cost of 30 days of milk deliveries.",
      },
    ],
  },
  {
    role: "Full Stack Web Development Intern",
    company: "Future Interns",
    period: "Oct – Nov 2026",
    type: "ONE-MONTH INTERNSHIP",
    contributions: [
      {
        label: "Mini CRM",
        url: projectLinks["mini-crm"],
        detail: "Built an Express API and React dashboard for tracking leads. Restricted lead records to authenticated staff, added login rate limits and handled expired sessions in the dashboard.",
      },
      {
        label: "Developer portfolio",
        url: portfolioSource,
        detail: "Built a responsive portfolio with React and Three.js. Added keyboard controls, theme selection and an interactive terminal for exploring my work.",
      },
    ],
  },
];


// ─── CERTIFICATIONS & MILESTONES ─────────────────────────────────────────────
//
// Add a new object to `milestones` for each verified certificate or credential.
// status: "Active" | "Completed" | "Upcoming"

export const certificationsData = {
  milestones: [
    {
      title: "Full Stack Web Development Internship",
      issuer: "Future Interns",
      date: "Oct – Nov 2026",
      status: "Completed",
      description:
        "Completed a one-month internship building a personal portfolio and a lead management application.",
    },
    {
      title: "B.Tech Computer Science Engineering (Cybersecurity)",
      issuer: "UPES Dehradun",
      date: "Expected 2029",
      status: "Active",
      description:
        "Undergraduate programme covering algorithms, computer systems, cryptography, network defence, and secure software development.",
    },
  ],
};

// ─── TERMINAL COMMANDS ───────────────────────────────────────────────────────
// Responses for the interactive terminal card in the hero section.

export const terminalCommands = {
  help: [
    "Available commands:",
    "  whoami    \u2014 Identify Aryaveer",
    "  about     \u2014 Short profile biography",
    "  skills    \u2014 Technical skills",
    "  projects  \u2014 Featured project index",
    "  exp       \u2014 Experience & internship details",
    "  contact   \u2014 Verified contact channels",
    "  theme a   \u2014 Switch to Pista & Oat (warm beige)",
    "  theme b   \u2014 Switch to Cocoa & Charcoal (dark)",
    "  theme c   \u2014 Switch to Ink & Stone (architectural)",
    "  clear     \u2014 Clear terminal",
  ],
  whoami: [personalInfo.name, personalInfo.role, personalInfo.status],
  about: [personalInfo.subTagline, ...personalInfo.bio],
  skills: skillsData.categories.map(c => `${c.title} — ${c.skills.join(", ")}`),
  projects: projectsData.map((project) => `${project.title} — ${project.githubUrl}`),
  exp: experienceData.flatMap(job => [
    `${job.role} at ${job.company} (${job.period})`,
    ...job.contributions.map(item => `  ${item.label} — ${item.detail}`),
  ]),
  contact: [
    "  Email    : aryaveerlohia2006@gmail.com",
    "  LinkedIn : linkedin.com/in/aryaveer-lohia-91b535310",
    "  GitHub   : github.com/Aryaveer-lohia",
  ],
};
