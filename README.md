# Arun Ganesh — Personal Developer Portfolio

A clean, monochrome editorial developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Features

- Light mode default with a smooth circular **Dark mode toggle** (View Transitions API + `localStorage` persistence).
- Strictly monochrome UI chrome so real project screenshots bring all the color.
- Bundled **Instrument Serif** (display headlines) and **Fustat** (UI, section headings, prose) fonts for zero layout shift.
- Floating frosted-glass pill navigation bar that collapses on scroll and docks to the bottom edge on mobile.
- Expandable experience rows, interactive tabbed project showcase with blur-to-reveal live links, categorized skills with marquee, education table, one-click email copy toast, and resume PDF download.
- Respects `prefers-reduced-motion` and accessible keyboard/focus states.

## Updating Portfolio Content

All portfolio copy, links, experience, projects, skills, and education live in a single typed file:

- `src/data/portfolio.ts`

To update assets:

- Portrait photo: replace `public/images/arun-portrait.jpeg`
- Project previews: add/replace images in `public/images/` and reference them in `PROJECTS`
- Resume PDF: replace `public/resume/Arun_Ganesh_Resume.pdf`

## Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Vercel will automatically detect **Vite** (`vercel.json` is already included) and deploy `dist/`.
