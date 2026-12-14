# Sehat Sahara AI website

Next.js (App Router) + TypeScript + Tailwind CSS 4 site for Sehat Sahara AI and Saathi.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
BASE=http://localhost:3000 npm run test:a11y   # axe checks, light and dark
```

## Structure
- `app/[locale]/` pages: Home, Our work (`/work`), Community, Vision and impact (`/approach`), Partner, Privacy, Saathi chat (`/saathi`)
- `app/api/saathi/route.ts` streaming chat endpoint with rate limit. Uses demo replies from `lib/saathi-demo.ts`; forwards to n8n when `N8N_WEBHOOK_URL` is set. Emergency wording is always answered locally.
- `app/[locale]/partner/actions.ts` contact Server Action (Zod, honeypot, rate limit, SMTP). If SMTP isn't configured it tells the visitor the message was **not** sent.
- `messages/*.json` UI text for English, Roman Urdu (`/roman`) and Sindhi (`/sd`, right to left). Missing keys fall back to English.
- `lib/site.ts` contact email, WhatsApp, reviewer name and sourced statistics. Leave a value empty to hide it.
- `components/hero/` the original hero, ported unchanged in design.

## Environment variables
See `.env.example`. Set them in the hosting panel, never in the repo.

## Content rules
Only add statistics with a source link. Mark features Live, Planned or Demo honestly. Real stories only with informed consent.
