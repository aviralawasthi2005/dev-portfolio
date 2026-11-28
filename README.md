# Aviral Awasthi — Portfolio

Personal portfolio website for **Aviral Awasthi**, a Backend & Full-Stack Developer based in Kanpur, India. Built with an editorial "developer's notebook" aesthetic using Next.js (App Router), Tailwind CSS, and Framer Motion.

## Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4 with custom CSS variables (warm paper `#F4F1EA` / warm charcoal `#181614` + burnt orange `#D9480F`)
- **Typography**: `Fraunces` (display serif), `DM Sans` (body), `JetBrains Mono` (labels, dates, tags) via `next/font/google`
- **Motion**: Framer Motion (subtle scroll reveals, interactive hero API notebook, cursor follower)

## Editing Content

All portfolio copy, experience entries, projects, skills, education, certifications, and social links live in a single centralized file:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

Update the placeholder project URLs (`liveUrl`, `codeUrl`), social links, or add your third project directly in `src/data/portfolio.ts`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
A printable résumé view is also available at `/resume`.

## Production Build

```bash
npm run build
npm run start
```

## Deploy on Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`).
4. Update `portfolioData.meta.url` in `src/data/portfolio.ts` with your production domain so Open Graph metadata resolves to your live URL.
