# Bhumipath

Use Node 24 and npm ci, then npm run dev. Build with npm run build. Serve dist with a fallback to index.html for /contact and /estate.

## Enable enquiries

In a new Supabase project, run the following SQL. This allows anonymous inserts only. Review submissions through the authenticated project dashboard.

```sql
create table public.enquiries (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz default now(),
 name text not null check(length(trim(name)) between 1 and 100),
 email text not null check(position('@' in email)>1),
 phone text check(length(phone)<=25),
 message text not null check(length(trim(message)) between 1 and 2000)
);
alter table public.enquiries enable row level security;
revoke all on public.enquiries from public, anon, authenticated;
grant insert (name,email,phone,message) on public.enquiries to anon;
create policy "Submit enquiry" on public.enquiries for insert to anon with check (true);
```

Set VITE_SUPABASE_URL (project URL without a trailing slash) and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local or the build environment. Never use a service role key. Restart Vite or rebuild, send a test enquiry and verify the row. Consider rate limiting via an Edge Function before public launch.
