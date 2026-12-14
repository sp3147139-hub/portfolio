# Suhas Patil — Developer Portfolio

[![Live Site](https://img.shields.io/badge/Live-suhas--patil--portfolio.onrender.com-46E3B7?logo=render&logoColor=white)](https://suhas-patil-portfolio.onrender.com)

Personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## 🌐 Live Portfolio

**Live 24/7 at:** [https://suhas-patil-portfolio.onrender.com](https://suhas-patil-portfolio.onrender.com)

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run lint
npm run build
```

## Hosting on Render

This repository includes a [`render.yaml`](./render.yaml) Blueprint configured for a **Render Static Site**:

- **Build Command**: `npm ci && npm run build`
- **Publish Directory**: `dist`
- **SPA Rewrite**: `/*` → `/index.html`
- **Asset Caching**: `/assets/*` served with `Cache-Control: public, max-age=31536000, immutable`

### Deploy Steps
1. Push this repository to GitHub.
2. In the [Render Dashboard](https://dashboard.render.com/), click **New +** → **Blueprint** (or **Static Site**) and connect your repository.
3. Render will automatically detect `render.yaml` (or use Build Command `npm ci && npm run build` and Publish Directory `dist`).
4. Click **Deploy** to publish your portfolio.
