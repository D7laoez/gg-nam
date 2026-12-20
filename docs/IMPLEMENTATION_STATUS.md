# PROMPTVERSE implementation status

## Implemented
- Next.js App Router, React and TypeScript foundation
- Three.js hero scene using React Three Fiber
- Arabic-first responsive interface
- Homepage, prompt discovery, search and filters by type/model
- Prompt detail pages with copy/share actions
- Supabase integration and published-prompt read policy
- PROMPTVERSE schema and durable publishing-rate-limit migration applied to the existing Supabase project named `promptverse`
- Existing Nabd Market tables and seed data preserved
- Demo read-only mode only when Supabase is not configured
- Anonymous publishing endpoint with Zod validation, Cloudflare Turnstile verification, HMAC-hashed IP rate limiting (5 accepted submissions per 24 hours), and pending moderation status
- Anonymous claim token generated once; only its SHA-256 hash is stored
- Private moderation dashboard at `/moderation`, protected by a server-side bearer token; supports approving or rejecting pending prompts
- Public publishing and copy-counter browser RPC access are not exposed
- Copy counts are recorded server-side at most once per IP-derived HMAC hash, per prompt, per UTC day

## Supabase
- Project ref: `uputdfyzutumyxgjgkfb`
- URL: `https://uputdfyzutumyxgjgkfb.supabase.co`
- Database status: ACTIVE_HEALTHY
- `public.prompts` exists; published rows are publicly readable under RLS.
- Anonymous/authenticated INSERT/UPDATE/DELETE remain denied.
- `public.prompt_publish_limits` has RLS enabled and no client grants.
- `consume_prompt_publish_limit(text)` and `record_prompt_copy(text, text)` are executable only by service_role.
- `public.prompt_copy_events` has RLS enabled and no client grants.
- Existing Nabd Market tables and seed data were not altered.

## Required environment configuration
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or legacy anon key)
- `SUPABASE_SERVICE_ROLE_KEY` (server-only; never expose or commit)
- `TURNSTILE_SECRET_KEY` (server-only)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `PROMPTVERSE_MODERATION_TOKEN` (server-only, high-entropy secret)

Until these values are configured in the runtime, publishing returns HTTP 503 by design. The public prompt browser remains read-only.

## Remaining before public launch
- Add administrator identity management and audit logs for moderation decisions; current moderation is protected by a shared server-side token.
- Implement anonymous claim-token verification and edit/delete endpoints.
- Add authentication and profiles.
- Add favorites, ratings and comments.
- Add secure media uploads.
- Complete English localization.
- Add automated tests, verify production build, and configure deployment/domain.
- Review inherited Supabase security warnings from preserved Nabd Market functions separately; do not modify them without assessing their existing dependencies.
