# ZOE FAMILY HUB

A Next.js 14 website for ZOE FAMILY HUB, using React and TypeScript.

## Institution order and launch status
1. **ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE** — active institution; admissions interest form included.
2. **ZOE EXPERIENCE FELLOWSHIP** — coming soon.
3. **ZOE EXPERIENCE SCHOOL OF MINISTRY** — coming soon.

## Pages
- Home and About
- ZESOLAM information: `/zesolam`
- ZESOLAM application: `/apply`
- Admissions information: `/admissions`
- Fellowship (coming soon): `/fellowship`
- School of Ministry (coming soon): `/ministry`
- Contact: `/contact`
- Admin workspace overview: `/admin`
- Admin applications preview: `/admin/applications`
- Admin institution manager preview: `/admin/programmes`
- Admin announcements preview: `/admin/announcements`
- Admin website content preview: `/admin/content`
- Admin sign-in setup notice: `/admin/login`

## Run locally
1. Install Node.js LTS.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add the Supabase project URL and server secret key to `.env.local`.
5. Run `npm run dev` and open http://localhost:3000.

## Supabase admissions setup
1. Use your existing Supabase project.
2. Open its SQL Editor and run the contents of `supabase/schema.sql`.
3. In your hosting provider's server-side environment variables, set:
   - `NEXT_PUBLIC_SUPABASE_URL` — your project's URL.
   - `SUPABASE_SECRET_KEY` — the project's secret key.
4. Keep `SUPABASE_SECRET_KEY` private. Never add it to client-side code, a `NEXT_PUBLIC_` variable, or a Git commit. Do not send it in chat.
5. For older projects that still use a service-role key, `SUPABASE_SERVICE_ROLE_KEY` is also supported as a fallback.

The application endpoint validates submitted fields server-side and stores applications in the `applications` table. The form returns a setup message until the project URL, server secret, and SQL schema are configured.

## Admin workspace
The `/admin` workspace and its sub-pages are preview interfaces only. They contain no applicant records and do not provide live management actions. The SQL schema includes an `admin_users` allow-list and administrator-only read/update policies for applications. Supabase Auth, server-side session verification, and adding an authorised user UUID to the allow-list must be completed before enabling live administration. Do not expose applicant data through a public dashboard.

## Current limitations
- This repository has not yet been deployed or run through a production build.
- The contact form is still a front-end demonstration and does not send messages.
- Admin authentication and live content management are not connected yet.
- Programme dates, fees, entry requirements, leadership names and official contact details have not been invented; add them only after confirmation.
