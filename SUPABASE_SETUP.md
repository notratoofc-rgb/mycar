# Supabase setup (MyCar)

## 1. Create / open the project

Open [Supabase Dashboard](https://supabase.com/dashboard) and select your project (or create one).

## 2. Run the SQL (tables + RLS + trigger)

1. In the left sidebar, open **SQL Editor**.
2. Click **New query**.
3. Paste the **entire** contents of `supabase/schema.sql` from this repo.
4. Click **Run** (or **Ctrl+Enter**).

You should see **Success**. This script is meant to run on a **fresh** project (empty `public` tables with these names). If you already ran it once, you will get “already exists” errors—ignore or drop objects manually in a dev database only.

**Note:** The script adds `follow_up_date` on `customers` so the “Hoje” screen can show manual follow-ups. Core columns match the app spec (`profiles`, `customers`, `vehicles`).

## 3. Environment variables (Next.js)

In the project root, create `.env.local` (copy from `.env.example`) and set:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

Where to find them:

1. **Project Settings** → **API**
2. **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
3. **Project API keys** → **anon** `public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Use the **anon** key in the browser/Next.js app. Never commit the **service_role** key to the repo or expose it in client code. Do not commit `.env.local` (it is ignored by `.gitignore` when named `.env*` with exceptions only for `.env.example`).

## 4. Authentication settings

1. Go to **Authentication** → **Providers** → **Email**.
2. Enable **Email** if it is not already.
3. For local development, you may want to turn off email confirmation:
   - **Authentication** → **Providers** → **Email** → disable **Confirm email** (optional; if left on, users must click the link before signing in).

## 5. Site URL / redirects (production)

When you deploy (e.g. Vercel):

1. **Authentication** → **URL Configuration**
2. Set **Site URL** to your production URL (e.g. `https://your-app.vercel.app`).
3. Add the same URL under **Redirect URLs** if you use email links or OAuth later.

For local dev, defaults usually work with `http://localhost:3000`.

## 6. Run the app

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, sign up, then use **Hoje / Clientes / Veículos**. Each account only sees its own rows (enforced by RLS).

## 7. Optional: Row Level Security check

In **Table Editor**, open `customers` as a logged-in user in the app: you should only see your rows. The **service role** key bypasses RLS (server-only); the app uses the **anon** key + user JWT, so RLS applies.
