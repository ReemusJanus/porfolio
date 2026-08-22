# Reemus Janus J — Portfolio

A DevOps-engineer portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**,
and **Framer Motion**. The design leans into the subject's own world — dashboards, deploy
pipelines, and terminal sessions — instead of a generic template.

## What's inside

- `app/` — App Router pages, layout, global styles, and `data.ts` (all resume content, edit here)
- `components/` — Nav, Hero (animated boot sequence + live pipeline), Experience log, Skills grid,
  Projects, Education/Certifications, Contact, Footer
- Fonts: Space Grotesk (display), IBM Plex Sans (body), JetBrains Mono (data/labels) via `next/font`

## Run it locally

Requires Node.js 18.17+ and an internet connection (for `npm install` and font downloads).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit your content

Everything text-based — name, summary, stats, skills, experience bullets, projects, education,
certifications, contact links — lives in `app/data.ts`. Change it there; the whole site updates.

## Build for production

```bash
npm run build
npm run start
```

## Deploy

Push to a GitHub repo and import it on [Vercel](https://vercel.com/new) — zero config needed for
a standard Next.js app. Netlify and any Node-capable host work too.
# porfolio
