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
- Admin institution manager preview: `/admin/programmes`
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
Use the existing Supabase project. Run the complete `supabase/schema.sql` file in its SQL Editor. It creates the applications, contact enquiries and administrator allow-list tables, with row-level security policies.

Set these environment variables on the server:
- `NEXT_PUBLIC_SUPABASE_URL` — project URL.
- `SUPABASE_SECRET_KEY` — private project secret key.

For older projects, `SUPABASE_SERVICE_ROLE_KEY` is supported as a fallback. Never put either secret key in client-side code, a `NEXT_PUBLIC_` variable, GitHub, or chat.

The application form writes to `applications`; the contact form writes to `contact_enquiries`. Both use server routes and require the database schema and server environment variables to be configured.

## Admin workspace
The `/admin/login` route authenticates against Supabase Auth. Protected server APIs verify the Supabase user and check the `admin_users` allow-list before returning applicant or contact data. The applications and contact enquiry workspaces support status updates. The dashboard displays live counts. Administrators can create and publish announcements and edit selected public page introductions; published notices and saved text are displayed on the public website. Before use, configure the server-only Supabase secret environment variable, create an Auth user for the administrator, and add that user UUID to `public.admin_users`. Do not expose applicant data through public routes.

## Current limitations
- The repository has not yet been deployed or verified with a production build.
- A successful production build and deployment have not yet been verified.
- Programme dates, fees, entry requirements, leadership names and official contact details have not been invented; add them only after confirmation.
