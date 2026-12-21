# Jose Paul Jenson — Personal Website

![Screenshot from 2024-05-16 10-07-16](https://github.com/Im-Josepaul/NewCV/assets/64831240/5089af8a-afbf-40bc-9ee9-944ee8d121ae)

Welcome to my personal portfolio website!

You can visit the live website [here](https://im-josepaul.github.io/NewCV/).

> **Architecture:** Migrated from static HTML to **Astro.js (SSR)** powered by an **Express + PostgreSQL + Drizzle ORM** backend API. The exact same codebase runs on a **Raspberry Pi 2 Model B** (tuned local PostgreSQL or managed free tier) and on cloud platforms like **Railway / Render / Neon** simply by changing environment variables.

## Overview

- **Home**: Hero header with typing animation, navigation, and social links (GitHub & LinkedIn).
- **About**: Bio, education snapshot, key counters, categorized skills, and tech stack overview.
- **Resume**: Professional summary, work experience, education, leadership experience, certifications, and publication.
- **Projects**: Highlights of featured projects, publication, and leadership achievements.
- **Contact**: Location, social profiles, and contact form persisted to PostgreSQL (with a pluggable notification hook in `server/mailer.js` for future Gmail token integration).

## Technologies Used

- **Frontend**: [Astro.js](https://astro.build/) (SSR via `@astrojs/node`), Bootstrap 5, Bootstrap Icons, Boxicons, Remixicon, Typed.js, PureCounter, Waypoints, Swiper, GLightbox, Isotope
- **Backend**: Express.js, `zod`, `cors`, `express-rate-limit`
- **Database**: PostgreSQL with [Drizzle ORM](https://orm.drizzle.team/) and pure-JS `node-postgres` (`pg`) — zero native ARMv7 compilation required

## Project Structure

```text
├── database/
│   ├── db/
│   │   ├── index.js     # PostgreSQL pool & Drizzle client
│   │   ├── schema.js    # Relational + jsonb schema for all portfolio sections
│   │   └── seed.js      # Idempotent seed script with current site data
│   ├── drizzle/         # Generated SQL migrations
│   └── postgres/
│       └── postgresql-pi.conf  # Lightweight Postgres config for 1 GB Pi 2 Model B
├── public/
│   └── assets/          # Static CSS, JS, images, and vendor libraries
├── server/
│   ├── auth.js          # Timing-safe ADMIN_API_KEY middleware for /api/admin/*
│   ├── crud.js          # Reusable CRUD + reorder router for admin endpoints
│   ├── mailer.js        # Contact form email notification stub
│   └── validation.js    # Zod schemas & safe URL validation
├── src/
│   ├── components/      # Prop-driven Header, About, Resume, Projects, Contact
│   ├── layouts/         # Base HTML layout and asset includes
│   ├── lib/
│   │   └── portfolio.ts # Live API fetcher with last-good snapshot fallback
│   └── pages/
│       ├── index.astro  # SSR page fetching live portfolio data
│       └── api/
│           └── contact.ts # Same-origin proxy to backend POST /api/contact
├── astro.config.mjs     # Astro SSR config (standalone Node adapter)
├── docker-compose.yml   # Optional local / Pi PostgreSQL container
├── drizzle.config.js    # Drizzle Kit config
├── index.js             # Express backend API entry point
└── .env.example         # Environment variable template
```

## API Endpoints

### Public
- `GET /api/health` — Database connectivity & uptime check
- `GET /api/portfolio` — Visible portfolio data (excludes `contact_messages` and hidden rows)
- `POST /api/contact` — Validates & saves a contact message to PostgreSQL (rate-limited; triggers `server/mailer.js` hook)

### Authenticated Admin (`/api/admin/*`)
Protected by `ADMIN_API_KEY` (`Authorization: Bearer <key>` or `X-Admin-Token: <key>`). Fails closed with `503` if `ADMIN_API_KEY` is not set. Ready for a separate Admin CRUD website:
- `GET /api/admin/portfolio` — Full portfolio including hidden rows
- `GET /api/admin/profile`, `PATCH /api/admin/profile`
- Full CRUD + reorder (`GET`, `GET /:id`, `POST`, `PATCH /reorder`, `PATCH /:id`, `DELETE /:id`) on:
  - `/api/admin/about-info`
  - `/api/admin/social-links`
  - `/api/admin/counters`
  - `/api/admin/skill-bars`
  - `/api/admin/skill-groups`
  - `/api/admin/tech-focus`
  - `/api/admin/resume-entries`
  - `/api/admin/projects`
- Contact inbox: `GET /api/admin/contact-messages`, `PATCH /api/admin/contact-messages/:id`, `DELETE /api/admin/contact-messages/:id`

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v22 or newer recommended)
- PostgreSQL (local, Docker, Neon, Supabase, or Railway)

### 1. Install Dependencies & Configure Env

```bash
npm install
cp .env.example .env
# Edit .env with your DATABASE_URL and a strong ADMIN_API_KEY
```

### 2. Start PostgreSQL (Optional via Docker)

```bash
docker compose up -d postgres
```

### 3. Push Schema & Seed Initial Data

```bash
npm run db:push
npm run db:seed
```

*(Alternatively, run `npm run db:generate` and `npm run db:migrate` to apply versioned SQL migrations from `database/drizzle/`.)*

### 4. Run in Developer Mode

Run the backend API server and Astro frontend in separate terminals:

```bash
# Terminal 1: Backend API server (http://localhost:3000)
npm run api:dev

# Terminal 2: Astro SSR dev server (http://localhost:4321)
npm run dev
```

Or specify host and port for Astro explicitly:

```bash
npm run dev -- --host 0.0.0.0 --port 4321
```

#### Managing the Astro Dev Server

```bash
npx astro dev status   # Check if the dev server is running
npx astro dev logs     # View dev server logs
npx astro dev stop     # Stop the dev server
```

### 5. Build & Run for Production

```bash
npm run build
npm run api:start   # Starts Express backend on PORT (default 3000)
npm start           # Starts Astro SSR server (node ./dist/server/entry.mjs)
```

> **Raspberry Pi 2 Model B tip:** Build `dist/` on your laptop and copy it to the Pi instead of running `npm run build` on 1 GB RAM. Use `API_BASE_URL=http://127.0.0.1:3000` when both run on the same machine, or switch `DATABASE_URL` to Neon/Supabase/Railway for zero-code cloud failover.

## Contributing

If you have any suggestions for improvement or spot an issue, feel free to open an issue or submit a pull request.
