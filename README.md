# baekminhduc

Personal portfolio of Ngo Pham Minh Duc, AI Engineer and AI Researcher.

Live site: https://baekminhduc.vercel.app

Built with Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, and next-themes. Deployed on Vercel.

## Run locally

Requires Node.js 20.9 or later.

```powershell
cd D:\Code\MinhDuc_portfolio
npm ci
npm run dev
```

Open http://localhost:3000.

The dev server listens on all interfaces, so other devices on the same network can open it at `http://<this-machine-ip>:3000`. Add that address to `allowedDevOrigins` in `next.config.ts`, then stop the server with `Ctrl+C` and start it again: config changes need a restart.

Other scripts: `npm run build` (production build), `npm run start` (serve the build), `npm run lint`.

## Editing the content

- Profile, experience, projects, research, awards, certificates, and contact links all live in `data/portfolio.ts`. The components only render this data.
- Light and dark palettes are in `app/globals.css`. Semantic tokens control surfaces, text, borders, and a soft blue palette with muted violet and amber accents.
- The CV, portrait, and certificate images and PDFs are served from `public/`.

## Behaviour

- The initial theme follows the visitor's system preference. The theme button saves their choice locally.
- The contact form opens an email draft in the visitor's mail app for review and sending. There is no backend.
- The certificate gallery scrolls automatically. Hover or keyboard focus pauses it, and visitors who prefer reduced motion get a static, scrollable gallery.
