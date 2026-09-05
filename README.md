This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

Production: https://beakminhduc.vercel.app

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# Chay website

Can cai Node.js 20.9 tro len, sau do chay tu thu muc repo:

```powershell
cd D:\Code\MinhDuc_portfolio
npm ci
npm run dev
```

Mo website tren may hien tai tai `http://localhost:3000`.
May khac trong cung mang co the mo `http://100.125.6.51:3000`.

Sau khi thay doi `next.config.ts`, hay dung server bang `Ctrl+C` va chay lai
`npm run dev`.

## Portfolio customization

- Edit profile information, experience, projects, research, and certificates in `data/portfolio.ts`.
- Edit the light and dark palettes in `app/globals.css`. Semantic tokens control surfaces, text, borders, and a soft blue palette with muted violet and amber accents.
- The initial theme follows the visitor's system preference. The theme button saves their choice locally.
- The contact form opens an email draft in the visitor's mail app for review and sending.
- CV and certificate PDFs are served from `public/`.
- The certificate gallery scrolls automatically to the right. Hover or keyboard focus stops it; reduced-motion preferences use a static, scrollable gallery.
