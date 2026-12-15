# Decor Vista — React + Vite Web Application

React 19 + Vite + React Router migration of the **Decor Vista** interior design & home styling website (`index.html`, `about-us.html`, `service.html`, `blog.html`), preserving the exact design, typography (`Bayon` & `Poppins`), color system, visual assets, responsive breakpoints, and interactive animations.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

Output is written cleanly to `dist/`.

## Publishing to GitHub & Vercel

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Decor Vista React application"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. **Deploy to Vercel**:
   - Sign in at https://vercel.com and click **Add New Project**.
   - Import your GitHub repository.
   - If deploying from a repository containing the parent folder, set **Root Directory** to `decor-vista-react`; if you push `decor-vista-react` directly as its own repository, keep Root Directory at `.`.
   - Framework Preset: **Vite** (`npm run build`, output directory: `dist`).
   - Included `vercel.json` automatically configures SPA fallback rewrites (`/(.*) -> /index.html`) so direct navigation and browser refresh work seamlessly on `/about-us`, `/service`, `/blog`, and all client-side routes.
