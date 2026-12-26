# First administrator setup

The website uses Supabase Auth for sign-in and a separate `public.admin_users` allow-list to decide who can access the administration workspace.

## 1. Create the administrator account
1. Open the Supabase project dashboard.
2. Go to **Authentication → Users**.
3. Choose **Add user** and create an account using the administrator's own email address and a strong, unique password.
4. Confirm the user is created. Copy the user's **UUID** from the user details.

Do not create an admin account using a shared public email. Do not send the password or any private API key in chat.

## 2. Authorise that user
Open **SQL Editor** in the same Supabase project and run this statement, replacing the placeholder with the UUID copied in step 1:

```sql
insert into public.admin_users (user_id, role)
values ('PASTE-AUTH-USER-UUID-HERE'::uuid, 'super_admin')
on conflict (user_id)
do update set role = excluded.role;
```

The UUID must belong to the Auth user created in step 1. Keep the quotes around it.

## 3. Configure the server environment
For local development, copy `.env.example` to `.env.local` and set:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
SUPABASE_SECRET_KEY=YOUR_PRIVATE_SERVER_SECRET
```

Use the private secret key only in the server environment. Never use a `NEXT_PUBLIC_` prefix for it, paste it into chat, or commit it to GitHub. For deployment, add the same variables in the hosting provider's server-side environment settings.

## 4. Sign in and verify
1. Start the app with `npm run dev` locally, or open the deployed site after its server environment is configured.
2. Visit `/admin/login`.
3. Sign in with the Supabase Auth administrator account.
4. Confirm the dashboard loads, then check Applications, Contact Enquiries, Announcements and Website Content.

If sign-in returns an unauthorised-account message, confirm the exact Auth user UUID is present in `public.admin_users`. If the site says Supabase is not configured, check the server environment variable names and restart the local development server after editing `.env.local`.
