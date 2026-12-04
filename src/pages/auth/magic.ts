import type { APIRoute } from 'astro';
export const POST: APIRoute = async ({ request, locals, redirect, url }) => {
  const email = String((await request.formData()).get('email') ?? '').trim().toLowerCase();
  if (!email) return redirect('/login?error=email');
  const { error } = await locals.supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${url.origin}/auth/callback`, shouldCreateUser: true },
  });
  return redirect(error ? '/login?error=send' : '/login?sent=1');
};
