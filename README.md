# bestofthecape.

Astro on Cloudflare Workers. Supabase provides the database, login (magic link and Google) and image storage.

- The database is already set up in Supabase (applied as migrations). Do not re-run any schema.
- `.env.production` holds the public Supabase URL and anon key. They are public by design; row level security protects the data. Never commit the service role key.
- Cloudflare build command: `npx astro build`. Deploy command: `npx wrangler deploy`.
- The email idris@webflare.co.za becomes admin automatically on first sign-in.

Roadmap: 1 foundation, auth, admin (done) / 2 voting and dossier / 3 feed / 4 takes and docket / 5 profile / 6 admin extras / 7 launch hardening.
