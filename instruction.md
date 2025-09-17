# Developer Fields Explorer

**React (Vite) + Tailwind app** — an interactive, animated single-page experience that helps users explore developer fields (Web Dev, Web3, DevOps, AI/ML, InfoSec, etc.). Start by fully implementing the **Web Dev** exploration page; replicate the template for other fields once approved.

---

## 🔖 Project overview

This project is an educational/exploratory web app that presents developer fields as interactive destinations. The home page visually lists fields (3D node sphere or animated cards). Each field page contains an immersive exploration experience: an interactive roadmap/skill tree, tiered learning checklist, curated resources, sample projects, a live-try sandbox, and a short quiz.

The focus for Phase 1 is a complete, production-ready **Web Dev** page with clean, component-driven, TypeScript-typed code and a strict file/folder convention.

---

## ✨ Key features (phase 1 - Web Dev)

- Visual home index with clickable field cards or 3D node sphere.
- `/field/web-dev` exploration page with:
  - Hero snapshot & career paths
  - Interactive roadmap/skill tree (RoadmapVisualizer)
  - Tiered "What to learn": Beginner → Intermediate → Advanced
  - Curated resources (docs, courses, articles)
  - 3 guided mini-projects with repo templates
  - Live-try area (embedded CodeSandbox / Monaco + preview)
  - 5–8 question quiz with localStorage persistence and badge
  - Bookmarking (localStorage) for resources & projects
- Accessibility (keyboard nav, ARIA), responsive layout, unit tests, CI, and deployment-ready (Vercel/Netlify).

---

## 🧰 Tech stack

- **React (Vite)**
- **Tailwind CSS** for styling
- **TypeScript** (recommended)
- **React Router**
- **react-three-fiber** (Three.js) or Lottie + Framer Motion for animations
- **Monaco** or **CodeSandbox embed** for live-try
- **Zustand / Redux** (optional) for global state
- **Jest + React Testing Library** for testing
- **ESLint + Prettier + Husky** for code quality

---

## 📁 File & folder structure

```
/project-root
├─ /public
│   └─ index.html
├─ /src
│   ├─ /assets          # images, fonts, Lottie jsons, 3D models
│   ├─ /components      # reusable, presentational components
│   │   ├─ /common
│   │   │   ├─ Button.tsx
│   │   │   ├─ Card.tsx
│   │   │   └─ Icon.tsx
│   │   ├─ RoadmapVisualizer.tsx
│   │   ├─ ResourceCard.tsx
│   │   ├─ ProjectCard.tsx
│   │   ├─ Quiz.tsx
│   │   └─ LiveEditor.tsx
│   ├─ /layouts         # page layout components
│   │   └─ MainLayout.tsx
│   ├─ /pages
│   │   ├─ Home.tsx
│   │   └─ FieldPage.tsx
│   ├─ /hooks           # custom hooks
│   │   └─ useBookmark.ts
│   ├─ /services        # API, sandbox embed helpers, cms connectors
│   │   └─ resourcesService.ts
│   ├─ /stores          # optional: Zustand/Redux
│   ├─ /styles
│   │   └─ globals.css  # tailwind imports + base styles
│   ├─ /types
│   │   └─ index.d.ts
│   ├─ /utils
│   │   └─ helpers.ts
│   ├─ /data
│   │   └─ fields/web-dev.json
│   ├─ App.tsx
│   ├─ main.tsx
│   └─ routes.tsx
├─ /tests
│   └─ components.spec.tsx
├─ package.json
├─ tailwind.config.cjs
├─ vite.config.ts
├─ .eslintrc.cjs
├─ .prettierrc
└─ README.md
```

---

## 🛠️ Getting started (local development)

> These commands assume `npm`. You can replace with `yarn` or `pnpm`.

1. Clone the repo

```bash
git clone <repo-url>
cd developer-fields-explorer
```

2. Install dependencies

```bash
npm install
```

3. Run the dev server

```bash
npm run dev
```

4. Build for production

```bash
npm run build
```

5. Preview production build locally

```bash
npm run preview
```

---

## 📜 Available scripts (package.json)

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint --ext .ts,.tsx src",
    "format": "prettier --write \"**/*.{ts,tsx,js,jsx,json,md}\"",
    "test": "jest",
    "type-check": "tsc --noEmit"
  }
}
```

---

## 🧭 Data model (example)

Create a JSON file per field under `src/data/fields/` (e.g. `web-dev.json`). Example schema:

```json
{
  "id": "web-dev",
  "title": "Web Development",
  "summary": "Build dynamic, responsive websites and web apps using HTML, CSS, JavaScript, and modern frameworks.",
  "tiers": {
    "beginner": [
      {"id":"html","title":"HTML","desc":"Structure content with semantic tags","hours":8},
      {"id":"css","title":"CSS","desc":"Layout & responsive design; Flexbox/Grid","hours":12}
    ],
    "intermediate": [
      {"id":"js","title":"JavaScript","desc":"DOM, async, fetch, ES6+","hours":30},
      {"id":"react","title":"React","desc":"Components, hooks, state, routing","hours":40}
    ],
    "advanced": [
      {"id":"testing","title":"Testing","desc":"Jest, React Testing Library","hours":15},
      {"id":"deploy","title":"Deployment","desc":"CI/CD, Vercel/Netlify, Docker basics","hours":12}
    ]
  },
  "resources": [
    {"title":"MDN Web Docs","type":"docs","url":"https://developer.mozilla.org","tags":["docs","free"]},
    {"title":"freeCodeCamp - Responsive Web Design","type":"course","url":"https://freecodecamp.org","tags":["course","free"]}
  ],
  "projects": [
    {"title":"Personal Portfolio","desc":"Static site with responsive layout","difficulty":"beginner","repoTemplate":"link-to-template"},
    {"title":"To-Do App (React)","desc":"CRUD with local state or backend","difficulty":"intermediate"}
  ],
  "quiz": [
    {"question":"What does HTML stand for?","options":["Hyper Text Markup Language","High Text Machine Language","Hyperlinks and Text Markup Language"],"answerIndex":0}
  ]
}
```

---

## ➕ How to add a new field (step-by-step)

1. Copy `src/data/fields/web-dev.json` → `src/data/fields/<new-field>.json` and update content.
2. Add any assets (icons, images, Lottie) to `src/assets/<new-field>/`.
3. If required, add route in `routes.tsx`: `/field/<new-field>` mapping to `FieldPage`.
4. Ensure `FieldPage` reads `id` and loads the corresponding JSON file from `src/data/fields` (dynamic import preferred).
5. Write any field-specific visual tweaks in `src/pages/FieldPage.tsx` or as small, encapsulated components under `components/`.
6. Add at least 3 resources and 3 project templates for the new field.

---

## 🧩 Components & conventions (quick guide)

- Keep presentational components in `/components` and pages/layouts in `/pages` and `/layouts`.
- Use TypeScript interfaces for props and data models. Export shared types from `/types/index.d.ts`.
- Encapsulate complex animations (Three.js, Framer Motion) in a single component with a small props API.
- Use hooks for reusable behavior (e.g. `useBookmark`, `useQuiz`) and keep side-effects outside presentational components.

---

## ✅ Testing & CI

- Add unit tests for critical components (`RoadmapVisualizer`, `Quiz`, `LiveEditor`).
- Add one integration test to assert Home → Field routing and basic render of `/field/web-dev`.
- Use GitHub Actions to run `lint`, `test`, and `build` on PRs.

---

## 🚀 Deployment

- Recommended: Vercel or Netlify.
- Setup: connect GitHub repo, set build command `npm run build`, publish directory `dist`.
- Optionally configure environment variables for sandbox/CMS embeds in the hosting platform.

---

## ♿ Accessibility & Performance

- Use semantic HTML and proper ARIA attributes for interactive elements.
- Manage focus when opening modals or drawers.
- Aim for good Lighthouse scores: reduce bundle size, lazy-load 3D assets, and show skeletons/placeholders while anims load.

---

## 🤝 Contributing

1. Fork the repo and create a feature branch: `feat/<short-desc>`.
2. Follow Conventional Commits in PRs.
3. Run `npm run lint` and `npm test` before opening a PR.
4. Ensure type checks pass: `npm run type-check`.

---

## 📚 Curated resources (starter list)

- MDN Web Docs — https://developer.mozilla.org
- freeCodeCamp — https://freecodecamp.org
- roadmap.sh — https://roadmap.sh
- The Odin Project — https://www.theodinproject.com
- Frontend Masters — https://frontendmasters.com

---

## 🧾 License

This project is open-source. Add a license of your choice (MIT recommended). Include a `LICENSE` file at repo root.

---

## 👋 Next steps I can help with

- Scaffold the Vite + React + Tailwind project with the exact folder structure.
- Implement the Home → Web Dev flow with a placeholder RoadmapVisualizer.
- Build the full Web Dev page including 3D visual, live editor embed, and quiz.

---

*README generated by Assistant. Modify links, resource lists, and sample JSON to match your content sources before publishing.*
