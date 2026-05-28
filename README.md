# Gender Reveal Website

A joyful, mobile-first Next.js gender reveal site where guests can guess Team Boy or Team Girl, optionally add their name, and see the big reveal with live Supabase vote totals.

## What is included

- Next.js App Router with TypeScript
- Tailwind CSS styling and lightweight CSS animations
- Supabase-backed vote storage
- Server action for validated vote submission
- Browser duplicate-vote prevention with a cookie and optional `localStorage` marker
- Results page driven by the server-only `ACTUAL_GENDER` environment variable
- Supabase SQL migration with public read and insert policies
- Vercel-ready project structure

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file:

   ```bash
   cp .env.example .env.local
   ```

3. Fill in `.env.local`:

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ACTUAL_GENDER=girl
   ```

   `ACTUAL_GENDER` must be exactly `boy` or `girl`. Do not prefix it with `NEXT_PUBLIC_`; the homepage never receives this value.

4. Run the app:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`.

## Supabase setup

1. Create a Supabase project.
2. Open the SQL editor in Supabase.
3. Run the contents of:

   ```text
   supabase/migrations/001_create_gender_votes.sql
   ```

4. Copy your project URL and anon key from Supabase Project Settings > API into `.env.local`.

The migration creates `public.gender_votes` with:

- `id` UUID primary key
- `name` nullable text
- `guess` text constrained to `boy` or `girl`
- `created_at` timestamp with time zone
- `user_agent` nullable text
- `ip_hash` nullable text

Row Level Security is enabled with simple public `select` and `insert` policies. This is intentional for a low-risk family event voting app where guests do not need accounts.

## Setting the actual gender

Set this only on the server:

```bash
ACTUAL_GENDER=boy
```

or:

```bash
ACTUAL_GENDER=girl
```

If it is missing or invalid, the `/results` page shows a friendly setup message instead of revealing anything incorrect.

## Resetting votes

To clear all guesses, run this in the Supabase SQL editor:

```sql
truncate table public.gender_votes restart identity;
```

Guests who already voted in the same browser may still have the local duplicate-vote marker. They can clear site data, use another browser, or you can change the localStorage/cookie key in the code for a fresh event.

For launch day, reset votes after all test submissions are complete and before sharing the public link.

## Duplicate vote prevention

After a vote is submitted successfully, the app stores:

- a `gender_reveal_voted=true` cookie

The form also honors `localStorage["gender-reveal-voted"] = "true"` if that marker exists from an older visit or duplicate-vote response. This prevents casual duplicate votes from the same browser. It is not intended to stop a determined person from voting from another browser or device.

## Deploying to Vercel

Use Vercel for the public launch.

1. Confirm Supabase is ready:

   - The migration in `supabase/migrations/001_create_gender_votes.sql` has been run.
   - The `public.gender_votes` table exists.
   - Votes have been reset for launch.

2. Push this project to a Git repository.

3. Import the repository in Vercel.

4. Add these environment variables in Vercel Project Settings:

   ```text
   NEXT_PUBLIC_SUPABASE_URL
   NEXT_PUBLIC_SUPABASE_ANON_KEY
   ACTUAL_GENDER
   ```

   `ACTUAL_GENDER` must be the real reveal value, exactly `boy` or `girl`, before the results page is shared.

5. Deploy.

Vercel will run `npm install` and `npm run build` automatically.

After deployment, open the production Vercel URL and verify:

- The homepage loads on phone and desktop.
- A new guest can submit a guess.
- `/results` shows the active reveal and live vote totals.
- The Music button plays on both pages.
- The vote count increases after a test guess.

Once the Vercel URL is verified, add a custom domain in Vercel if you want a cleaner event link.

## Public event security notes

This app is designed for a family event, not a locked-down election. Public read and insert access keeps the guest experience frictionless. Server-side validation still ensures only `boy` or `girl` guesses are accepted, and Supabase constraints enforce that at the database level.

For a higher-risk event, add stronger abuse controls such as rate limiting, CAPTCHA, authenticated admin tools, stricter IP tracking, or server-only Supabase service role operations.
