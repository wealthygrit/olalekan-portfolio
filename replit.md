# Olalekan Olashina — Portfolio

A hybrid engineer/developer personal portfolio showcasing both frontend web development and electronic & electrical engineering work.

## Run & Operate

- `pnpm --filter @workspace/portfolio run dev` — run portfolio frontend
- `pnpm --filter @workspace/api-server run dev` — run API server (contact form backend)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

Required env vars/secrets:
- `GMAIL_USER` — Gmail address to send contact form emails from/to
- `GMAIL_APP_PASSWORD` — Gmail App Password (not regular password). Must have 2FA enabled. Generate at myaccount.google.com/apppasswords. If auth fails (EAUTH 535), the App Password needs to be regenerated — do NOT ask user for Resend integration, they declined it.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js**: 24, **Package manager**: pnpm, **TypeScript**: 5.9
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion + wouter (routing)
- **Backend**: Express 5 (healthz only); contact form uses Formspree (no server-side email)
- **Build**: esbuild (CJS bundle for API server)

## Where things live

- `artifacts/portfolio/src/pages/` — all page components (Home, About, Projects, ProjectDetail, Blog, BlogPost, Contact)
- `artifacts/portfolio/src/data/` — projects.ts, blog.ts (content data)
- `artifacts/portfolio/src/components/layout/` — Navbar, Footer, PageTransition
- `artifacts/api-server/src/routes/contact.ts` — contact form email endpoint (`POST /api/contact`)

## Architecture decisions

- Single-page React app with wouter client-side routing; all pages are React components
- Content (projects, blog posts) is stored as TypeScript data files — easy to edit without a CMS
- Contact form POSTs to the Express API server at `/api/contact`; server sends email via Gmail SMTP using Nodemailer
- Dark mode is default; next-themes manages theme state persisted to localStorage
- Google Fonts loaded via `<link>` in index.html (not CSS `@import`) to avoid PostCSS ordering conflict with Tailwind v4

## Product

- Home: cinematic hero, stats, featured projects, services overview
- About: personal story, dual-degree background, skills breakdown
- Projects: filterable grid (All / Engineering / Web) with 11 real projects
- Project Detail: Problem → Approach → Solution → Technologies → Outcome
- Blog: 3 sample articles exploring cross-discipline engineering/web themes
- Contact: form that emails submissions via Gmail SMTP

## Gotchas

- Gmail App Passwords require 2-Step Verification enabled on the Google account
- Tailwind v4 `@import "tailwindcss"` must come before any other CSS — load fonts via HTML `<link>` not CSS `@import`
- API server uses esbuild bundle; always restart workflow after code changes
