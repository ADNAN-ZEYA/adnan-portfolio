# Adnan Zeya — Portfolio

A Next.js App Router portfolio for commercial work, independent projects, experience and client enquiries. Source certificates and private documents remain under assets. See [release readiness](docs/qa/release/READINESS.md) for current verification.

## Local setup

Use Node.js 20.9 or newer (Node 22 recommended).

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open the URL printed by Next.js. Set `NEXT_PUBLIC_SITE_URL` to the eventual public origin before production builds. Email delivery additionally needs the server-only variables in `.env.example`; see `docs/DEPLOYMENT.md`. Until configured, the enquiry form reports that it is unavailable and provides an email fallback.

```powershell
npm run typecheck
npm run lint
npm run build
npm start
```

## Content

Edit the typed arrays in `src/content/data.ts` to update projects, skills, experience, recognition and services. Project `missing` fields are internal and are not rendered. Routes and reusable presentation components live in `src/app` and `src/components`. The provided résumé remains outside the public application pending explicit publication approval.

## Deployment

Deploy the Next.js application to a Node-compatible host such as Vercel; GitHub Pages cannot run its enquiry endpoint. Follow `docs/DEPLOYMENT.md` for environment, rate limiting, DNS and verification. No deployment has been performed.
