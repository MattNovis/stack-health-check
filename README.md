# Stack Health Check

A minimal Next.js app that verifies your Supabase + GitHub + Vercel stack is wired up correctly. Every page load writes a timestamped row to Supabase and reads back the last 10 visits, displaying a live status dashboard.

## Stack

- **Next.js 14** (App Router, server components)
- **Supabase** (Postgres via `@supabase/supabase-js`)
- **Tailwind CSS**

---

## 1. Create the Supabase table

Open the **SQL Editor** in your Supabase project dashboard and run:

```sql
CREATE TABLE visits (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  visited_at timestamptz DEFAULT now(),
  user_agent text
);
```

The file is also at `supabase/migrations/20240101000000_create_visits.sql`.

---

## 2. Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your values from the Supabase dashboard (**Project Settings → API**):

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL (e.g. `https://xxxx.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `anon` / `public` key |

---

## 3. Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Each refresh logs a visit and shows the status dashboard.

---

## 4. Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo in [vercel.com/new](https://vercel.com/new).
3. Add the two environment variables in the Vercel project settings before deploying.
4. Vercel auto-detects Next.js — no build config needed.

Once deployed, every visit to your Vercel URL will write to Supabase, confirming the full stack is working end-to-end.
