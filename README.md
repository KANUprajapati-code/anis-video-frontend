# Rajvadi Anish Sinh — Frontend

React, Vite, Tailwind CSS, Framer Motion, and Three.js web application for Rajvadi Anish Sinh.

## Vercel Deployment

1. Import `KANUprajapati-code/anis-video-frontend` in **Vercel**.
2. Framework Preset: **Vite** (`npm run build`, Output Directory: `dist`).
3. Add Environment Variable:
   - `VITE_API_BASE_URL=https://<your-render-service>.onrender.com`
4. Deploy. `vercel.json` handles React Router SPA rewrites and `noindex` headers for `/client-gallery/*` and `/admin/*`.
