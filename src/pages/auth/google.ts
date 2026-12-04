import type { APIRoute } from 'astro';
export const POST: APIRoute = async ({ locals, redirect, url }) => {
  const { data, error } = await locals.supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${url.origin}/auth/callback` },
  });
  return error || !data.url ? redirect('/login?error=google') : redirect(data.url);
};
