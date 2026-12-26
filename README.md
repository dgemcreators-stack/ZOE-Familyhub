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
- Protected admin workspace with live statistics: `/admin`
- Admin applications workspace: `/admin/applications`
- Admin contact enquiries: `/admin/enquiries`
- Admin institution overview: `/admin/programmes`
- Admin announcements manager: `/admin/announcements`
- Admin website content editor: `/admin/content`
- Admin sign-in: `/admin/login`

## Run locally
1. Install Node.js LTS.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add the Supabase project URL and server secret key to `.env.local`.
5. Run `npm run dev` and open http://localhost:3000.

## Supabase setup
Use the existing Supabase project. Run `supabase/schema.sql` in its SQL Editor. It creates the applications, contact enquiries, administrator allow-list, announcements and editable website-content tables, with row-level security policies.

Set these environment variables on the server:
- `NEXT_PUBLIC_SUPABASE_URL` — project URL.
- `SUPABASE_SECRET_KEY` — private project secret key.

For older projects, `SUPABASE_SERVICE_ROLE_KEY` is supported as a fallback. Never put either secret key in client-side code, a `NEXT_PUBLIC_` variable, GitHub, or chat.

The application form writes to `applications`; the contact form writes to `contact_enquiries`. Both use server routes and require the schema and server environment variables to be configured.

## Admin workspace
The `/admin/login` route authenticates against Supabase Auth. Protected server APIs verify the Supabase user and check the `admin_users` allow-list before returning applicant or contact data. The applications and contact enquiry workspaces support status updates. The dashboard displays live counts. Administrators can create and publish announcements and edit selected public page introductions; published notices and saved text are displayed on the public website.

To authorise the first administrator, create an Auth user in Supabase Dashboard → Authentication → Users, then follow `supabase/ADMIN_SETUP.md` to add that user's UUID to `public.admin_users`. Configure the server-only Supabase secret in the local environment or hosting provider. Never share the private key in chat or commit it to GitHub.

## Build and deployment status
- GitHub Actions **Next.js build passed** for commit `72e7de087670e47d728c2c6295db53a8bc4e366e` on 26 December 2026.
- The website has **not been deployed**.
- Admin sign-in and live database workflows still require the server secret and an authorised Supabase Auth user before end-to-end testing.

## Content integrity
Programme dates, fees, entry requirements, leadership names and official contact details have not been invented; add them only after confirmation.
