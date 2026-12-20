# PROMPTVERSE implementation status

## Implemented
- Next.js App Router, React and TypeScript foundation
- Three.js hero scene using React Three Fiber
- Arabic-first responsive interface
- Homepage, prompt discovery, search and filters by type/model
- Prompt detail pages with copy/share actions
- Supabase integration and published-prompt read policy
- PROMPTVERSE schema applied to the existing Supabase project now named `promptverse`
- Existing Nabd Market tables and seed data preserved
- Read-only demo mode when Supabase is not configured

## Supabase
- Project ref: `uputdfyzutumyxgjgkfb`
- URL: `https://uputdfyzutumyxgjgkfb.supabase.co`
- Database status verified as ACTIVE_HEALTHY after the project rename.
- `public.prompts` exists and is empty, ready for content.
- RLS is enabled; published rows can be read.
- No public INSERT/UPDATE/DELETE policies exist.
- Copy-counter RPC is not executable by anon/authenticated clients.

## Intentionally disabled
- Public prompt publishing: API returns HTTP 503 until CAPTCHA/Turnstile and durable server-side rate limiting are implemented.
- Copy-count recording: API returns HTTP 503 until a trusted server-side counter is configured.
- Do not add public write policies or expose a service-role/secret key in browser code.

## Remaining before public launch
- Implement Turnstile/CAPTCHA verification and durable server-side rate limiting.
- Implement protected publishing and anonymous post claim/edit/delete flow.
- Add authentication and profiles.
- Add moderation dashboard and reports.
- Add favorites, ratings and comments.
- Add secure media uploads.
- Complete English localization.
- Add automated tests, verify production build, and configure deployment/domain.
- Review inherited Supabase security warnings from the preserved Nabd Market functions separately; do not modify those functions without assessing their existing application dependencies.
