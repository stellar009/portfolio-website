# STELLAR009 · Portfolio-v2

> `> BOOTING STELLAR009 TERMINAL — BUILD 2.1.0`
> `> RETRIEVING MISSION LOG [3 FILES]`
> `> ACCESS GRANTED — WELCOME, OPERATOR`

**Live:** [stellar009-portfolio-v2.netlify.app](https://stellar009-portfolio-v2.netlify.app)

My personal portfolio, rebuilt as a sci-fi terminal: it boots like a machine, reads like a mission dossier, and still works on a phone. I'm **Dheeraj Vishwakarma** (stellar009) — a Unity game developer focused on performance optimization and technical art (URP/HDRP, Shader Graph, WebGL). This is v2 — a full rewrite that replaced v1, now the one and only live version of my portfolio.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-1.3-F472B6?logo=bun&logoColor=white)
[![Deployed on Netlify](https://img.shields.io/badge/deployed_on-Netlify-00C7B7?logo=netlify&logoColor=white)](https://stellar009-portfolio-v2.netlify.app)

## Overview

A single-page Next.js 16 (App Router) site styled like an operator terminal. Every section is framed as part of the fiction — the hero and about are my **Profile**, projects are the **Mission Log**, skills are the **Arsenal**, education is **Training**, and contact is **Comms**. Under the hood it is a normal, boring, well-typed React app — which is exactly the point.

## Features

- **Boot intro** — a terminal-style boot sequence (`BootIntro`) with a skip link, so returning visitors aren't trapped in a loading screen
- **Decode text effect** — headlines scramble-decode on view (`DecodeText` + `decode-manager`)
- **HUD chrome** — animated canvas particle field, custom cursor, film-grain overlays and corner HUD framing
- **Mission Log** — project dossiers with stat readouts, tech tags, and play/source links
- **Scroll reveals** — section-level enter animations powered by framer-motion
- **Single data source** — every word on the site lives in one file: `src/components/portfolio/data.ts`
- **Accessibility touches** — skip-to-content link and semantic landmarks, despite the sci-fi skin
- **shadcn/ui primitives** — the full Radix-based kit, wired through Tailwind CSS v4 tokens

## Mission Log — featured builds

The site showcases the games I have shipped. Quick dossier of the three entries:

### M-01 · Horizon Rise — 3D sci-fi puzzle (Unity · URP)

Solo project, shipped Oct 2025 – Feb 2026.

- VRAM cut by **58%** (512 MB → 216 MB); VRAM crashes eliminated across **10 device configs**
- 10-minute timed core mission; dynamic quality scaling indexed by VRAM at launch
- [Play on itch.io](https://stellar009.itch.io/horizon-rise) · [Source](https://github.com/stellar009/Horizon-Rise)

### M-02 · ReCollection — 2D puzzle-platformer (Unity · URP 2D)

Tantra Fiesta Game Jam, IIIT Nagpur — 11 days, two-person team, "Plot Twist" theme.

- Dual flip mechanics: gravity and control inversion, with levels re-used for inverted passes (2x content depth)
- Custom Shader Graph effects; physics bugs hunted and fixed under jam pressure
- [Play on itch.io](https://stellar009.itch.io/recollection) · [Source](https://github.com/stellar009/ReCollection)

### M-03 · XeCute — browser card game (Unity 6.6 · WebGL)

Official 2026 Unity Game Jam — 9-day build, verified on desktop and Android browsers.

- 100% ScriptableObject-tunable gameplay; zero UI-to-logic coupling via a static event bus
- Ranked across all judging criteria; best finish in Sound Design
- [Play in browser](https://stellar009.itch.io/xecute) · [Source](https://github.com/stellar009/XeCute)

## Tech Stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript 5 |
| Styling | Tailwind CSS v4, shadcn/ui (Radix UI), tw-animate-css |
| Motion | framer-motion, custom canvas particle field |
| Data | Prisma 6 + SQLite (starter scaffolding — see notes below) |
| Runtime | Bun (dev, build and production start) |
| Quality | ESLint 9, Zod |

## Project Structure

```text
Portfolio-v2/
├── prisma/                  # Prisma schema (SQLite) + migrations
├── db/                      # SQLite database file (custom.db)
├── public/                  # Static assets — resume PDF, images
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # The one-page portfolio
│   │   ├── globals.css      # Tailwind v4 theme tokens (CRYO/AZURE palette)
│   │   └── api/             # App Router API route handlers
│   ├── components/
│   │   ├── portfolio/       # The site: sections, effects, and data.ts
│   │   └── ui/              # shadcn/ui primitives
│   ├── hooks/               # Custom React hooks
│   └── lib/                 # utils.ts, Prisma client (db.ts)
├── mini-services/           # Small side services
├── examples/                # Example code (WebSocket demo)
├── scripts/                 # Helper scripts
├── tests/                   # Tests
├── Caddyfile                # Reverse-proxy config for deployment
└── package.json
```

The interesting folder is `src/components/portfolio/` — `Nav`, `Hero`, `About`, `Projects`, `Skills`, `Education`, `Contact`, `Footer` for sections, plus the effects: `BootIntro`, `CustomCursor`, `ParticleField`, `DecodeText`, `Reveal` and `hud`.

## Getting Started

Prerequisites: [Bun](https://bun.sh) 1.3+ (the `start` script targets Bun; `dev` and `build` also run through it).

```bash
# install dependencies
bun install

# start the dev server on http://localhost:3000 (logs to dev.log)
bun run dev

# production build (standalone output)
bun run build

# run the production server (logs to server.log)
bun run start

# lint
bun run lint
```

**About the database:** the portfolio itself never touches it — all content is static and comes from `data.ts`. The Prisma + SQLite layer (`User`/`Post` models, `db/custom.db`) is scaffolding from the starter template, kept for future features. If you want to use it, point `DATABASE_URL` at `db/custom.db` in a `.env` file and run `bun run db:push` or `db:migrate`.

## Make It Yours

Want a terminal portfolio of your own? Everything interesting is in one place:

- **All content** — profile, stats, skills, education, projects, nav labels and boot lines: edit `src/components/portfolio/data.ts`
- **Boot sequence** — rewrite the `bootLines` array in the same file
- **Resume** — replace `public/Dheeraj_Vishwakarma_Resume_GameDeveloper.pdf` and update the link in `data.ts`
- **Theme** — the CRYO/AZURE palette is defined as Tailwind v4 tokens in `src/app/globals.css`
- **Effects** — turn the fiction down a notch by removing `BootIntro`, `CustomCursor` or `ParticleField` imports in `src/app/page.tsx`

## Comms

Open to work — entry-level Unity roles.

- Email: [dheeraj32vi@gmail.com](mailto:dheeraj32vi@gmail.com)
- GitHub: [@stellar009](https://github.com/stellar009)
- LinkedIn: [dheeraj-vishwakarma](https://www.linkedin.com/in/dheeraj-vishwakarma-4a5b76351)
- Games: [stellar009.itch.io](https://stellar009.itch.io)

---

Built by Dheeraj Vishwakarma. Boot sequence intentional.
