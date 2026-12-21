# Jose Paul Jenson — Personal Website

![Screenshot from 2024-05-16 10-07-16](https://github.com/Im-Josepaul/NewCV/assets/64831240/5089af8a-afbf-40bc-9ee9-944ee8d121ae)

Welcome to my personal portfolio website!

You can visit the live website [here](https://im-josepaul.github.io/NewCV/).

> **Migration Notice:** This website has been migrated from static HTML to **[Astro.js](https://astro.build/)**. The original styling, layout, and interactive behavior are preserved, while the page content has been split into modular Astro components so it can easily be wired to a backend server later.

## Overview

- **Home**: Hero header with typing animation, navigation, and social links (GitHub & LinkedIn).
- **About**: Bio, education snapshot, key counters, categorized skills, and tech stack overview.
- **Resume**: Professional summary, work experience, education, leadership experience, certifications, and publication.
- **Projects**: Highlights of featured projects, publication, and leadership achievements.
- **Contact**: Location, social profiles, and contact form.

## Technologies Used

- **Framework**: [Astro.js](https://astro.build/)
- **Styling & UI**: Bootstrap 5, Bootstrap Icons, Boxicons, Remixicon, custom CSS
- **Interactivity**: Typed.js, PureCounter, Waypoints, Swiper, GLightbox, Isotope, vanilla JavaScript

## Project Structure

```text
├── public/
│   └── assets/          # Static CSS, JS, images, and vendor libraries
├── src/
│   ├── components/      # Header, About, Resume, Projects, Contact
│   ├── layouts/         # Base HTML layout and asset includes
│   └── pages/           # index.astro entry page
├── astro.config.mjs     # Astro configuration (host: true, port: 4321)
├── index.js             # Express server stub for future backend integration
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v22 or newer recommended)
- `npm`

### 1. Install Dependencies

```bash
npm install
```

### 2. Run in Developer Mode

Start the Astro development server with live reload:

```bash
npm run dev
```

Or specify the host and port explicitly:

```bash
npm run dev -- --host 0.0.0.0 --port 4321
```

Once running, open:

- **Local:** `http://localhost:4321`
- **Network:** `http://<your-local-ip>:4321`

#### Managing the Dev Server

Astro manages the dev server in the background:

```bash
npx astro dev status   # Check if the dev server is running
npx astro dev logs     # View dev server logs
npx astro dev stop     # Stop the dev server
```

### 3. Build for Production

Generate the static production build in `dist/`:

```bash
npm run build
```

### 4. Preview the Production Build

Serve the built `dist/` folder locally to verify it before deploying:

```bash
npm run preview
```

## Contributing

If you have any suggestions for improvement or spot an issue, feel free to open an issue or submit a pull request.
