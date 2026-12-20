# PROMPTVERSE

A public prompt library for discovering, publishing, copying and sharing prompts for AI models and creative tools.

## Stack
- Next.js App Router, React and TypeScript
- Three.js with React Three Fiber
- Supabase PostgreSQL for persistent public publishing
- Responsive Arabic-first interface

## Setup
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Create a Supabase project and run `supabase/migrations/0001_initial_schema.sql` in its SQL editor.
5. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
6. Run `npm run dev`.

Without Supabase credentials, the app runs in read-only demo mode. Publishing requires Supabase.

## Public launch requirements
The initial anonymous publishing policy matches the product decision that anyone can publish without an account. Before public launch, add CAPTCHA/Turnstile, server-side rate limiting, moderation queues and upload validation. Never expose a Supabase service-role key in the browser.
