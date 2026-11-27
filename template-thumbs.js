/* Template thumbnails — helpers lifted from Editor.dc.html (tplBlocks / tplTheme / tplHtml), shared with Landing v2. Needs template-catalog.js + template-preview.js. */
(function () {
const TPL_CATS = [['all', 'All'], ['restaurant', 'Restaurant'], ['ecommerce', 'E-commerce'], ['beauty', 'Beauty'], ['tech', 'Tech'], ['health', 'Health'], ['education', 'Education'], ['realestate', 'Real estate'], ['fitness', 'Fitness'], ['creative', 'Creative'], ['business', 'Business'], ['fnb', 'Cafe & bakery'], ['events', 'Events'], ['blog', 'Blog'], ['travel', 'Travel']];
const HERO_STYLE = { 'centered': 'centered', 'split-left': 'split', 'split-right': 'split', 'fullscreen': 'fullscreen-search', 'video': 'video-bg', 'split-video': 'video-bg', 'gradient': 'gradient-mockup', 'parallax': 'geometric', 'magazine': 'diagonal', 'slideshow': 'slider', 'cards-overlay': 'masonry', 'minimal': 'centered' };
const TPL_ICONS = ['⭐', '✨', '💎', '🚀', '🎯', '💡', '🛡️', '❤️'];
/* Prototype stand-in for template-composer.ts (not ported): blocks follow the preset's homepage blueprint, copy comes from content/<category>.ts. */
function tplBlocks(T, C) {
  const b = T.biz || {}, name = b.name || T.name, c = C[T.category] || {}, tags = T.tags || [], pages = T.pages || ['Home'];
  const cap = (x) => String(x || '').charAt(0).toUpperCase() + String(x || '').slice(1), n = (sp, d) => Math.max(1, sp.count || d);
  const sentences = String(b.description || T.description || '').split(/(?<=\.)\s+/).filter(Boolean);
  const label = (bt) => bt.split('-').map(cap).join(' ');
  return (T.home || []).map(sp => {
    const bt = sp.blockType, v = sp.variant;
    if (bt === 'navigation') return { blockType: bt, style: 'fixed', logoText: name, links: pages.map(p => ({ label: p, url: '#' })), ctaButton: { show: true, label: 'Get in Touch', url: '#' } };
    if (bt === 'hero') return { blockType: bt, variant: v || 'centered', headline: b.heroHeadline || T.name, subheadline: b.heroSubheadline || T.description, badge: { show: true, text: b.tagline || T.name }, ctaButtons: [{ label: 'Get Started', url: '#', style: 'primary' }, { label: 'Learn More', url: '#', style: 'outline' }] };
    if (bt === 'features') return { blockType: bt, variant: v, sectionLabel: 'Why choose us', headline: 'Why choose ' + name, subheadline: b.tagline || '', features: Array.from({ length: n(sp, 3) }, (_, i) => ({ icon: TPL_ICONS[i % TPL_ICONS.length], title: cap(tags[i % (tags.length || 1)] || 'Quality'), description: sentences[i % (sentences.length || 1)] || T.description })) };
    if (bt === 'about') return { blockType: bt, sectionLabel: 'About us', headline: 'About ' + name, body: b.description || T.description };
    if (bt === 'testimonials') return { blockType: bt, variant: v, headline: 'What our customers say', testimonials: (c.testimonials || []).slice(0, n(sp, 3)) };
    if (bt === 'faq') return { blockType: bt, variant: v, headline: 'Frequently asked questions', faqs: (c.faq || []).slice(0, n(sp, 4)) };
    if (bt === 'stats') return { blockType: bt, headline: name + ' in numbers', stats: [['10+', 'Years of experience'], ['5,000+', 'Happy customers'], ['4.9', 'Average rating'], ['24/7', 'Support']].slice(0, n(sp, 4)).map(([value, l]) => ({ value, label: l })) };
    if (bt === 'gallery') return { blockType: bt, variant: v, headline: 'Gallery' };
    if (bt === 'team') return { blockType: bt, variant: v, headline: 'Meet the team', members: [['Aisyah Rahman', 'Founder'], ['Daniel Lim', 'Manager'], ['Priya Nair', 'Lead']].slice(0, n(sp, 3)).map(([nm, role]) => ({ name: nm, role })) };
    if (bt === 'pricing') return { blockType: bt, variant: v, headline: 'Packages', subheadline: b.tagline || '', plans: [['Basic', 'RM 99'], ['Standard', 'RM 199'], ['Premium', 'RM 399']].slice(0, n(sp, 3)).map(([nm, price], i) => ({ name: nm, price, description: '', features: ['Consultation', 'Priority support', 'Exclusive perks'].slice(0, i + 1) })) };
    if (bt === 'cta') return { blockType: bt, variant: v, headline: 'Ready to get started with ' + name + '?', subheadline: b.tagline || '', ctaLabel: 'Get in Touch', ctaUrl: '#' };
    if (bt === 'contact' || bt === 'contact-form') return { blockType: 'contact', headline: 'Get in touch', subtext: 'Get in touch today for a consultation', email: b.email, phone: b.phone, address: b.address, formFields: [{ label: 'Full Name', fieldType: 'text', placeholder: 'Enter your name' }, { label: 'Email', fieldType: 'email', placeholder: 'email@example.com' }, { label: 'Message', fieldType: 'textarea', placeholder: 'How can we help?' }] };
    if (bt === 'footer') return { blockType: bt, variant: v, logoText: name, tagline: b.tagline || '', columns: [{ title: 'Pages', links: pages.map(p => ({ label: p, url: '#' })) }, { title: 'Contact', links: [b.email ? { label: b.email, url: 'mailto:' + b.email } : null, b.phone ? { label: b.phone, url: '#' } : null].filter(Boolean) }], copyrightText: '\u00a9 2026 ' + name + '. All rights reserved.' };
    if (bt === 'logo-cloud') return { blockType: bt, variant: v, headline: 'Trusted by', logos: (c.logos || []).map(nm => ({ name: nm })) };
    return { blockType: bt, variant: v, headline: label(bt), subheadline: b.tagline || '' };
  });
}
function tplTheme(T) {
  const P = window.PWTemplatePreview, base = P.THEMES[T.category] || P.THEMES.business, dt = T.theme || {};
  const th = { ...base, ...(dt.primaryColor ? { primary: dt.primaryColor } : {}), ...(dt.secondaryColor ? { secondary: dt.secondaryColor } : {}), ...(dt.fontHeading ? { fontHeading: dt.fontHeading } : {}), ...(dt.fontBody ? { fontBody: dt.fontBody } : {}),
    ...(dt.colorMode === 'dark' ? { bg: '#0f172a', text: '#f8fafc', muted: '#94a3b8' } : dt.colorMode === 'light' ? { bg: '#ffffff', text: '#111827', muted: '#6b7280' } : {}) };
  const hv = ((T.home || []).find(b => b.blockType === 'hero') || {}).variant || '';
  return { ...th, heroStyle: HERO_STYLE[hv] || th.heroStyle };
}
const tplHtmlCache = {};
function tplHtml(t) {
  if (tplHtmlCache[t.id] != null) return tplHtmlCache[t.id];
  const P = window.PWTemplatePreview, C = window.PWTemplateCatalog; if (!P || !C) return '';
  try { tplHtmlCache[t.id] = P.buildFullHTML(tplBlocks(t.src, C.content || {}), tplTheme(t.src), t.src.category, undefined, (Number(t.id) || 0) % 5); } catch (e) { tplHtmlCache[t.id] = ''; }
  return tplHtmlCache[t.id];
}

  window.PWTemplateThumbs = { cats: TPL_CATS, html: (T) => tplHtml({ id: T.id, src: T }) };
})();
