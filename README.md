# Arun Ganesh — Multi-Page Developer Portfolio

An animated, multi-page editorial developer portfolio inspired by `ragulsundaram.com`, built with **React**, **TypeScript**, **React Router**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Routes

- **`/`** — Home (clockwise orbital Hero with scroll-velocity speed boost, concise About preview, Experience preview with `2winclouds` logo, tabbed Projects preview, Technical Skills, separate Toolkit infinite marquee, Contact CTA)
- **`/about`** — Full About page (tilted portrait, sticky Table of Contents, journey & interests, animated vertical Experience timeline, Education table, 2-column detailed Toolkit list, career objective)
- **`/projects`** — Alternating 2-column Projects showcase
- **`/projects/:slug`** — Dedicated project detail pages (`/projects/decimerix`, `/projects/2winclouds`, `/projects/sri-sumangali`)
- **`/experience`** — Full vertical Experience timeline (`Freelance Web Developer / Consultant`, `2winclouds` Consultant & Intern with official logo)
- **`/contact`** — Direct contact info, copy-email button, social links, and Resume download

## Updating Portfolio Content

All copy, links, experience, projects, skills, toolkit items, and education live in one typed file:

- `src/data/portfolio.ts`

Assets:

- Portrait photo: `public/images/arun-portrait.jpeg`
- Company logo: `public/images/2winclouds-logo.png`
- Project previews: `public/images/`
- Resume PDF: `public/resume/Arun_Ganesh_Resume.pdf`

## Development & Production

```bash
npm install
npm run dev
npm run lint
npm run build
```

SPA fallback rewrites for nested routes (e.g., refreshing `/projects/decimerix`) are already configured in `vercel.json`.
