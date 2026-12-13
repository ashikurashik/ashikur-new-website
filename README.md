# ZiHaD — Google Ads & Tracking Specialist (lime-black portfolio + CMS)

Portfolio for **ZiHaD, PPC & Conversion Tracking Specialist** (based in
Bangladesh, working remotely worldwide). Next.js 14 + TypeScript + Tailwind.
Design: near-black background, lime accent, purple glow, huge condensed
headings with a handwritten script accent word, floating pill header, hero
tracking-dashboard panel with orbit ring and floating skill chips, tool
marquee, numbered hover-lime service rows, project cards, profiles, process
timeline, blog placeholder, glow CTA, contact form, giant footer wordmark.

Content (services, projects, skills, profile, socials) is seeded from
`lib/seed.ts` / `data/db.json` and fully editable in the admin panel.
Placeholder contact email (`hello@example.com`) and profile links should be
replaced with real ones in Admin → Profile / Social. Upload a real photo in
Admin → Profile to replace the hero/about dashboard-panel fallback.

This site uses its own tables (`ashikur2_content`, `ashikur2_theme`,
`ashikur2_messages`) and media bucket (`ashikur2-media`) in the shared
Supabase project, so editing here never changes other sites.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
npm start
```

Without env vars it runs on the local JSON store (`data/db.json`).
Admin first run: `/admin/setup`.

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
   | `CONTACT_NOTIFY_EMAIL` | Inbox that receives contact-form emails |
   | `NEXT_PUBLIC_SITE_URL` | `https://zihad-tracking.vercel.app` (sitemap/robots base) |

   Optional: `SUPABASE_URL` (alternative to the NEXT_PUBLIC one), `RESEND_FROM`,
   or SMTP vars (`SMTP_HOST/PORT/USER/PASS` — Gmail app password only).
4. Deploy. Admin login at `/admin/login`.

## Admin panel

`/admin` — Overview, Profile, Hero, About, Services, Skills, Experience,
Education, Projects, Certifications, Testimonials, Messages, Social,
Navigation, Settings, Theme (presets incl. default **Lime Black**, custom
colors/font/template), Media, Logs, Backup. Content/theme/messages persist in
Supabase; contact form messages also email via Resend when configured.
