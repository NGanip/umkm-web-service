# umkm-web-service

Layanan pembuatan website untuk UMKM Indonesia.

**Business name:** DigitalkanUsahamu

## Tech Stack

- SvelteKit + TypeScript
- Tailwind CSS 4
- Vercel (hosting)
- Turso/libSQL (database)
- Drizzle ORM
- Xendit QRIS (payments)

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

## Environment Variables

Copy `.env.example` to `.env` and fill in:

- \`DATABASE_URL\` — Turso database URL
- \`DATABASE_AUTH_TOKEN\` — Turso auth token
- \`XENDIT_API_KEY\` — Xendit API key
- \`ADMIN_PASSWORD\` — Admin dashboard password
- \`VITE_WA_NUMBER\` — WhatsApp number (with country code, no +)

## Scripts

- \`npm run dev\` — Start dev server
- \`npm run build\` — Build for production
- \`npm run test\` — Run unit tests
- \`npm run db:push\` — Push schema to database
