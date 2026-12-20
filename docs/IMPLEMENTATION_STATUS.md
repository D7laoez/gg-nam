# PROMPTVERSE implementation status

## Added in the initial MVP branch
- Next.js / React / TypeScript application foundation
- Three.js hero scene using React Three Fiber
- Arabic-first responsive design system
- Homepage, categories, prompt cards and detail route
- Search and filters by type and target model
- Public publishing form and server-side Zod validation
- Supabase schema with public read/anonymous insert policies
- Demo read-only prompts when Supabase is not configured

## Required before public launch
- Configure Supabase and apply the migration
- Add Turnstile/CAPTCHA and server-side rate limiting
- Implement anonymous post claim/edit/delete flow (claim token hash is stored; management endpoints remain to be built)
- Add user auth, profiles, favorites, ratings and comments
- Add moderation dashboard and report workflow
- Add secure storage upload flow
- Complete English UI locale
- Add automated tests and run a production build
- Configure deployment and domain

Without Supabase environment variables, the app displays demo prompts and public publishing returns a clear setup error. With Supabase configured and the migration applied, prompt reads and anonymous publishing are persisted.
