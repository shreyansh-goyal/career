# Shreyansh Goyal – portfolio

React + Vite. The build pre-renders the page to plain HTML, so search engines and AI crawlers can read everything without running JavaScript.

## Run it

    npm install
    npm run dev       # local dev server
    npm run build     # production build in dist/ (pre-rendered)
    npm run preview   # serve the build locally

## Edit content

All text lives in `src/data.js`: projects, articles, experience, education, certifications, skills.

- **Project images:** put files in `public/projects/` (e.g. `footnote.png`, 16:11 works best) and set `image: '/projects/footnote.png'`.
- **Live demos:** set `demo: 'https://...'`. Empty means the button is hidden.

## Deploy

Vercel or Netlify: framework "Vite", build command `npm run build`, output folder `dist`. Then point `shreyansh.me` at it.

`public/robots.txt`, `public/sitemap.xml` and `public/llms.txt` are copied to the site root. Update `llms.txt` when you add projects.
