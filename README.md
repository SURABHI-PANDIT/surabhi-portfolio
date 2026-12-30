# Surabhi Pandit — Portfolio

A static personal portfolio website built with HTML, CSS, and JavaScript. Vite provides the local development server and production build for the home page and projects page.

## Pages and files

- `index.html` — portfolio home page
- `projects.html` — project listings
- `style.css` — shared responsive styles and themes
- `script.js` — navigation, theme toggle, project filters, and contact controls
- `assets/` — portfolio images

## Run locally

**Prerequisite:** Node.js and npm

```bash
npm install
npm run dev
```

Vite prints the local development URL when the server starts.

## Production build

```bash
npm run build
```

The production files are written to `dist/`. Preview them locally with:

```bash
npm run preview
```

## Deploy on Vercel

Import the GitHub repository into Vercel. Use the Vite framework preset, `npm run build` as the build command, and `dist` as the output directory. This portfolio is static and does not require environment variables or a server API.
