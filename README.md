# PROMPTVERSE

A public prompt library for discovering, publishing, copying and sharing prompts for AI models and creative tools.

## Stack
- Next.js App Router, React and TypeScript
- Three.js with React Three Fiber
- Supabase PostgreSQL
- Cloudflare Turnstile for anonymous publishing protection
- Responsive Arabic-first interface

## Setup
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Configure the existing Supabase project; do not create another project.
5. Set the Supabase URL and publishable key.
6. Set `SUPABASE_SERVICE_ROLE_KEY` and `TURNSTILE_SECRET_KEY` on the server only.
7. Create a Cloudflare Turnstile widget and set `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
8. Generate a high-entropy `PROMPTVERSE_MODERATION_TOKEN` and keep it server-only.
9. Run `npm run dev`.

The PROMPTVERSE schema and publishing rate-limit migration are already applied to the Supabase project named `promptverse`. Existing Nabd Market tables and seed data are preserved.

Anonymous submissions are checked by Turnstile and limited to five accepted submissions per IP-derived HMAC hash per 24 hours. New submissions enter `pending` moderation and do not appear publicly until approved. If the required server environment variables are missing, publishing returns HTTP 503 by design. Review pending submissions at `/moderation` using the moderation token.

Without the public Supabase URL/key, the app runs with read-only demo data. Never expose `SUPABASE_SERVICE_ROLE_KEY` or `TURNSTILE_SECRET_KEY` to browser code or commit their values.
