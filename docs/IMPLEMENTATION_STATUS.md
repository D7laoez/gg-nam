# PROMPTVERSE implementation status

## Added in the MVP branch
- Next.js / React / TypeScript application foundation
- Three.js hero scene using React Three Fiber
- Arabic-first responsive design system
- Homepage, categories, prompt cards and detail route
- Search and filters by type and target model
- Publishing form with server-side validation scaffolding
- Supabase prompt table, public read policy and secure copy counter RPC
- Existing Nabd Market tables and seed data are preserved
- Demo read-only prompts when Supabase is not configured

## Supabase environment
- Reuses the existing Supabase project previously named `nabd-market`.
- PROMPTVERSE schema migration has been applied to project ref `uputdfyzutumyxgjgkfb`.
- The project display name still needs to be changed manually in Supabase Dashboard → Project Settings → General → Project name.
- Public reads are enabled for published prompts.
- Direct anonymous INSERT/UPDATE/DELETE are intentionally denied.

## Required before public launch
- Add Turnstile/CAPTCHA verification and durable server-side rate limiting, then implement a protected publishing endpoint using a server-only secret.
- Implement anonymous post claim/edit/delete flow (claim token hash is stored; management endpoints remain to be built)
- Add user auth, profiles, favorites, ratings and comments
- Add moderation dashboard and report workflow
- Add secure storage upload flow
- Complete English UI locale
- Add automated tests and run a production build
- Configure deployment and domain

The publishing API currently returns HTTP 503 intentionally. Do not enable public inserts until anti-abuse protections are implemented and tested. Never expose a Supabase service-role key in the browser.
