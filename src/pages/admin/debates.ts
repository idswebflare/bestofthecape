import type { APIRoute } from 'astro';

const DEFAULT: Record<string, string[]> = {
  rivalry: ['Contender A', 'Contender B'],
  benchmark: ['Worth it', 'Overrated'],
  route: ['The classic route', 'The insider play'],
  price: ['Justified craft', 'Pricey but fair', 'Unjustified'],
  mandate: ['Item A', 'Item B', 'Item C'],
};

export const POST: APIRoute = async ({ request, locals, redirect }) => {
  const f = await request.formData();
  const { supabase } = locals; // RLS only lets admins write; the middleware also blocks non-admins
  const s = (k: string) => String(f.get(k) ?? '').trim();

  if (s('_delete')) {
    await supabase.from('debates').delete().eq('id', s('_delete'));
    return redirect('/admin');
  }

  const template = s('template') in DEFAULT ? s('template') : 'benchmark';
  const opts = s('options').split('\n').map((x) => x.trim()).filter(Boolean);
  const id = s('title').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) + '-' + crypto.randomUUID().slice(0, 6);

  const upload = async (key: string) => {
    const file = f.get(key);
    if (!(file instanceof File) || !file.size || file.size > 5_000_000) return null;
    const path = `${id}/${key}-${file.name.replace(/[^\w.-]/g, '_')}`;
    const { error } = await supabase.storage.from('debate-images').upload(path, file, { contentType: file.type });
    return error ? null : supabase.storage.from('debate-images').getPublicUrl(path).data.publicUrl;
  };

  const publish = f.get('publish') === 'on';
  const at = s('publish_at');
  const { error } = await supabase.from('debates').insert({
    id, template, title: s('title'), area: s('area'), category_meta: s('category_meta'),
    stance: s('stance'), benchmark_order: s('benchmark_order'), field_note: s('field_note'), logistics: s('logistics'),
    options: opts.length ? opts : DEFAULT[template],
    is_published: publish,
    published_at: publish ? new Date(at || Date.now()).toISOString() : null,
    image_url: await upload('image'), image_secondary_url: await upload('image2'),
  });
  return redirect(error ? '/admin?error=' + encodeURIComponent(error.message) : '/admin');
};
