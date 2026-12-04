import type { APIRoute } from 'astro';
export const POST: APIRoute = async ({ request, locals, redirect }) => {
  const f = await request.formData();
  const email = String(f.get('email') ?? '').trim().toLowerCase();
  const token = String(f.get('code') ?? '').replace(/\s/g, '');
  const { error } = await locals.supabase.auth.verifyOtp({ email, token, type: 'email' });
  return redirect(error ? `/login?step=code&email=${encodeURIComponent(email)}&error=code` : '/');
};
