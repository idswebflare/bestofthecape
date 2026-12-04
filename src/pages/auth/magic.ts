import type { APIRoute } from 'astro';
export const POST: APIRoute = async ({ request, locals, redirect }) => {
  const email = String((await request.formData()).get('email') ?? '').trim().toLowerCase();
  if (!email) return redirect('/login?error=email');
  const { error } = await locals.supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
  if (error) return redirect(error.status === 429 ? '/login?error=limit' : '/login?error=send');
  return redirect(`/login?step=code&email=${encodeURIComponent(email)}`);
};
