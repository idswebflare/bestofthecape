import { defineMiddleware } from 'astro:middleware';
import { supabaseFor } from './lib/supabase';

const open = ['/login', '/auth/'];

export const onRequest = defineMiddleware(async (ctx, next) => {
  const supabase = supabaseFor(ctx.request, ctx.cookies);
  ctx.locals.supabase = supabase;
  const { data: { user } } = await supabase.auth.getUser();
  ctx.locals.user = user;
  const path = ctx.url.pathname;

  if (!user) return open.some((p) => path.startsWith(p)) ? next() : ctx.redirect('/login');

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
  ctx.locals.profile = profile;
  if (path.startsWith('/admin') && !profile?.is_admin) return new Response('Not found', { status: 404 });
  return next();
});
