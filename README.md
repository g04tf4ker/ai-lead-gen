# ProspectAI Landing Page

Modern SaaS landing page for an AI lead generation service. Built with Next.js 16, React 19, and Tailwind CSS v4 — ready to deploy on Vercel.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — no configuration needed

Or deploy from the CLI:

```bash
npx vercel
```

## Project structure

```
src/
├── app/
│   ├── layout.tsx    # Root layout & metadata
│   ├── page.tsx      # Landing page
│   └── globals.css   # Design tokens & utilities
└── components/
    ├── Header.tsx
    ├── Hero.tsx
    ├── Stats.tsx
    ├── Features.tsx
    ├── HowItWorks.tsx
    ├── Audience.tsx
    ├── CTA.tsx
    └── Footer.tsx
```

## Customization

- **Brand name**: Search/replace `ProspectAI` across components
- **Book Demo CTA**: Update the `mailto:` link in `src/components/CTA.tsx` or swap for Calendly/HubSpot embed
- **Colors**: Edit CSS variables in `src/app/globals.css`
