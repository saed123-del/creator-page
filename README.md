# Creator Page

Create a beautiful product sales page in under a minute and share one link.

Built with **Next.js 16** (website), **Tailwind CSS 4** (styling) and **Supabase** (logins, database, image storage).

## What's where

| Folder | What it contains |
|---|---|
| `src/app/` | Pages. Each folder is a web address (`dashboard/new` → `/dashboard/new`). |
| `src/app/p/[slug]/` | The public sales page, e.g. `/p/amber-candle-k3x9`. |
| `src/app/dashboard/actions.ts` | Server code that creates, edits and deletes products. |
| `src/app/auth/` | Sign up, log in, log out and the email-confirmation link. |
| `src/components/` | Reusable building blocks (buttons, form, landing sections, sales page). |
| `src/lib/` | Helpers: Supabase connection, validation rules, currencies, formatting. |
| `src/proxy.ts` | Runs before each request: keeps people logged in and protects the dashboard. |
| `supabase/schema.sql` | Database setup. Paste into Supabase → SQL Editor and run once. |
| `src/app/globals.css` | Design system: colors, fonts, radii. Change `--color-accent` to re-color the app. |

## Security in one paragraph

The app only uses Supabase's **publishable** key, which is designed to be public. What protects your data are the
Row Level Security rules in `supabase/schema.sql`: anyone can *view* product pages, but only the owner can create,
edit or delete their own products and photos. The secret (service_role) key is never used and must never be added.

## Run it on your computer (optional)

1. Install Node.js 20 or newer from https://nodejs.org.
2. In this folder, copy `.env.example` to `.env.local` and fill in your two Supabase values.
3. Run `npm install`, then `npm run dev`, and open http://localhost:3000.

## Settings needed

| Name | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → Data API → Project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase → Project Settings → API Keys → Publishable key |

## Supabase sign-in settings

In Supabase → Authentication → URL Configuration, set **Site URL** to your live address (e.g. `https://creator-page.vercel.app`)
and add `https://creator-page.vercel.app/**` (and `http://localhost:3000/**` for local testing) under **Redirect URLs**.
This makes the confirmation email link come back to your site.
