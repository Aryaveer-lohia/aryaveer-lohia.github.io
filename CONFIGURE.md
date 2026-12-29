# CONFIGURE.md — Aryaveer Lohia Portfolio

This guide explains how to update every part of the portfolio without touching any component code.  
All editable data lives in **one file**: [`src/data/portfolioData.js`](src/data/portfolioData.js)

---

## Quick-start checklist

| Task | Where to edit |
|------|--------------|
| Update bio, internship focus, status or location | `personalInfo` object |
| Add or edit a project | `projectsData` array |
| Update skills | `skillsData.categories` array |
| Update experience / internship | `experienceData` array |
| Add a certification | `certificationsData` array |
| Change terminal responses | `terminalCommands` object |
| Add a project screenshot | Drop PNG/JPG in `public/assets/`, set `image` field |
| Change theme colours | `src/data/themes.js` |

---

## 1. Personal information

```js
export const personalInfo = {
  name: "Aryaveer Lohia",
  role: "Cybersecurity Student & Full-Stack Developer",
  status: "OPEN TO INTERNSHIPS",   // shown top-right of hero
  location: "Dehradun / Gurugram, India",
  statusSub: "Cybersecurity · Full-stack development · Software engineering",
  bio: ["First paragraph", "Second paragraph"],
  socials: {
    github: "https://github.com/...",
    linkedin: "https://www.linkedin.com/in/...",
    email: "your@email.com",
    instagram: null,  // set to URL string when ready
  },
  resumePath: "./assets/Aryaveer_Lohia_Resume.pdf",
};
```

> **Resume upload:** drop your updated PDF into `public/assets/` and set `resumePath` to `"./assets/your-filename.pdf"`.

---

## 2. Projects

Each entry in the `projectsData` array controls one project card and its case-study modal.

The gallery and GitHub profile feature Mini CRM, checkout-lint, Healing Handz and Gau Amrit Farms. Link each project to its public source, prototype or [case study](https://github.com/Aryaveer-lohia/Aryaveer-lohia/blob/main/gau-amrit-farms.md). Keep the Gau Amrit Farms client files private. Update the [profile README](https://github.com/Aryaveer-lohia/Aryaveer-lohia) when changing the selection.

```js
{
  id: "unique-slug",           // used for React keys — no spaces
  title: "PROJECT NAME",       // ALL CAPS looks best in the card design
  subtitle: "One-line summary",
  category: "Client · Web Platform",  // shown on the card meta row
  group: "client",             // "client" or "engineering" for the gallery filters
  tag: "LIVE WEBSITE",         // badge shown on the card image

  image: "./assets/screenshot.png",  // relative to /public; set null if no screenshot
  cardVisualType: "healing",         // controls the SVG art overlay
                                      // Options: "healing" | "gauamrit" | "crm" | "lint"

  liveUrl: "https://example.com",    // null if not deployed
  githubUrl: "https://github.com/...", // required, link directly to the public work
  githubLabel: "VIEW SOURCE", // use "GITHUB CASE STUDY" for a write-up

  description: "Project overview paragraph.",
  myContribution: "What you specifically built.",
  highlights: [
    "Feature / highlight 1",
    "Feature / highlight 2",
  ],
  techStack: ["HTML5", "CSS3", "JavaScript"],
  role: "Lead Developer",

  context: {
    type: "Client Project",          // shown in modal chip
    status: "Live in Production",    // shown in modal chip
    year: "2026",          // shown in modal chip
  },
}
```

### Adding a project screenshot

1. Export a screenshot (1280 × 800 px recommended) as a PNG or JPG.
2. Drop it into `public/assets/`.
3. Set `image: "./assets/your-screenshot.png"` in the project entry.

> **Note:** Screenshots are shown as-is. Only use actual screenshots of the real site or a genuine design mockup.  
> Do **not** use stock photography and label it as a project screenshot.

---

## 3. Skills

```js
{
  id: "frontend",
  title: "Full-stack development",
  icon: "Database",
  skills: ["React", "Node.js", "MongoDB"],
  example: "How you applied the skills in a project.",
  links: [{ label: "Mini CRM", url: projectLinks["mini-crm"] }],
}
```

Each category shows skills, an example and links to public work. Use Code, Terminal, Shield or Database as the icon. Keep cybersecurity first, followed by full-stack development and software engineering.

## 4. Experience

```js
{
  role: "Freelance Web Developer",
  company: "Healing Handz · Gau Amrit Farms",
  period: "June 2026 – Present",
  type: "CLIENT WORK",
  contributions: [
    { label: "Healing Handz", url: projectLinks["healing-handz"], detail: "What you built and who uses it." },
  ],
}
```

Freelancing began in June 2026. Future Interns was a completed one-month internship from October to November 2026. Keep the downloadable CV, training dates and project descriptions in sync when changing these details. The on-page CV summary and terminal use the same skills and experience data as the main page.

---

## 5. Certifications

```js
{
  title: "Certificate Name",
  issuer: "Issuing Body",
  date: "Month Year",
}
```

The Certificates section, CV summary and terminal share the same list. Keep the PDF in sync when editing it. Only publish titles, issuers and dates. Leave out scores, verification links, IDs and scans. AWS Community Day records participation and the certificate provides the year only.

---

## 6. Terminal commands

The interactive terminal in the hero section responds to commands.  
Edit the `terminalCommands` object to update any response:

```js
export const terminalCommands = {
  whoami: ["Line 1", "Line 2"],
  about:  ["Line 1", "Line 2"],
  skills: ["Line 1"],
  // ... etc.
};
```

---

## 7. Themes

The three visual themes are defined in [`src/data/themes.js`](src/data/themes.js).

Each theme has a `colors` block with CSS variable values and a `three` block with Three.js material colours.  
Changing a colour here updates the entire site — background, text, borders, buttons, and the 3D sculpture.

**Do not add new themes** — only the three defined themes are wired into the selector UI.

---

## 8. Social link — Instagram

The Instagram URL is currently set to `null`. When you have a confirmed handle, update:

```js
instagram: "https://instagram.com/yourusername",
```

The sidebar icon and footer link will activate automatically.

---

## 9. Environment variables (Contact form)

The production site uses Web3Forms. Set `VITE_WEB3FORMS_KEY` in the repository under Settings > Secrets and variables > Actions. For local development, copy `.env.example` to `.env` if needed, set the same field and restart Vite.

EmailJS is optional. When all three EmailJS fields in `.env.example` are set, the form tries EmailJS first and uses Web3Forms if that fails. If delivery fails, the visitor sees the direct email address. Only use public client identifiers in `VITE_` variables.

## 10. Building for production

Push to `main` to deploy to [GitHub Pages](https://aryaveer-lohia.github.io/). The workflow builds and uploads `dist/` automatically. Keep `dist/` and `.env` out of Git. See the [README](README.md#github-pages) for local preview commands and the old address redirect.
