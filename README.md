# Developer Fields Explorer (devX)

An interactive learning explorer for developer fields.

## ✨ Interactions & Animations
- Smooth hover/tap states and subtle elevation on cards and buttons
- Scroll-in reveals for roadmap items and sections
- Parallax hero with a light “3D” feel on the Home page (Framer Motion + CSS)

Respecting reduced motion:
- If the user has prefers-reduced-motion enabled, motion is minimized by the browser and Framer Motion defaults.

Turn off animations manually:
- Replace `motion` components with regular elements in:
	- `src/components/common/Button.tsx`
	- `src/components/common/Card.tsx`
	- remove `HeroParallax` usage from `src/pages/Home.tsx`

## Scripts
- dev: start Vite dev server
- build: production build
- preview: preview build
- test: run Jest tests

## Tech
- React 18 + Vite + TypeScript
- Tailwind CSS
- Framer Motion

## License
MIT