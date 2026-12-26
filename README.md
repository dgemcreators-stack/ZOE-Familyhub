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
- Admin workspace design preview: `/admin`

## Run locally
1. Install Node.js LTS.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add the Supabase project URL and service-role key to `.env.local`.
5. Run `npm run dev` and open http://localhost:3000.

## Supabase admissions setup
1. Create a Supabase project.
2. Open its SQL Editor.
3. Run the contents of `supabase/schema.sql`.
4. Copy the project URL and service-role key into the server environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Keep the service-role key secret. Never use a `NEXT_PUBLIC_` prefix for it.

The application endpoint validates submitted fields server-side and stores applications in the `applications` table. The form returns a setup message until Supabase credentials and the SQL schema are configured.

## Admin workspace
The `/admin` route is currently a visual preview only. It contains no applicant records and does not provide live management actions. Secure Supabase Auth, an authorised admin role, and row-level security policies must be implemented before enabling live administration. Do not expose applicant data through a public dashboard.

## Current limitations
- This repository has not yet been deployed or run through a production build.
- The contact form is still a front-end demonstration and does not send messages.
- Admin authentication and live content management are not connected yet.
- Programme dates, fees, entry requirements, leadership names and official contact details have not been invented; add them only after confirmation.
