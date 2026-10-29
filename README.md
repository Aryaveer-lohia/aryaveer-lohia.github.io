# Aryaveer Lohia — Experimental 3D Developer Portfolio

A bespoke, production-grade personal developer portfolio built with **React**, **Vite**, **Three.js**, and **React Three Fiber**.

Crafted with an editorial aesthetic, high-contrast condensed typography, tactile film grain, an interactive 3D centerpiece, an in-browser developer terminal, and three themes.

---

## 🎨 Visual Reference & Design Language

- **Editorial Typography:** Condensed display headlines using `Bebas Neue` & `Syne` paired with `Space Grotesk` and `JetBrains Mono`.
- **Museum Frame Layout:** Rounded canvas borders with fine micro-annotations, orbital paths, and restrained micro-interactions.
- **3D Sculpture Centerpiece:** An organic weathered meteorite boulder intertwined with a looping translucent glass ribbon, orbiting emerald gemstones, and pointer parallax tilt.
- **Interactive Terminal:** An interactive CLI prompt supporting commands (`help`, `whoami`, `about`, `skills`, `projects`, `exp`, `theme`, `clear`).

---

## 🌈 Coordinated Theme System

Persistent theme selection saved to `localStorage`:

1. **THEME A — PISTA & OAT (Primary):**
   - Warm oat/beige canvas (`#E8E2D2`)
   - Deep charcoal typography (`#181A14`)
   - Muted pista green / sage accents (`#8F9F76`)
   - Olive and translucent green 3D glass materials

2. **THEME B — COCOA & CHARCOAL:**
   - Dark chocolate panels (`#241E1A`)
   - Charcoal black backgrounds (`#161413`)
   - Warm cream typography (`#EDE5D8`)
   - Amber gold and smoked bronze 3D elements

3. **THEME C — INK & STONE:**
   - Architectural stone-grey surfaces (`#DFE2DC`)
   - Ink black typography (`#101311`)
   - Desaturated slate-sage accents (`#76867D`)
   - Slate boulder and frosted mineral glass ribbon

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Production Build
```bash
npm run build
```
Generates an optimized, chunk-split production bundle in `/dist` with relative paths (`./`) safe for any hosting provider.

### 4. Local Production Preview
```bash
npm run preview
```

---

## 📬 Contact Form & EmailJS Setup

The contact form is configured to work with [EmailJS](https://www.emailjs.com/):

1. Create a free account at [EmailJS](https://www.emailjs.com/).
2. Create an Email Service (e.g., connecting your Gmail `aryaveerlohia2006@gmail.com`).
3. Create an Email Template with variables `{{from_name}}`, `{{from_email}}`, `{{message}}`.
4. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
5. Fill in your keys:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```
*(Note: If environment variables are omitted, the form automatically falls back to opening the client's mail client with pre-filled details to ensure zero dropped messages).*

---

## 🌐 Deploy to GitHub Pages

Because Vite is configured with `base: './'`, deployment to GitHub Pages is seamless:

```bash
# 1. Build the project
npm run build

# 2. Deploy dist folder to gh-pages branch
npx gh-pages -d dist
```

---

## 🛡️ Verified Profile Details

- **Name:** Aryaveer Lohia
- **Institution:** UPES Dehradun — B.Tech Computer Science Engineering (Cybersecurity), Class of 2029
- **Prior School:** Suncity School, Gurugram — Science & Physical Education (Class of 2025)
- **Role:** Full Stack Web Developer & Cybersecurity Scholar
- **Current Internship:** Full Stack Web Development Intern @ Future Interns
- **Client Platforms:** Healing Handz ([healinghandz.com](https://healinghandz.com)), Gau Amrit Farms
- **LinkedIn:** [linkedin.com/in/aryaveer-lohia-91b535310](https://www.linkedin.com/in/aryaveer-lohia-91b535310)
- **GitHub:** [github.com/Aryaveer-lohia](https://github.com/Aryaveer-lohia)
- **Email:** [aryaveerlohia2006@gmail.com](mailto:aryaveerlohia2006@gmail.com)
