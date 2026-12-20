# PROMPTVERSE

A public prompt library for discovering, publishing, copying and sharing prompts for AI models and creative tools.

## Stack
- Next.js App Router, React and TypeScript
- Three.js with React Three Fiber
- Supabase PostgreSQL
- Responsive Arabic-first interface

## Setup
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Use the existing Supabase project configured in `.env.example`; do not create a second project.
5. Set `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the project's publishable API key. The legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` is also supported.
6. Run `npm run dev`.

The PROMPTVERSE migration is already applied to the reused Supabase project. It adds the `public.prompts` table and public read access while preserving all existing Nabd Market tables and data. Public publishing is intentionally disabled until CAPTCHA and durable server-side rate limiting are implemented.

Without Supabase credentials, the app runs in read-only demo mode. Never expose a Supabase secret/service-role key in browser code or commit one to the repository.
