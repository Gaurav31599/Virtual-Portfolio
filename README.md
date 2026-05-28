# Gaurav Upadhyay Analytics Portfolio

A premium dark React and Three.js portfolio presenting Gaurav Upadhyay's analytics projects across finance, healthcare, manufacturing operations, and performance intelligence.

## Project Purpose
This site is designed as the single public portfolio link for recruiters, hiring managers, and professional contacts. It frames Gaurav's story from computer science and enterprise application development into MSc data science, manufacturing process optimisation, and 2023-present analytics portfolio projects.

## Tech Stack
- React
- Vite
- Three.js
- @react-three/fiber
- @react-three/drei
- Framer Motion
- Tailwind CSS
- Lucide React
- Vercel

## Local Setup
```bash
npm install
npm run dev
```

On this Windows workspace, `npm run dev` builds and serves the production preview so the local command avoids Vite's dependency scanner permission issue.

## Production Build
```bash
npm run build
```

## Vercel Deployment
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Updating Content
- Project links, titles, statuses, and descriptions live in `src/data/projects.js`.
- Core skills live in `src/data/skills.js`.
- Career timeline entries live in `src/data/journey.js`.
- Contact links live in `src/data/profile.js`.
- The downloadable CV is `public/Gaurav_Upadhyay_Master_CV.docx`.

## Design Direction
The design uses a dark premium interface with transparent glass panels, cyan/silver/violet accents, an Intelligence Command Table hero visual, and a career journey section above the narrative.

## Future Improvements
- Replace placeholder live demo and case study links as each app is deployed.
- Add project detail pages once each project has a stronger case study.
- Add the next built projects by appending entries in `src/data/projects.js`.
