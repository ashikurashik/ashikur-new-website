# Ashikur — New Website (lime-black portfolio + CMS)

Separate new portfolio for **Md. Ashikur Rahman, Assistant IT Officer at Uttara
University**. Next.js 14 + TypeScript + Tailwind. Design: near-black background,
lime accent, purple glow, huge condensed headings with a handwritten script
accent word, floating pill header, portrait disc with orbit ring and floating
skill chips, tool marquee, numbered hover-lime service rows, project cards,
process timeline, glow CTA, contact form, giant footer wordmark.

This site is independent from mdashikurrahman.vercel.app: same Supabase project
and same admin login, but its own tables (`ashikur2_content`, `ashikur2_theme`,
`ashikur2_messages`) and media bucket (`ashikur2-media`), so editing here never
changes the old site.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
npm start
```

Without env vars it runs on the local JSON store (`data/db.json`, seeded from
`lib/seed.ts` with Ashikur's real content). Admin first run: `/admin/setup`.

## Deploy (Vercel + Supabase)

1. Run `supabase/setup.sql` once in the Supabase SQL Editor (creates the
   `ashikur2_*` tables, grants, and the public `ashikur2-media` bucket).
2. Create a new Vercel project from this folder/repo.
3. Set environment variables (Production + Preview + Development):

   | Variable | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase service_role key (server-only, never commit) |
   | `RESEND_API_KEY` | Resend API key for contact email notification |
   | `CONTACT_NOTIFY_EMAIL` | `ashik.rpir1@gmail.com` |
   | `NEXT_PUBLIC_SITE_URL` | `https://ashikur-it-officer.vercel.app` (sitemap/robots base) |

   Optional: `SUPABASE_URL` (alternative to the NEXT_PUBLIC one), `RESEND_FROM`,
   or SMTP vars (`SMTP_HOST/PORT/USER/PASS` — Gmail app password only).
4. Deploy. Admin login at `/admin/login` uses the same email/password as the
   old site (shared `admin_accounts`).

## Admin panel

`/admin` — Overview, Profile, Hero, About, Services, Skills, Experience,
Education, Projects, Certifications, Testimonials, Messages, Social,
Navigation, Settings, Theme (presets incl. default **Lime Black**, custom
colors/font/template), Media, Logs, Backup. Content/theme/messages persist in
Supabase; contact form messages also email via Resend when configured.
