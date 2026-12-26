# ZOE FAMILY HUB

A Next.js 14 website for ZOE FAMILY HUB, using React and TypeScript.

## Institution order and launch status
1. **ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE** — active institution; admissions interest form included.
2. **ZOE EXPERIENCE FELLOWSHIP** — coming soon.
3. **ZOE EXPERIENCE SCHOOL OF MINISTRY** — coming soon.

## Pages
- Home and About
- Branded not-found, loading and error states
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

## Supabase setup
Use the existing Supabase project. Run the complete `supabase/schema.sql` file in its SQL Editor. It creates the applications, contact enquiries and administrator allow-list tables, with row-level security policies.

Set these environment variables on the server:
- `NEXT_PUBLIC_SUPABASE_URL` — project URL.
- `SUPABASE_SECRET_KEY` — private project secret key.

For older projects, `SUPABASE_SERVICE_ROLE_KEY` is supported as a fallback. Never put either secret key in client-side code, a `NEXT_PUBLIC_` variable, GitHub, or chat.

The application form writes to `applications`; the contact form writes to `contact_enquiries`. Both use server routes and require the database schema and server environment variables to be configured.

## Admin workspace
The `/admin` workspace and sub-pages are currently setup previews. They do not show applicant records or provide live management actions. The schema includes an `admin_users` allow-list and administrator-only policies. Supabase Auth, server-side session verification and authorised administrator setup are still required before live administration can be enabled. Do not expose applicant data through a public dashboard.

## Current limitations
- The repository has not yet been deployed or verified with a production build.
- Admin authentication and live content management are not connected yet.
- Programme dates, fees, entry requirements, leadership names and official contact details have not been invented; add them only after confirmation.
