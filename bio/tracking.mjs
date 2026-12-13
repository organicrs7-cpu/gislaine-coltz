const CONTENT = {
  '/': 'drenagem',
  '/clinica': 'piriforme',
  '/testes': 'tabela_testes',
  '/relaxante': 'relaxante',
  '/detox': 'detox',
};

export function trackBioLink(url, search = '') {
  const target = new URL(url);
  const isSite = target.hostname === 'gislaine-coltz.vercel.app';
  const isCheckout = /(^|\.)cakto\.com\.br$/.test(target.hostname);
  if (!isSite && !isCheckout) return url;

  const incoming = new URLSearchParams(search);
  const path = target.pathname.replace(/\/$/, '') || '/';
  const content = isCheckout ? 'anatomia' : CONTENT[path] || 'curso';
  const defaults = {
    utm_source: incoming.get('utm_source') || 'instagram',
    utm_medium: incoming.get('utm_medium') || 'bio',
    utm_campaign: incoming.get('utm_campaign') || 'link_bio',
    utm_content: incoming.get('utm_content') || `bio_${content}`,
    src: `bio_${content}`,
  };
  for (const key of ['utm_term', 'fbclid', 'sck']) {
    if (incoming.get(key)) defaults[key] = incoming.get(key);
  }
  for (const [key, value] of Object.entries(defaults)) {
    if (!target.searchParams.has(key)) target.searchParams.set(key, value);
  }
  return target.toString();
}
