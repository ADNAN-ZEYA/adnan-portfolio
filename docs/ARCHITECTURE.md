# Architecture

The Next.js App Router renders public pages and statically generates the six case studies. Shared typed content resides in `src/content/data.ts`; presentation lives in `src/components`. The only client components are navigation/theme and the enquiry form. CSS uses local system fonts and tokens for dark and light themes.

Routes: `/`, `/about`, `/experience`, `/work`, `/work/[slug]`, `/services`, `/contact`, `/api/enquiry`, `/robots.txt`, `/sitemap.xml` and the not-found page. The sitemap and canonical URLs require `NEXT_PUBLIC_SITE_URL`.

The enquiry endpoint validates with Zod, checks origin and request size, rejects the honeypot, and uses an atomic Upstash Redis rate counter before sending plain-text mail through Resend. It fails closed if configuration, rate limiting, the Vercel client IP, or delivery is unavailable. No messages are persisted by the application. Provider-side retention and privacy terms must be reviewed before launch.

Security headers include CSP, frame denial, referrer and permissions policies. CSP currently permits inline scripts and styles because the theme bootstrap and Next.js rendering use them; migrate to a nonce-based CSP and validate production integration before claiming a strict CSP. The preexisting `assets` directory is not exposed by Next.js.
