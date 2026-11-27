/* Template thumbnails / preview — Build-WebStore- src/lib/htmlBuilder.ts + src/app/api/preview/renderers/{styles,images,nav,hero,sections}.ts
   (the renderer behind /api/templates/preview), transpiled to plain JS. '@/blocks/social-widget/config' and '@/lib/site-settings' are stubbed (templates carry no site data). */
(function () {
  const defs = {}, cache = {};
  const req = (k) => { if (cache[k]) return cache[k].exports; const m = { exports: {} }; cache[k] = m; defs[k](req, m.exports, m); return m.exports; };
  defs['@/blocks/social-widget/config'] = function (require, exports) { exports.normalizeSocialWidgetConfig = (b) => b; };
  defs['@/lib/site-settings'] = function (require, exports) { exports.mergeContactInfoWithSite = (b) => b; exports.mergeFooterSocialsWithSite = (b) => b; exports.mergeSocialWidgetLinksWithSite = (b) => b; };
  defs['./styles'] = function (require, exports, module) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.THEMES = void 0;
exports.baseCSS = baseCSS;
exports.getGoogleFontsLink = getGoogleFontsLink;
const THEMES = exports.THEMES = {
  restaurant: {
    primary: '#D97706',
    secondary: '#92400E',
    bg: '#0C0A09',
    text: '#FAFAF9',
    muted: '#A8A29E',
    accent: '#FDE68A',
    fontHeading: 'Playfair Display',
    fontBody: 'Inter',
    navStyle: 'transparent',
    heroStyle: 'split'
  },
  ecommerce: {
    primary: '#E11D48',
    secondary: '#9F1239',
    bg: '#FFF1F2',
    text: '#1C1917',
    muted: '#78716C',
    accent: '#FE9F4B',
    fontHeading: 'Syne',
    fontBody: 'Inter',
    navStyle: 'sticky-dark',
    heroStyle: 'slider'
  },
  beauty: {
    primary: '#BE185D',
    secondary: '#9D174D',
    bg: '#FDF2F8',
    text: '#1C1917',
    muted: '#9CA3AF',
    accent: '#F9A8D4',
    fontHeading: 'Cormorant Garamond',
    fontBody: 'Nunito Sans',
    navStyle: 'centered-logo',
    heroStyle: 'video-bg'
  },
  tech: {
    primary: '#6366F1',
    secondary: '#4F46E5',
    bg: '#0F172A',
    text: '#F8FAFC',
    muted: '#94A3B8',
    accent: '#38BDF8',
    fontHeading: 'Space Grotesk',
    fontBody: 'Inter',
    navStyle: 'sticky-dark',
    heroStyle: 'gradient-mockup'
  },
  health: {
    primary: '#059669',
    secondary: '#047857',
    bg: '#FFFFFF',
    text: '#111827',
    muted: '#6B7280',
    accent: '#A7F3D0',
    fontHeading: 'DM Sans',
    fontBody: 'Inter',
    navStyle: 'classic',
    heroStyle: 'centered'
  },
  education: {
    primary: '#7C3AED',
    secondary: '#6D28D9',
    bg: '#0F172A',
    text: '#F8FAFC',
    muted: '#94A3B8',
    accent: '#C4B5FD',
    fontHeading: 'Plus Jakarta Sans',
    fontBody: 'Inter',
    navStyle: 'sticky-dark',
    heroStyle: 'centered'
  },
  realestate: {
    primary: '#0891B2',
    secondary: '#0E7490',
    bg: '#111827',
    text: '#F9FAFB',
    muted: '#9CA3AF',
    accent: '#67E8F9',
    fontHeading: 'Outfit',
    fontBody: 'Inter',
    navStyle: 'transparent',
    heroStyle: 'fullscreen-search'
  },
  fitness: {
    primary: '#EF4444',
    secondary: '#DC2626',
    bg: '#0A0A0A',
    text: '#FAFAFA',
    muted: '#A1A1AA',
    accent: '#4ADE80',
    fontHeading: 'Oswald',
    fontBody: 'Inter',
    navStyle: 'minimal',
    heroStyle: 'diagonal'
  },
  creative: {
    primary: '#F59E0B',
    secondary: '#D97706',
    bg: '#FAFAF9',
    text: '#1C1917',
    muted: '#78716C',
    accent: '#FDE68A',
    fontHeading: 'Syne',
    fontBody: 'Inter',
    navStyle: 'minimal',
    heroStyle: 'masonry'
  },
  business: {
    primary: '#2563EB',
    secondary: '#1D4ED8',
    bg: '#FFFFFF',
    text: '#111827',
    muted: '#6B7280',
    accent: '#93C5FD',
    fontHeading: 'DM Sans',
    fontBody: 'Inter',
    navStyle: 'classic',
    heroStyle: 'geometric'
  }
};
function getGoogleFontsLink(theme) {
  const fonts = [theme.fontHeading, theme.fontBody].filter((v, i, a) => a.indexOf(v) === i);
  const params = fonts.map(f => `family=${f.replace(/ /g, '+')}:wght@300;400;500;600;700;800;900`).join('&');
  return `https://fonts.googleapis.com/css2?${params}&subset=latin,vietnamese&display=swap`;
}
function baseCSS(t) {
  return `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { font-family: '${t.fontBody}', sans-serif; background: ${t.bg}; color: ${t.text}; line-height: 1.7; -webkit-font-smoothing: antialiased; }
    h1,h2,h3,h4 { font-family: '${t.fontHeading}', serif; line-height: 1.15; letter-spacing: -0.02em; }
    a { color: inherit; text-decoration: none; }
    img { max-width: 100%; display: block; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
    .section { padding: 100px 0; }
    .section-label { font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; color: ${t.primary}; margin-bottom: 12px; }
    .section-title { font-size: clamp(28px, 4vw, 42px); font-weight: 700; margin-bottom: 16px; }
    .section-subtitle { font-size: 17px; color: ${t.muted}; max-width: 560px; }
    .btn-primary { display: inline-flex; align-items: center; gap: 8px; padding: 14px 32px; background: ${t.primary}; color: #fff; border-radius: 10px; font-weight: 600; font-size: 15px; border: none; cursor: pointer; transition: all .25s; }
    .btn-primary:hover { transform: translateY(-2px); filter: brightness(1.1); box-shadow: 0 8px 24px ${t.primary}40; }
    .btn-outline { display: inline-flex; align-items: center; gap: 8px; padding: 14px 32px; background: transparent; color: ${t.text}; border: 2px solid ${t.muted}40; border-radius: 10px; font-weight: 600; font-size: 15px; cursor: pointer; transition: all .25s; }
    .btn-outline:hover { border-color: ${t.primary}; color: ${t.primary}; }
    @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
    @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-12px); } }
    @keyframes pulse { 0%,100% { opacity:.6; } 50% { opacity:1; } }
    @keyframes slideIn { from { opacity:0; transform:translateX(-20px); } to { opacity:1; transform:translateX(0); } }
    @keyframes countUp { from { opacity:0; transform:scale(.8); } to { opacity:1; transform:scale(1); } }
    .fade-up { animation: fadeUp .7s ease both; }
    .fade-up-d1 { animation-delay: .1s; }
    .fade-up-d2 { animation-delay: .2s; }
    .fade-up-d3 { animation-delay: .3s; }
    .fade-up-d4 { animation-delay: .4s; }
    .card-hover { transition: transform .3s ease, box-shadow .3s ease; }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,.1); }
    .card-hover:hover div[style*="height:3px"] { opacity: 1 !important; }
    img { max-width: 100%; display: block; }
    img[loading="lazy"] { animation: fadeUp .5s ease both; }
    @media (max-width: 768px) {
      .section { padding: 60px 0; }
      .container { padding: 0 16px; }
      .hide-mobile { display: none !important; }
      .section-title { font-size: 28px; }
      h1 { font-size: 32px !important; }
      section[style*="grid-template-columns: 1fr 1fr"],
      section[style*="grid-template-columns:1fr 1fr"] { display: block !important; }
      section[style*="min-height:100vh"] { min-height: auto !important; padding: 80px 0 60px !important; }
      section[style*="min-height:90vh"] { min-height: auto !important; padding: 80px 0 60px !important; }
      section[style*="min-height:85vh"] { min-height: auto !important; padding: 80px 0 60px !important; }
      div[style*="grid-template-columns: 1fr 1fr"],
      div[style*="grid-template-columns:1fr 1fr"],
      div[style*="grid-template-columns:1.1fr"] { grid-template-columns: 1fr !important; }
      div[style*="padding:80px 60px"] { padding: 40px 20px !important; }
      div[style*="padding:80px 60px 80px 80px"] { padding: 40px 20px !important; }
      .btn-primary, .btn-outline { width: 100%; justify-content: center; padding: 16px 24px; min-height: 48px; }
      footer div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; gap: 24px !important; }
      nav .container { flex-wrap: wrap; }
    }
    @media (max-width: 480px) {
      .section { padding: 40px 0; }
      .container { padding: 0 12px; }
      h1 { font-size: 26px !important; }
      .section-title { font-size: 24px; }
      .section-subtitle { font-size: 15px; }
      .btn-primary, .btn-outline { font-size: 14px; padding: 14px 20px; }
    }
  `;
}
  };
  defs['./images'] = function (require, exports, module) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.IMAGE_LIBRARY = void 0;
exports.getAboutImage = getAboutImage;
exports.getGalleryImages = getGalleryImages;
exports.getHeroImage = getHeroImage;
exports.getIndustryImages = getIndustryImages;
exports.getProductImages = getProductImages;
exports.getTeamAvatar = getTeamAvatar;
function u(id, w = 800, h = 600) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
}
const IMAGE_LIBRARY = exports.IMAGE_LIBRARY = {
  restaurant: {
    hero: [u('photo-1517248135467-4c7edcad34c4', 1400, 800), u('photo-1414235077428-338989a2e8c0', 1400, 800), u('photo-1559339352-11d035aa65de', 1400, 800), u('photo-1552566626-52f8b828add9', 1400, 800), u('photo-1565299507177-b0ac66763828', 1400, 800)],
    gallery: [u('photo-1504674900247-0877df9cc836', 600, 600), u('photo-1476224203421-9ac39bcb3327', 600, 600), u('photo-1565299624946-b28f40a0ae38', 600, 600), u('photo-1540189549336-e6e99c3679fe', 600, 600), u('photo-1551218808-94e220e084d2', 600, 600), u('photo-1555396273-367ea4eb4db5', 600, 600)],
    about: u('photo-1466978913421-dad2ebd01d17', 800, 600),
    team: [u('photo-1583394838336-acd977736f90', 200, 200), u('photo-1560250097-0b93528c311a', 200, 200), u('photo-1573497019940-1c28c88b4f3e', 200, 200), u('photo-1607990281513-2c110a25bd8c', 200, 200)],
    features: [u('photo-1555244162-803834f70033', 400, 300), u('photo-1498654896293-37aacf113fd9', 400, 300), u('photo-1414235077428-338989a2e8c0', 400, 300)],
    products: [u('photo-1476224203421-9ac39bcb3327', 800, 800), u('photo-1565299624946-b28f40a0ae38', 800, 800), u('photo-1540189549336-e6e99c3679fe', 800, 800), u('photo-1504674900247-0877df9cc836', 800, 800), u('photo-1551218808-94e220e084d2', 800, 800), u('photo-1555396273-367ea4eb4db5', 800, 800)]
  },
  ecommerce: {
    hero: [u('photo-1441986300917-64674bd600d8', 1400, 800), u('photo-1556742049-0cfed4f6a45d', 1400, 800), u('photo-1483985988355-763728e1935b', 1400, 800), u('photo-1586880244406-556ebe35f282', 1400, 800), u('photo-1472851294608-062f824d29cc', 1400, 800)],
    gallery: [u('photo-1523381210434-271e8be1f52b', 600, 600), u('photo-1445205170230-053b83016050', 600, 600), u('photo-1469334031218-e382a71b716b', 600, 600), u('photo-1491553895911-0055eca6402d', 600, 600), u('photo-1556905055-8f358a7a47b2', 600, 600), u('photo-1490481651871-ab68de25d43d', 600, 600)],
    about: u('photo-1441984904996-e0b6ba687e04', 800, 600),
    team: [u('photo-1573497019940-1c28c88b4f3e', 200, 200), u('photo-1560250097-0b93528c311a', 200, 200), u('photo-1580489944761-15a19d654956', 200, 200), u('photo-1519085360753-af0119f7cbe7', 200, 200)],
    features: [u('photo-1556742049-0cfed4f6a45d', 400, 300), u('photo-1441986300917-64674bd600d8', 400, 300), u('photo-1472851294608-062f824d29cc', 400, 300)],
    products: [u('photo-1491553895911-0055eca6402d', 800, 800), u('photo-1542291026-7eec264c27ff', 800, 800), u('photo-1523381210434-271e8be1f52b', 800, 800), u('photo-1445205170230-053b83016050', 800, 800), u('photo-1556905055-8f358a7a47b2', 800, 800), u('photo-1579586337278-3befd40fd17a', 800, 800)]
  },
  beauty: {
    hero: [u('photo-1560750588-73207b1ef5b8', 1400, 800), u('photo-1522335789203-aabd1fc54bc9', 1400, 800), u('photo-1570172619644-dfd03ed5d881', 1400, 800), u('photo-1487412912498-0447578fcca8', 1400, 800), u('photo-1516975080664-ed2fc6a32937', 1400, 800)],
    gallery: [u('photo-1487412912498-0447578fcca8', 600, 600), u('photo-1596755389378-c31d21fd1273', 600, 600), u('photo-1598440947619-2c35fc9aa908', 600, 600), u('photo-1560750588-73207b1ef5b8', 600, 600), u('photo-1507003211169-0a1dd7228f2d', 600, 600), u('photo-1519823551278-64ac92734fb1', 600, 600)],
    about: u('photo-1600334129128-685c5582fd35', 800, 600),
    team: [u('photo-1580489944761-15a19d654956', 200, 200), u('photo-1573497019940-1c28c88b4f3e', 200, 200), u('photo-1534528741775-53994a69daeb', 200, 200), u('photo-1544005313-94ddf0286df2', 200, 200)],
    features: [u('photo-1522335789203-aabd1fc54bc9', 400, 300), u('photo-1560750588-73207b1ef5b8', 400, 300), u('photo-1570172619644-dfd03ed5d881', 400, 300)],
    products: [u('photo-1596755389378-c31d21fd1273', 800, 800), u('photo-1598440947619-2c35fc9aa908', 800, 800), u('photo-1487412912498-0447578fcca8', 800, 800), u('photo-1512290923902-8a9f81dc236c', 800, 800), u('photo-1522335789203-aabd1fc54bc9', 800, 800), u('photo-1570172619644-dfd03ed5d881', 800, 800)]
  },
  tech: {
    hero: [u('photo-1451187580459-43490279c0fa', 1400, 800), u('photo-1518770660439-4636190af475', 1400, 800), u('photo-1550751827-4bd374c3f58b', 1400, 800), u('photo-1558494949-ef010cbdcc31', 1400, 800), u('photo-1512941937669-90a1b58e7e9c', 1400, 800)],
    gallery: [u('photo-1531297484001-80022131f5a1', 600, 600), u('photo-1519389950473-47ba0277781c', 600, 600), u('photo-1460925895917-afdab827c52f', 600, 600), u('photo-1504868584819-f8e8b4b6d7e3', 600, 600), u('photo-1535223289827-42f1e9919769', 600, 600), u('photo-1555949963-aa79dcee981c', 600, 600)],
    about: u('photo-1497366216548-37526070297c', 800, 600),
    team: [u('photo-1560250097-0b93528c311a', 200, 200), u('photo-1573497019940-1c28c88b4f3e', 200, 200), u('photo-1580489944761-15a19d654956', 200, 200), u('photo-1507003211169-0a1dd7228f2d', 200, 200)],
    features: [u('photo-1451187580459-43490279c0fa', 400, 300), u('photo-1518770660439-4636190af475', 400, 300), u('photo-1550751827-4bd374c3f58b', 400, 300)],
    products: [u('photo-1531297484001-80022131f5a1', 800, 800), u('photo-1555949963-aa79dcee981c', 800, 800), u('photo-1518770660439-4636190af475', 800, 800), u('photo-1519389950473-47ba0277781c', 800, 800), u('photo-1535223289827-42f1e9919769', 800, 800), u('photo-1550751827-4bd374c3f58b', 800, 800)]
  },
  health: {
    hero: [u('photo-1519494026892-80bbd2d6fd0d', 1400, 800), u('photo-1576091160399-112ba8d25d1d', 1400, 800), u('photo-1538108149393-fbbd81895907', 1400, 800), u('photo-1587854692152-cbe660dbde88', 1400, 800), u('photo-1519494080410-f9aa76cb4283', 1400, 800)],
    gallery: [u('photo-1631217868264-e5b90bb7e133', 600, 600), u('photo-1579684385127-1ef15d508118', 600, 600), u('photo-1576765608535-5f04d1e3f289', 600, 600), u('photo-1559757175-5700dde675bc', 600, 600), u('photo-1516549655169-df83a0774514', 600, 600), u('photo-1584820927498-cfe5211fd8bf', 600, 600)],
    about: u('photo-1519494026892-80bbd2d6fd0d', 800, 600),
    team: [u('photo-1612349317150-e413f6a5b16d', 200, 200), u('photo-1559839734-2b71ea197ec2', 200, 200), u('photo-1582750433449-648ed127bb54', 200, 200), u('photo-1622253692010-333f2da6031d', 200, 200)],
    features: [u('photo-1576091160399-112ba8d25d1d', 400, 300), u('photo-1538108149393-fbbd81895907', 400, 300), u('photo-1519494026892-80bbd2d6fd0d', 400, 300)],
    products: [u('photo-1607619056574-7b8d3ee536b2', 800, 800), u('photo-1584308666744-24d5c474f2ae', 800, 800), u('photo-1631217868264-e5b90bb7e133', 800, 800), u('photo-1576765608535-5f04d1e3f289', 800, 800), u('photo-1559757175-5700dde675bc', 800, 800), u('photo-1584820927498-cfe5211fd8bf', 800, 800)]
  },
  education: {
    hero: [u('photo-1546410531-bb4caa6b424d', 1400, 800), u('photo-1427504494785-3a9ca7044f45', 1400, 800), u('photo-1503676260728-1c00da094a0b', 1400, 800), u('photo-1523580846011-d3a5bc25702b', 1400, 800), u('photo-1532094349884-543bc11b234d', 1400, 800)],
    gallery: [u('photo-1524178232363-1fb2b075b655', 600, 600), u('photo-1546410531-bb4caa6b424d', 600, 600), u('photo-1509062522246-3755977927d7', 600, 600), u('photo-1497633762265-9d179a990aa6', 600, 600), u('photo-1580582932707-520aed937b7b', 600, 600), u('photo-1427504494785-3a9ca7044f45', 600, 600)],
    about: u('photo-1562774053-701939374585', 800, 600),
    team: [u('photo-1560250097-0b93528c311a', 200, 200), u('photo-1573497019940-1c28c88b4f3e', 200, 200), u('photo-1580489944761-15a19d654956', 200, 200), u('photo-1544717305-2782549b5136', 200, 200)],
    features: [],
    products: [u('photo-1497633762265-9d179a990aa6', 800, 800), u('photo-1456324504439-367cee3b3c32', 800, 800), u('photo-1434030216411-0b793f4b4173', 800, 800), u('photo-1503676260728-1c00da094a0b', 800, 800), u('photo-1519682337058-a94d519337bc', 800, 800), u('photo-1488190211105-8b0e65b80b4e', 800, 800)]
  },
  realestate: {
    hero: [u('photo-1600596542815-ffad4c1539a9', 1400, 800), u('photo-1600585154340-be6161a56a0c', 1400, 800), u('photo-1512917774080-9991f1c4c750', 1400, 800), u('photo-1600607687939-ce8a6c25118c', 1400, 800), u('photo-1600566753190-17f0baa2a6c3', 1400, 800)],
    gallery: [u('photo-1600596542815-ffad4c1539a9', 600, 600), u('photo-1600585154340-be6161a56a0c', 600, 600), u('photo-1600607687939-ce8a6c25118c', 600, 600), u('photo-1556909114-f6e7ad7d3136', 600, 600), u('photo-1560448204-e02f11c3d0e2', 600, 600), u('photo-1600585154526-990dced4db0d', 600, 600)],
    about: u('photo-1600607687939-ce8a6c25118c', 800, 600),
    team: [u('photo-1560250097-0b93528c311a', 200, 200), u('photo-1573497019940-1c28c88b4f3e', 200, 200), u('photo-1580489944761-15a19d654956', 200, 200), u('photo-1519085360753-af0119f7cbe7', 200, 200)],
    features: [],
    products: [u('photo-1556909114-f6e7ad7d3136', 800, 800), u('photo-1560448204-e02f11c3d0e2', 800, 800), u('photo-1513694203232-719a280e022f', 800, 800), u('photo-1505691938895-1758d7feb511', 800, 800), u('photo-1484154218962-a197022b5858', 800, 800), u('photo-1600585154526-990dced4db0d', 800, 800)]
  },
  fitness: {
    hero: [u('photo-1534438327276-14e5300c3a48', 1400, 800), u('photo-1571019613454-1cb2f99b2d8b', 1400, 800), u('photo-1517836357463-d25dfeac3438', 1400, 800), u('photo-1518611012118-696072aa579a', 1400, 800), u('photo-1576678927484-cc907957088c', 1400, 800)],
    gallery: [u('photo-1534438327276-14e5300c3a48', 600, 600), u('photo-1571019613454-1cb2f99b2d8b', 600, 600), u('photo-1517836357463-d25dfeac3438', 600, 600), u('photo-1518611012118-696072aa579a', 600, 600), u('photo-1540497077202-7c8a3999166f', 600, 600), u('photo-1576678927484-cc907957088c', 600, 600)],
    about: u('photo-1534438327276-14e5300c3a48', 800, 600),
    team: [u('photo-1567013127542-490d757e51fc', 200, 200), u('photo-1594381898411-846e7d193883', 200, 200), u('photo-1571019614242-c5c5dee9f50b', 200, 200), u('photo-1548690312-e3b507d8c110', 200, 200)],
    features: [],
    products: [u('photo-1517836357463-d25dfeac3438', 800, 800), u('photo-1571019613454-1cb2f99b2d8b', 800, 800), u('photo-1526506118085-60ce8714f8c5', 800, 800), u('photo-1518611012118-696072aa579a', 800, 800), u('photo-1540497077202-7c8a3999166f', 800, 800), u('photo-1576678927484-cc907957088c', 800, 800)]
  },
  creative: {
    hero: [u('photo-1558655146-9f40138edfeb', 1400, 800), u('photo-1561070791-2526d30994b5', 1400, 800), u('photo-1545235617-9465d2a55698', 1400, 800), u('photo-1452587925148-ce544e77e70d', 1400, 800), u('photo-1513364776144-60967b0f800f', 1400, 800)],
    gallery: [u('photo-1558655146-9f40138edfeb', 600, 600), u('photo-1561070791-2526d30994b5', 600, 600), u('photo-1494438639946-1ebd1d20bf85', 600, 600), u('photo-1513364776144-60967b0f800f', 600, 600), u('photo-1460925895917-afdab827c52f', 600, 600), u('photo-1545235617-9465d2a55698', 600, 600)],
    about: u('photo-1522071820081-009f0129c71c', 800, 600),
    team: [u('photo-1560250097-0b93528c311a', 200, 200), u('photo-1573497019940-1c28c88b4f3e', 200, 200), u('photo-1580489944761-15a19d654956', 200, 200), u('photo-1534528741775-53994a69daeb', 200, 200)],
    features: [],
    products: [u('photo-1513364776144-60967b0f800f', 800, 800), u('photo-1545235617-9465d2a55698', 800, 800), u('photo-1558655146-9f40138edfeb', 800, 800), u('photo-1561070791-2526d30994b5', 800, 800), u('photo-1452587925148-ce544e77e70d', 800, 800), u('photo-1494438639946-1ebd1d20bf85', 800, 800)]
  },
  business: {
    hero: [u('photo-1497366216548-37526070297c', 1400, 800), u('photo-1553877522-43269d4ea984', 1400, 800), u('photo-1521737711867-e3b97375f902', 1400, 800), u('photo-1486406146926-c627a92ad1ab', 1400, 800), u('photo-1556761175-4b46a572b786', 1400, 800)],
    gallery: [u('photo-1497366216548-37526070297c', 600, 600), u('photo-1553877522-43269d4ea984', 600, 600), u('photo-1521737711867-e3b97375f902', 600, 600), u('photo-1556761175-4b46a572b786', 600, 600), u('photo-1522202176988-66273c2fd55f', 600, 600), u('photo-1454165804606-c3d57bc86b40', 600, 600)],
    about: u('photo-1497366216548-37526070297c', 800, 600),
    team: [u('photo-1560250097-0b93528c311a', 200, 200), u('photo-1573497019940-1c28c88b4f3e', 200, 200), u('photo-1580489944761-15a19d654956', 200, 200), u('photo-1519085360753-af0119f7cbe7', 200, 200)],
    features: [],
    products: [u('photo-1553877522-43269d4ea984', 800, 800), u('photo-1454165804606-c3d57bc86b40', 800, 800), u('photo-1497366216548-37526070297c', 800, 800), u('photo-1518455027359-f3f8164ba6bd', 800, 800), u('photo-1522202176988-66273c2fd55f', 800, 800), u('photo-1521737711867-e3b97375f902', 800, 800)]
  },
  fnb: {
    hero: [u('photo-1559925393-8be0ec4767c8', 1400, 800), u('photo-1517433670267-08bbd4be890f', 1400, 800), u('photo-1556679343-c7306c1976bc', 1400, 800), u('photo-1565123409695-7b5ef63a2efb', 1400, 800), u('photo-1551024506-0bccd828d307', 1400, 800)],
    gallery: [u('photo-1495474472287-4d71bcdd2085', 600, 600), u('photo-1509440159596-0249088772ff', 600, 600), u('photo-1551024506-0bccd828d307', 600, 600), u('photo-1556679343-c7306c1976bc', 600, 600), u('photo-1514066558159-fc8c737ef259', 600, 600), u('photo-1559925393-8be0ec4767c8', 600, 600)],
    about: u('photo-1554118811-1e0d58224f24', 800, 600),
    team: [u('photo-1583394838336-acd977736f90', 200, 200), u('photo-1607990281513-2c110a25bd8c', 200, 200), u('photo-1573497019940-1c28c88b4f3e', 200, 200), u('photo-1544005313-94ddf0286df2', 200, 200)],
    features: [u('photo-1495474472287-4d71bcdd2085', 400, 300), u('photo-1509440159596-0249088772ff', 400, 300), u('photo-1517433670267-08bbd4be890f', 400, 300)],
    products: [u('photo-1495474472287-4d71bcdd2085', 800, 800), u('photo-1509440159596-0249088772ff', 800, 800), u('photo-1551024506-0bccd828d307', 800, 800), u('photo-1556679343-c7306c1976bc', 800, 800), u('photo-1514066558159-fc8c737ef259', 800, 800), u('photo-1608198093002-ad4e005484ec', 800, 800)]
  },
  events: {
    hero: [u('photo-1519167758481-83f550bb49b3', 1400, 800), u('photo-1475721027785-f74eccf877e2', 1400, 800), u('photo-1530103862676-de8c9debad1d', 1400, 800), u('photo-1519741497674-611481863552', 1400, 800), u('photo-1464366400600-7168b8af9bc3', 1400, 800)],
    gallery: [u('photo-1519167758481-83f550bb49b3', 600, 600), u('photo-1511795409834-ef04bbd61622', 600, 600), u('photo-1478146059778-26028b07395a', 600, 600), u('photo-1519741497674-611481863552', 600, 600), u('photo-1530103862676-de8c9debad1d', 600, 600), u('photo-1464366400600-7168b8af9bc3', 600, 600)],
    about: u('photo-1505236858219-8359eb29e329', 800, 600),
    team: [u('photo-1580489944761-15a19d654956', 200, 200), u('photo-1573497019940-1c28c88b4f3e', 200, 200), u('photo-1534528741775-53994a69daeb', 200, 200), u('photo-1544005313-94ddf0286df2', 200, 200)],
    features: [u('photo-1519167758481-83f550bb49b3', 400, 300), u('photo-1475721027785-f74eccf877e2', 400, 300), u('photo-1530103862676-de8c9debad1d', 400, 300)],
    products: [u('photo-1511795409834-ef04bbd61622', 800, 800), u('photo-1530103862676-de8c9debad1d', 800, 800), u('photo-1478146059778-26028b07395a', 800, 800), u('photo-1519741497674-611481863552', 800, 800), u('photo-1464366400600-7168b8af9bc3', 800, 800), u('photo-1519167758481-83f550bb49b3', 800, 800)]
  },
  blog: {
    hero: [u('photo-1455390582262-044cdead277a', 1400, 800), u('photo-1499750310107-5fef28a66643', 1400, 800), u('photo-1471107340929-a87cd0f5b5f3', 1400, 800), u('photo-1507842217343-583bb7270b66', 1400, 800), u('photo-1486312338219-ce68d2c6f44d', 1400, 800)],
    gallery: [u('photo-1455390582262-044cdead277a', 600, 600), u('photo-1499750310107-5fef28a66643', 600, 600), u('photo-1488190211105-8b0e65b80b4e', 600, 600), u('photo-1434030216411-0b793f4b4173', 600, 600), u('photo-1456324504439-367cee3b3c32', 600, 600), u('photo-1471107340929-a87cd0f5b5f3', 600, 600)],
    about: u('photo-1522202176988-66273c2fd55f', 800, 600),
    team: [u('photo-1560250097-0b93528c311a', 200, 200), u('photo-1573497019940-1c28c88b4f3e', 200, 200), u('photo-1534528741775-53994a69daeb', 200, 200), u('photo-1507003211169-0a1dd7228f2d', 200, 200)],
    features: [u('photo-1455390582262-044cdead277a', 400, 300), u('photo-1499750310107-5fef28a66643', 400, 300), u('photo-1486312338219-ce68d2c6f44d', 400, 300)],
    products: [u('photo-1455390582262-044cdead277a', 800, 800), u('photo-1471107340929-a87cd0f5b5f3', 800, 800), u('photo-1507842217343-583bb7270b66', 800, 800), u('photo-1499750310107-5fef28a66643', 800, 800), u('photo-1486312338219-ce68d2c6f44d', 800, 800), u('photo-1522202176988-66273c2fd55f', 800, 800)]
  },
  travel: {
    hero: [u('photo-1476514525535-07fb3b4ae5f1', 1400, 800), u('photo-1464822759023-fed622ff2c3b', 1400, 800), u('photo-1528181304800-259b08848526', 1400, 800), u('photo-1504598318550-17eba1008a68', 1400, 800), u('photo-1507525428034-b723cf961d3e', 1400, 800)],
    gallery: [u('photo-1476514525535-07fb3b4ae5f1', 600, 600), u('photo-1464822759023-fed622ff2c3b', 600, 600), u('photo-1528181304800-259b08848526', 600, 600), u('photo-1504598318550-17eba1008a68', 600, 600), u('photo-1507525428034-b723cf961d3e', 600, 600), u('photo-1552733407-5d5c46c3bb3b', 600, 600)],
    about: u('photo-1469854523086-cc02fe5d8800', 800, 600),
    team: [u('photo-1507003211169-0a1dd7228f2d', 200, 200), u('photo-1580489944761-15a19d654956', 200, 200), u('photo-1573497019940-1c28c88b4f3e', 200, 200), u('photo-1519085360753-af0119f7cbe7', 200, 200)],
    features: [u('photo-1476514525535-07fb3b4ae5f1', 400, 300), u('photo-1464822759023-fed622ff2c3b', 400, 300), u('photo-1528181304800-259b08848526', 400, 300)],
    products: [u('photo-1553413077-190dd305871c', 800, 800), u('photo-1436491865332-7a61a109cc05', 800, 800), u('photo-1496950866446-3253e1470e8e', 800, 800), u('photo-1504598318550-17eba1008a68', 800, 800), u('photo-1476514525535-07fb3b4ae5f1', 800, 800), u('photo-1552733407-5d5c46c3bb3b', 800, 800)]
  }
};
function getIndustryImages(category) {
  return IMAGE_LIBRARY[category] || IMAGE_LIBRARY.business;
}
function getHeroImage(category, index = 0) {
  const images = getIndustryImages(category);
  return images.hero[index % images.hero.length] || images.hero[0];
}
function getGalleryImages(category, count = 6) {
  const images = getIndustryImages(category);
  return images.gallery.slice(0, count);
}
function getTeamAvatar(category, index = 0) {
  const images = getIndustryImages(category);
  return images.team[index % images.team.length] || images.team[0];
}
function getAboutImage(category) {
  return getIndustryImages(category).about;
}
function getProductImages(category, count = 6) {
  const images = getIndustryImages(category);
  return images.products.slice(0, count);
}
  };
  defs['./nav'] = function (require, exports, module) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.renderNav = renderNav;
function renderNav(block, t, pages) {
  const pageIndex = new Map();
  if (pages) {
    for (const p of pages) {
      if (p.slug) {
        pageIndex.set(p.slug.toLowerCase(), p);
        pageIndex.set(p.slug.toLowerCase().replace(/^\//, ''), p);
      }
      if (p.title) {
        pageIndex.set(p.title.toLowerCase().trim(), p);
      }
    }
  }
  function findPage(url, label) {
    const cleaned = url.replace(/^[/#]+/, '').toLowerCase().trim();
    if (cleaned && pageIndex.has(cleaned)) return pageIndex.get(cleaned);
    const labelKey = label?.toLowerCase().trim();
    if (labelKey && pageIndex.has(labelKey)) return pageIndex.get(labelKey);
    if (cleaned) {
      for (const [key, page] of pageIndex) {
        if (key.includes(cleaned) || cleaned.includes(key)) return page;
      }
    }
    return undefined;
  }
  const links = (block.links || []).map(l => {
    const url = l.url || '#';
    const label = l.label;
    const matchedPage = findPage(url, label);
    const pageAttr = matchedPage ? ` data-page-id="${matchedPage.id}"` : '';
    return `<a href="${url}"${pageAttr}>${label}</a>`;
  }).join('');
  const ctaButton = block.ctaButton;
  const cta = ctaButton?.show !== false ? `<a href="${ctaButton?.url || '#'}" class="nav-cta">${ctaButton?.label || 'Contact'}</a>` : '';
  const logoText = block.logoText || 'Logo';
  const logoBlock = block.logo;
  const logoImage = logoBlock?.url ? `<img src="${logoBlock.url}" alt="${logoText}" style="height:32px;width:auto;object-fit:contain;" />` : null;
  switch (t.navStyle) {
    case 'transparent':
      return navTransparent(logoText, logoImage, links, cta, t);
    case 'sticky-dark':
      return navStickyDark(logoText, logoImage, links, cta, t);
    case 'centered-logo':
      return navCenteredLogo(logoText, logoImage, links, cta, t);
    case 'minimal':
      return navMinimal(logoText, logoImage, links, cta, t);
    case 'classic':
      return navClassic(logoText, logoImage, links, cta, t);
    default:
      return navClassic(logoText, logoImage, links, cta, t);
  }
}
function navTransparent(logo, logoImage, links, cta, t) {
  return `<nav style="position:absolute;top:0;left:0;right:0;z-index:100;padding:20px 0;">
    <div class="container" style="display:flex;align-items:center;justify-content:space-between;">
      <div style="font-family:'${t.fontHeading}',serif;font-size:24px;font-weight:700;color:${t.primary};display:flex;align-items:center;">${logoImage || logo}</div>
      <div style="display:flex;gap:32px;align-items:center;" class="hide-mobile">
        <div style="display:flex;gap:28px;font-size:14px;font-weight:500;opacity:.85;">${links}</div>
        ${cta}
      </div>
    </div>
  </nav>
  <style>
    .nav-cta { padding:10px 24px; background:${t.primary}; color:#fff !important; border-radius:8px; font-size:13px; font-weight:600; transition:all .2s; }
    .nav-cta:hover { transform:translateY(-1px); box-shadow:0 6px 20px ${t.primary}50; }
    nav a { color: ${t.text}; }
  </style>`;
}
function navStickyDark(logo, logoImage, links, cta, t) {
  const isDark = t.bg.startsWith('#0') || t.bg.startsWith('#1');
  const navBg = isDark ? 'rgba(15,15,20,.92)' : 'rgba(255,255,255,.95)';
  const navText = isDark ? '#fff' : '#111';
  return `<nav style="position:sticky;top:0;z-index:100;background:${navBg};backdrop-filter:blur(20px);border-bottom:1px solid ${isDark ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.06)'};padding:0;">
    <div class="container" style="display:flex;align-items:center;justify-content:space-between;height:64px;">
      <div style="display:flex;align-items:center;gap:10px;">
        ${logoImage ? logoImage : `<div style="width:32px;height:32px;background:linear-gradient(135deg,${t.primary},${t.secondary});border-radius:8px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:14px;">${logo.charAt(0)}</div>`}
        <span style="font-weight:700;font-size:17px;color:${navText};">${logo}</span>
      </div>
      <div style="display:flex;gap:28px;align-items:center;" class="hide-mobile">
        <div style="display:flex;gap:24px;font-size:13px;font-weight:500;color:${isDark ? 'rgba(255,255,255,.7)' : 'rgba(0,0,0,.6)'};">${links}</div>
        ${cta}
      </div>
    </div>
  </nav>
  <style>
    .nav-cta { padding:8px 20px; background:${t.primary}; color:#fff !important; border-radius:8px; font-size:13px; font-weight:600; }
    nav a:hover { color: ${t.primary} !important; }
  </style>`;
}
function navCenteredLogo(logo, logoImage, links, cta, t) {
  return `<nav style="padding:24px 0;border-bottom:1px solid ${t.text}10;">
    <div class="container" style="display:flex;flex-direction:column;align-items:center;gap:16px;">
      <div style="font-family:'${t.fontHeading}',serif;font-size:30px;font-weight:300;letter-spacing:4px;text-transform:uppercase;color:${t.primary};display:flex;align-items:center;justify-content:center;">${logoImage || logo}</div>
      <div style="display:flex;gap:32px;align-items:center;font-size:12px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:${t.muted};" class="hide-mobile">
        ${links} ${cta}
      </div>
    </div>
  </nav>
  <style>
    .nav-cta { padding:8px 24px; border:1.5px solid ${t.primary}; color:${t.primary} !important; border-radius:24px; font-size:11px; letter-spacing:1px; }
    nav a:hover { color: ${t.primary} !important; }
  </style>`;
}
function navMinimal(logo, logoImage, links, cta, t) {
  return `<nav style="padding:20px 0;">
    <div class="container" style="display:flex;align-items:center;justify-content:space-between;">
      <div style="font-weight:800;font-size:20px;letter-spacing:-0.5px;display:flex;align-items:center;gap:10px;">${logoImage || `${logo}<span style="color:${t.primary};">.</span>`}</div>
      <div style="display:flex;gap:24px;align-items:center;" class="hide-mobile">
        <div style="display:flex;gap:20px;font-size:14px;color:${t.muted};">${links}</div>
        ${cta}
      </div>
    </div>
  </nav>
  <style>
    .nav-cta { padding:10px 20px; background:${t.text}; color:${t.bg} !important; border-radius:100px; font-size:13px; font-weight:600; }
    nav a:hover { color: ${t.text} !important; }
  </style>`;
}
function navClassic(logo, logoImage, links, cta, t) {
  return `<nav style="background:${t.bg};box-shadow:0 1px 3px rgba(0,0,0,.08);padding:0;">
    <div class="container" style="display:flex;align-items:center;justify-content:space-between;height:68px;">
      <div style="display:flex;align-items:center;gap:8px;">
        ${logoImage ? logoImage : `<div style="width:36px;height:36px;background:${t.primary};border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:16px;">+</div>`}
        <span style="font-weight:700;font-size:18px;">${logo}</span>
      </div>
      <div style="display:flex;gap:28px;align-items:center;" class="hide-mobile">
        <div style="display:flex;gap:28px;font-size:14px;font-weight:500;color:${t.muted};">${links}</div>
        ${cta}
      </div>
    </div>
  </nav>
  <style>
    .nav-cta { padding:10px 24px; background:${t.primary}; color:#fff !important; border-radius:8px; font-size:14px; font-weight:600; }
  </style>`;
}
  };
  defs['./hero'] = function (require, exports, module) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.renderHero = renderHero;
exports.setHeroCategory = setHeroCategory;
exports.setHeroImageIndex = setHeroImageIndex;
var _images = require("./images");
let _category = 'business';
let _heroImageIndex = 0;
function setHeroCategory(cat) {
  _category = cat;
}
function setHeroImageIndex(idx) {
  _heroImageIndex = idx;
}
function renderHero(block, t, category) {
  if (category) _category = category;
  const h = block.headline || '';
  const sub = block.subheadline || '';
  const ctas = block.ctaButtons || [];
  const btn1 = ctas[0] ? `<a href="${ctas[0].url || '#'}" class="btn-primary">${ctas[0].label}</a>` : '';
  const btn2 = ctas[1] ? `<a href="${ctas[1].url || '#'}" class="btn-outline">${ctas[1].label}</a>` : '';
  switch (t.heroStyle) {
    case 'split':
      return heroSplit(h, sub, btn1, btn2, t);
    case 'slider':
      return heroSlider(h, sub, btn1, btn2, t);
    case 'video-bg':
      return heroVideoBg(h, sub, btn1, btn2, t);
    case 'gradient-mockup':
      return heroGradientMockup(h, sub, btn1, btn2, t);
    case 'centered':
      return heroCentered(h, sub, btn1, btn2, t);
    case 'fullscreen-search':
      return heroFullscreenSearch(h, sub, btn1, btn2, t);
    case 'diagonal':
      return heroDiagonal(h, sub, btn1, btn2, t);
    case 'masonry':
      return heroMasonry(h, sub, btn1, btn2, t);
    case 'geometric':
      return heroGeometric(h, sub, btn1, btn2, t);
    default:
      return heroCentered(h, sub, btn1, btn2, t);
  }
}
function heroSplit(h, sub, btn1, btn2, t) {
  const img = (0, _images.getHeroImage)(_category, _heroImageIndex);
  return `<section style="min-height:100vh;display:grid;grid-template-columns:1fr 1fr;position:relative;overflow:hidden;">
    <div style="display:flex;flex-direction:column;justify-content:center;padding:80px 60px 80px 80px;position:relative;z-index:2;">
      <div class="fade-up" style="font-size:13px;font-weight:600;color:${t.primary};text-transform:uppercase;letter-spacing:2px;margin-bottom:20px;">✨ Welcome</div>
      <h1 class="fade-up fade-up-d1" style="font-size:clamp(36px,4.5vw,56px);font-weight:800;line-height:1.08;margin-bottom:24px;">${h}</h1>
      <p class="fade-up fade-up-d2" style="font-size:17px;color:${t.muted};line-height:1.7;margin-bottom:36px;max-width:480px;">${sub}</p>
      <div class="fade-up fade-up-d3" style="display:flex;gap:14px;flex-wrap:wrap;">${btn1} ${btn2}</div>
    </div>
    <div style="position:relative;overflow:hidden;" class="hide-mobile">
      <img src="${img}" alt="Hero" loading="eager" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;" />
      <div style="position:absolute;inset:0;background:linear-gradient(90deg,${t.bg} 0%,transparent 30%);"></div>
    </div>
  </section>`;
}
function heroSlider(h, sub, btn1, btn2, t) {
  const img = (0, _images.getHeroImage)(_category, _heroImageIndex);
  return `<section style="position:relative;min-height:90vh;overflow:hidden;">
    <img src="${img}" alt="Hero Background" loading="eager" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" />
    <div style="position:absolute;inset:0;background:linear-gradient(135deg,${t.bg}e6 40%,${t.bg}80 100%);"></div>
    <div class="container" style="display:flex;align-items:center;min-height:90vh;position:relative;z-index:2;">
      <div style="max-width:600px;">
        <div class="fade-up" style="display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:100px;background:${t.primary}20;color:${t.primary};font-size:13px;font-weight:600;margin-bottom:24px;backdrop-filter:blur(10px);">
          <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${t.primary};animation:pulse 2s infinite;"></span> NEW COLLECTION
        </div>
        <h1 class="fade-up fade-up-d1" style="font-size:clamp(40px,5vw,64px);font-weight:800;line-height:1.05;margin-bottom:20px;">${h}</h1>
        <p class="fade-up fade-up-d2" style="font-size:18px;color:${t.muted};margin-bottom:36px;max-width:500px;">${sub}</p>
        <div class="fade-up fade-up-d3" style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:40px;">${btn1} ${btn2}</div>
        <div class="fade-up fade-up-d4" style="display:flex;gap:24px;">
          ${['🚚 Free Shipping', '🔄 Easy Returns', '✅ Authentic'].map(i => `<span style="font-size:13px;color:${t.muted};display:flex;align-items:center;gap:4px;">${i}</span>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}
function heroVideoBg(h, sub, btn1, btn2, t) {
  const img = (0, _images.getHeroImage)(_category, _heroImageIndex);
  return `<section style="position:relative;min-height:85vh;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;">
    <img src="${img}" alt="Hero Background" loading="eager" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" />
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,${t.bg}cc,${t.bg}e6);"></div>
    <div class="container" style="position:relative;z-index:2;max-width:700px;">
      <div class="fade-up" style="font-size:12px;font-weight:600;color:${t.primary};letter-spacing:3px;text-transform:uppercase;margin-bottom:20px;">✦ Premium Experience ✦</div>
      <h1 class="fade-up fade-up-d1" style="font-size:clamp(36px,5vw,58px);font-weight:300;line-height:1.15;margin-bottom:24px;letter-spacing:-0.01em;">${h}</h1>
      <p class="fade-up fade-up-d2" style="font-size:17px;color:${t.muted};margin-bottom:40px;max-width:500px;margin-left:auto;margin-right:auto;">${sub}</p>
      <div class="fade-up fade-up-d3" style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;">${btn1} ${btn2}</div>
    </div>
  </section>`;
}
function heroGradientMockup(h, sub, btn1, btn2, t) {
  const img = (0, _images.getHeroImage)(_category, _heroImageIndex);
  return `<section style="position:relative;min-height:100vh;overflow:hidden;display:flex;align-items:center;">
    <div style="position:absolute;top:-200px;right:-150px;width:600px;height:600px;border-radius:50%;background:${t.primary};filter:blur(150px);opacity:.12;"></div>
    <div style="position:absolute;bottom:-200px;left:-150px;width:500px;height:500px;border-radius:50%;background:${t.accent};filter:blur(120px);opacity:.08;"></div>
    <div class="container" style="display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;position:relative;z-index:2;">
      <div>
        <div class="fade-up" style="display:inline-flex;padding:6px 14px;border-radius:6px;background:${t.primary}15;color:${t.accent};font-size:12px;font-weight:600;margin-bottom:20px;">🚀 New Release</div>
        <h1 class="fade-up fade-up-d1" style="font-size:clamp(36px,4.5vw,54px);font-weight:800;margin-bottom:20px;background:linear-gradient(135deg,${t.text},${t.accent});-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${h}</h1>
        <p class="fade-up fade-up-d2" style="font-size:17px;color:${t.muted};margin-bottom:36px;max-width:480px;">${sub}</p>
        <div class="fade-up fade-up-d3" style="display:flex;gap:14px;flex-wrap:wrap;">${btn1} ${btn2}</div>
        <div class="fade-up fade-up-d4" style="display:flex;gap:24px;margin-top:40px;">
          ${['500+ Clients', '99.9% Uptime', '24/7 Support'].map(s => `<div style="text-align:left;"><div style="font-size:20px;font-weight:800;color:${t.accent};">${s.split(' ')[0]}</div><div style="font-size:11px;color:${t.muted};">${s.split(' ').slice(1).join(' ')}</div></div>`).join('')}
        </div>
      </div>
      <div style="position:relative;" class="hide-mobile">
        <div style="width:100%;aspect-ratio:4/3;border-radius:16px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.25);border:1px solid ${t.primary}20;">
          <img src="${img}" alt="Product Preview" loading="eager" style="width:100%;height:100%;object-fit:cover;" />
        </div>
        <div style="position:absolute;top:-20px;right:-20px;width:80px;height:80px;border-radius:50%;background:${t.primary}15;animation:float 3s ease-in-out infinite;"></div>
        <div style="position:absolute;bottom:-15px;left:-15px;width:60px;height:60px;border-radius:12px;background:${t.accent}10;animation:float 5s ease-in-out infinite;"></div>
      </div>
    </div>
  </section>`;
}
function heroCentered(h, sub, btn1, btn2, t) {
  const img = (0, _images.getHeroImage)(_category, _heroImageIndex);
  const isDark = t.bg.startsWith('#0') || t.bg.startsWith('#1');
  return `<section style="position:relative;min-height:85vh;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;">
    <img src="${img}" alt="Hero Background" loading="eager" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.15;" />
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 30%,${t.bg} 80%);"></div>
    <div class="container" style="position:relative;z-index:2;max-width:800px;">
      <div class="fade-up" style="display:inline-flex;padding:8px 20px;border-radius:100px;background:${isDark ? t.primary + '15' : t.primary + '10'};color:${t.primary};font-size:13px;font-weight:600;margin-bottom:24px;gap:8px;align-items:center;backdrop-filter:blur(10px);">
        <span style="width:6px;height:6px;border-radius:50%;background:${t.primary};"></span> Trusted Choice
      </div>
      <h1 class="fade-up fade-up-d1" style="font-size:clamp(36px,5vw,60px);font-weight:800;margin-bottom:20px;">${h}</h1>
      <p class="fade-up fade-up-d2" style="font-size:18px;color:${t.muted};margin-bottom:40px;max-width:580px;margin-left:auto;margin-right:auto;">${sub}</p>
      <div class="fade-up fade-up-d3" style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;">${btn1} ${btn2}</div>
    </div>
  </section>`;
}
function heroFullscreenSearch(h, sub, btn1, btn2, t) {
  const img = (0, _images.getHeroImage)(_category, _heroImageIndex);
  return `<section style="position:relative;min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;">
    <img src="${img}" alt="Hero Background" loading="eager" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" />
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,${t.bg}dd 0%,${t.bg}ee 100%);"></div>
    <div class="container" style="position:relative;z-index:2;">
      <h1 class="fade-up" style="font-size:clamp(40px,5.5vw,68px);font-weight:800;margin-bottom:16px;">${h}</h1>
      <p class="fade-up fade-up-d1" style="font-size:18px;color:${t.muted};margin-bottom:40px;max-width:560px;margin-left:auto;margin-right:auto;">${sub}</p>
      <div class="fade-up fade-up-d2" style="max-width:700px;margin:0 auto 40px;background:${t.text}08;border:1px solid ${t.text}10;border-radius:16px;padding:8px;display:flex;gap:8px;flex-wrap:wrap;backdrop-filter:blur(10px);">
        <input type="text" placeholder="🔍 Search projects, areas..." style="flex:1;min-width:200px;border:none;background:transparent;padding:14px 16px;color:${t.text};font-size:15px;outline:none;" />
        <select style="padding:14px 16px;border:none;background:${t.primary}10;color:${t.primary};border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;">
          <option>Property Type</option><option>Apartment</option><option>Villa</option><option>Land</option>
        </select>
        <button style="padding:14px 28px;background:${t.primary};color:#fff;border:none;border-radius:10px;font-weight:600;font-size:14px;cursor:pointer;">Search</button>
      </div>
      <div class="fade-up fade-up-d3" style="display:flex;gap:32px;justify-content:center;flex-wrap:wrap;">
        ${['200+ Projects', '10,000+ Clients', '15 Years Experience'].map(s => `<span style="font-size:13px;color:${t.muted};">✓ ${s}</span>`).join('')}
      </div>
    </div>
  </section>`;
}
function heroDiagonal(h, sub, btn1, btn2, t) {
  const img = (0, _images.getHeroImage)(_category, _heroImageIndex);
  return `<section style="position:relative;min-height:100vh;overflow:hidden;">
    <img src="${img}" alt="Hero Background" loading="eager" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" />
    <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(0,0,0,.7),rgba(0,0,0,.4));"></div>
    <div class="container" style="position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;min-height:100vh;padding-top:100px;">
      <div>
        <div class="fade-up" style="display:inline-block;padding:6px 16px;background:rgba(255,255,255,.15);backdrop-filter:blur(10px);border-radius:100px;font-size:12px;font-weight:700;color:#fff;letter-spacing:1px;text-transform:uppercase;margin-bottom:20px;">💪 TRANSFORM YOUR LIFE</div>
        <h1 class="fade-up fade-up-d1" style="font-size:clamp(42px,5vw,72px);font-weight:900;color:#fff;line-height:1.0;text-transform:uppercase;margin-bottom:20px;">${h}</h1>
        <p class="fade-up fade-up-d2" style="font-size:17px;color:rgba(255,255,255,.8);margin-bottom:36px;max-width:460px;">${sub}</p>
        <div class="fade-up fade-up-d3" style="display:flex;gap:14px;flex-wrap:wrap;">
          ${btn1.replace('btn-primary', 'btn-primary')} ${btn2.replace('btn-outline', 'btn-outline')}
        </div>
      </div>
      <div style="position:relative;" class="hide-mobile">
        <div style="width:300px;height:380px;border-radius:24px;background:rgba(255,255,255,.1);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.2);margin-left:auto;padding:30px;display:flex;flex-direction:column;gap:16px;animation:float 4s ease-in-out infinite;">
          ${['💪 Gym 500m²', '🧘 Yoga Studio', '🏊 Swimming Pool', '🧖 Spa & Sauna'].map((item, i) => `<div style="padding:14px 18px;background:rgba(255,255,255,.1);border-radius:12px;font-size:14px;font-weight:600;color:#fff;animation:slideIn .5s ease both;animation-delay:${i * .1}s;">${item}</div>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}
function heroMasonry(h, sub, btn1, btn2, t) {
  const img = (0, _images.getHeroImage)(_category, _heroImageIndex);
  const img2 = (0, _images.getHeroImage)(_category, 1);
  const img3 = (0, _images.getHeroImage)(_category, 2);
  return `<section style="min-height:90vh;display:grid;grid-template-columns:1fr 1fr;overflow:hidden;">
    <div style="display:flex;flex-direction:column;justify-content:center;padding:80px 60px;">
      <div class="fade-up" style="font-size:13px;font-weight:700;color:${t.primary};text-transform:uppercase;letter-spacing:2px;margin-bottom:16px;">Portfolio</div>
      <h1 class="fade-up fade-up-d1" style="font-size:clamp(36px,4vw,52px);font-weight:800;margin-bottom:20px;line-height:1.08;">${h}</h1>
      <p class="fade-up fade-up-d2" style="font-size:16px;color:${t.muted};margin-bottom:36px;max-width:440px;">${sub}</p>
      <div class="fade-up fade-up-d3" style="display:flex;gap:14px;flex-wrap:wrap;">${btn1} ${btn2}</div>
      <div class="fade-up fade-up-d4" style="display:flex;gap:20px;margin-top:48px;">
        ${['150+ Projects', '80+ Clients', '8 Years Exp'].map(s => {
    const [val, ...rest] = s.split(' ');
    return `<div><div style="font-size:22px;font-weight:800;color:${t.primary};">${val}</div><div style="font-size:11px;color:${t.muted};">${rest.join(' ')}</div></div>`;
  }).join('')}
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr 1fr;gap:8px;padding:20px 20px 20px 0;" class="hide-mobile">
      <div style="grid-row:1/3;border-radius:12px;overflow:hidden;"><img src="${img}" alt="Project 1" style="width:100%;height:100%;object-fit:cover;" /></div>
      <div style="border-radius:12px;overflow:hidden;"><img src="${img2}" alt="Project 2" style="width:100%;height:100%;object-fit:cover;" /></div>
      <div style="border-radius:12px;overflow:hidden;"><img src="${img3}" alt="Project 3" style="width:100%;height:100%;object-fit:cover;" /></div>
      <div style="grid-column:1/3;border-radius:12px;overflow:hidden;"><img src="${img}" alt="Project 4" style="width:100%;height:100%;object-fit:cover;" /></div>
    </div>
  </section>`;
}
function heroGeometric(h, sub, btn1, btn2, t) {
  const img = (0, _images.getHeroImage)(_category, _heroImageIndex);
  return `<section style="position:relative;min-height:85vh;display:flex;align-items:center;overflow:hidden;">
    <div style="position:absolute;right:0;top:0;bottom:0;width:45%;overflow:hidden;" class="hide-mobile">
      <img src="${img}" alt="Hero" loading="eager" style="width:100%;height:100%;object-fit:cover;" />
      <div style="position:absolute;inset:0;background:linear-gradient(90deg,${t.bg} 0%,transparent 40%);"></div>
    </div>
    <div class="container" style="position:relative;z-index:2;display:grid;grid-template-columns:1.1fr .9fr;gap:60px;align-items:center;">
      <div>
        <div class="fade-up" style="display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border:1px solid ${t.primary}30;border-radius:6px;font-size:12px;font-weight:600;color:${t.primary};margin-bottom:24px;">⭐ Trusted Partner</div>
        <h1 class="fade-up fade-up-d1" style="font-size:clamp(36px,4.5vw,52px);font-weight:800;margin-bottom:20px;">${h}</h1>
        <p class="fade-up fade-up-d2" style="font-size:17px;color:${t.muted};margin-bottom:36px;max-width:500px;">${sub}</p>
        <div class="fade-up fade-up-d3" style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:40px;">${btn1} ${btn2}</div>
        <div class="fade-up fade-up-d4" style="display:flex;gap:4px;">
          ${[1, 2, 3, 4].map(() => `<div style="width:40px;height:40px;border-radius:50%;background:${t.primary}15;border:2px solid ${t.bg};margin-left:-8px;display:flex;align-items:center;justify-content:center;font-size:14px;">👤</div>`).join('')}
          <span style="margin-left:8px;font-size:13px;color:${t.muted};display:flex;align-items:center;">100+ Partners</span>
        </div>
      </div>
      <div class="hide-mobile"></div>
    </div>
  </section>`;
}
  };
  defs['./sections'] = function (require, exports, module) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.renderSections = renderSections;
exports.setSectionCategory = setSectionCategory;
var _images = require("./images");
var _config = require("@/blocks/social-widget/config");
var _siteSettings = require("@/lib/site-settings");
let _category = 'business';
function setSectionCategory(cat) {
  _category = cat;
}
const VARIANT_ALIASES = {
  'icon-grid': 'icon-left',
  'icon-top': 'icon-left',
  'alternating': 'zigzag',
  'two-column': 'zigzag',
  'card-grid': 'icon-left',
  'slider': 'carousel',
  'single': 'carousel',
  'featured': 'spotlight',
  'quote': 'spotlight',
  'fullscreen-image': 'masonry',
  '2-col': 'two-col',
  'grid-2': 'two-col',
  'three-tier': 'table',
  'tiers': 'table',
  'comparison': 'table',
  'detailed': 'horizontal',
  'two-column-faq': 'grid',
  'cards-faq': 'grid',
  'split-image': 'banner',
  'overlay': 'banner',
  'fullscreen': 'banner',
  'detailed-cards': 'cards',
  'list-team': 'cards',
  'compact': 'list',
  'counters': 'grid',
  'counter': 'grid',
  'minimal': 'list'
};
function resolveVariant(v) {
  const raw = v || 'default';
  return VARIANT_ALIASES[raw] || raw;
}
function renderSections(block, t, category, site) {
  if (category) _category = category;
  switch (block.blockType) {
    case 'features':
      return renderFeatures(block, t);
    case 'about':
      return renderAbout(block, t);
    case 'testimonials':
      return renderTestimonials(block, t);
    case 'contact':
      return renderContact(block, t, site);
    case 'footer':
      return renderFooter(block, t, site);
    case 'stats':
      return renderStats(block, t);
    case 'pricing':
      return renderPricing(block, t);
    case 'faq':
      return renderFaq(block, t);
    case 'gallery':
      return renderGallery(block, t);
    case 'team':
      return renderTeam(block, t);
    case 'cta':
      return renderCta(block, t);
    case 'socialWidget':
      return renderSocialWidget(block, t, site);
    case 'cartWidget':
      return renderCartWidget(block, t);
    default:
      return renderGenericBlock(block, t);
  }
}
function renderGenericBlock(block, t) {
  const headline = block.headline || '';
  const subheadline = block.subheadline || block.description || '';
  const rawItems = block.items || block.steps || block.services || block.reviews || block.projects || block.plans || block.categories || block.logos || block.images || [];
  const bt = block.blockType || 'section';
  const variant = block.variant || '';
  if (bt === 'google-maps') {
    const embedUrl = block.embedUrl || '';
    const address = block.address || '';
    const h = block.height || 400;
    const headPart = headline ? '<h2 style="font-family:\'' + t.fontHeading + '\',sans-serif;font-size:32px;font-weight:700;margin-bottom:24px;color:' + t.text + '">' + headline + '</h2>' : '';
    const mapPart = embedUrl ? '<div style="border-radius:16px;overflow:hidden;border:1px solid ' + t.text + '10"><iframe src="' + embedUrl + '" width="100%" height="' + h + '" style="border:0" loading="lazy"></iframe></div>' : '<div style="background:#f0f0f0;border-radius:16px;height:300px;display:flex;align-items:center;justify-content:center;color:#999">Add a Google Maps embed URL in settings</div>';
    const addrPart = address ? '<p style="margin-top:12px;color:' + t.muted + ';font-size:14px">' + address + '</p>' : '';
    return '<section style="padding:60px 0"><div class="container">' + headPart + mapPart + addrPart + '</div></section>';
  }
  if (bt === 'divider') {
    const h = block.height || 40;
    if (variant === 'spacer') return '<div style="height:' + h + 'px"></div>';
    if (variant === 'dots') return '<div style="text-align:center;padding:20px 0;color:' + t.muted + ';letter-spacing:12px;font-size:20px">...</div>';
    return '<div style="margin:0 auto;max-width:120px;height:1px;background:' + t.primary + '40"></div>';
  }
  if (bt === 'announcement-bar') {
    const annVariant = block.variant ?? 'gradient';
    const message = escapeHtml(block.message || '');
    const linkText = escapeHtml((block.linkText || '').trim());
    const rawUrl = block.linkUrl || '';
    const linkUrl = rawUrl.startsWith('/') && !rawUrl.startsWith('//') ? escapeAttr(rawUrl) : sanitizeUrl(rawUrl);
    const bg1 = escapeAttr(block.backgroundColor || t.primary);
    const bg2 = escapeAttr(block.backgroundColor2 || t.secondary);
    const paddingY = typeof block.paddingY === 'number' ? Math.max(4, Math.min(32, block.paddingY)) : 12;
    const customTextColor = escapeAttr(block.textColor || '');
    let bgStyle;
    let color = customTextColor || '#fff';
    if (annVariant === 'gradient') {
      bgStyle = 'background:linear-gradient(135deg,' + bg1 + ',' + bg2 + ')';
    } else if (annVariant === 'minimal') {
      bgStyle = 'background:transparent;border-bottom:1px solid ' + escapeAttr(t.primary) + '20';
      color = customTextColor || escapeAttr(t.text);
    } else {
      bgStyle = 'background:' + bg1;
    }
    const showLink = block.showLink !== false;
    const linkPart = showLink && linkText && rawUrl ? ' <a href="' + linkUrl + '" style="color:inherit;text-decoration:underline;font-weight:600">' + linkText + ' &rarr;</a>' : '';
    return '<div style="' + bgStyle + ';color:' + color + ';text-align:center;padding:' + paddingY + 'px 20px;font-size:13px;font-weight:600">' + message + linkPart + '</div>';
  }
  if (bt === 'whatsapp-button') {
    const phone = block.phoneNumber || '';
    const countryCode = block.countryCode || '+60';
    const msg = block.message || '';
    const phoneDigits = phone.replace(/[^0-9]/g, '');
    const dialDigits = countryCode.replace(/[^0-9]/g, '');
    const fullPhone = phoneDigits.startsWith(dialDigits) ? phoneDigits : dialDigits + phoneDigits;
    const waUrl = 'https://wa.me/' + fullPhone + (msg ? '?text=' + encodeURIComponent(msg) : '');
    const label = block.label || 'Chat on WhatsApp';
    if (variant === 'inline') {
      return '<section style="padding:40px 0;text-align:center"><div class="container"><a href="' + waUrl + '" target="_blank" style="display:inline-flex;align-items:center;gap:8px;padding:14px 32px;background:#25D366;color:#fff;border-radius:12px;font-weight:600;font-size:16px;text-decoration:none">' + label + '</a></div></section>';
    }
    return '<a href="' + waUrl + '" target="_blank" style="position:fixed;bottom:24px;right:24px;z-index:1000;width:56px;height:56px;background:#25D366;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:28px;box-shadow:0 4px 12px rgba(0,0,0,.15);text-decoration:none" title="Chat on WhatsApp">💬</a>';
  }
  let html = '<section style="padding:80px 0"><div class="container">';
  if (headline) {
    html += '<div style="text-align:center;margin-bottom:48px">';
    html += '<h2 style="font-family:\'' + t.fontHeading + '\',sans-serif;font-size:36px;font-weight:700;color:' + t.text + ';margin-bottom:12px">' + headline + '</h2>';
    if (subheadline) html += '<p style="font-size:16px;color:' + t.muted + ';max-width:600px;margin:0 auto">' + subheadline + '</p>';
    html += '</div>';
  }
  if (rawItems.length > 0) {
    const cols = rawItems.length <= 2 ? 2 : rawItems.length <= 4 ? rawItems.length : 3;
    html += '<div style="display:grid;grid-template-columns:repeat(' + cols + ',1fr);gap:24px">';
    for (const item of rawItems) {
      const title = item.title || item.name || item.label || '';
      const desc = item.description || item.content || item.answer || '';
      const icon = item.icon || '';
      const imgUrl = item.imageUrl || '';
      html += '<div style="padding:24px;border-radius:12px;border:1px solid ' + t.text + '10;background:' + t.bg + '">';
      if (imgUrl) html += '<img src="' + imgUrl + '" alt="' + title + '" style="width:100%;height:180px;object-fit:cover;border-radius:8px;margin-bottom:16px">';
      if (icon) html += '<div style="font-size:28px;margin-bottom:12px">' + icon + '</div>';
      if (title) html += '<h3 style="font-weight:600;font-size:16px;margin-bottom:8px;color:' + t.text + '">' + title + '</h3>';
      if (desc) html += '<p style="font-size:14px;color:' + t.muted + ';line-height:1.6">' + desc + '</p>';
      html += '</div>';
    }
    html += '</div>';
  } else if (!headline) {
    const blockLabel = bt.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    html += '<div style="text-align:center;padding:40px;border:2px dashed ' + t.text + '20;border-radius:16px;color:' + t.muted + '">';
    html += '<div style="font-size:32px;margin-bottom:8px">🧩</div>';
    html += '<p style="font-size:14px">' + blockLabel + ' block</p>';
    html += '<p style="font-size:12px;opacity:.6">Click to select, then edit in settings panel</p>';
    html += '</div>';
  }
  html += '</div></section>';
  return html;
}
function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function sanitizeUrl(raw) {
  let val = String(raw || '').trim();
  if (!val || val === '#' || val === 'https:///' || val === 'http:///') return '#';
  if (!/^https?:\/\//i.test(val)) val = `https://${val}`;
  if (/^https?:\/\/\//.test(val)) return '#';
  try {
    const parsed = new URL(val);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '#';
    if (!parsed.hostname || parsed.hostname.length < 2) return '#';
    return escapeAttr(parsed.href);
  } catch {
    return '#';
  }
}
function renderSocialWidget(b, t, site) {
  const normalizedBlock = (0, _config.normalizeSocialWidgetConfig)((0, _siteSettings.mergeSocialWidgetLinksWithSite)(b, site?.socialLinks));
  const links = normalizedBlock.links.filter(item => item?.enabled !== false);
  const isFloating = (normalizedBlock.variant || 'floating') !== 'inline';
  if (links.length === 0) return '';
  const platformMeta = {
    facebook: {
      label: 'Facebook',
      mark: 'f',
      accent: '#2563eb'
    },
    whatsapp: {
      label: 'WhatsApp',
      mark: 'wa',
      accent: '#16a34a'
    },
    instagram: {
      label: 'Instagram',
      mark: 'ig',
      accent: '#db2777'
    },
    linkedin: {
      label: 'LinkedIn',
      mark: 'in',
      accent: '#0284c7'
    },
    youtube: {
      label: 'YouTube',
      mark: '▶',
      accent: '#dc2626'
    }
  };
  const normalizeUrl = (platform, value) => {
    let raw = String(value || '').trim();
    if (!raw) return '#';
    if (!/^https?:\/\//i.test(raw) && platform !== 'whatsapp') {
      raw = `https://${raw}`;
    }
    if (platform === 'whatsapp') {
      const digits = raw.replace(/[^\d]/g, '');
      raw = digits ? `https://wa.me/${digits}` : '#';
    }
    try {
      const parsedUrl = new URL(raw);
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        return '#';
      }
      return escapeAttr(parsedUrl.href);
    } catch (error) {
      console.error('URL parse error:', error);
      return '#';
    }
  };
  return `<section style="${isFloating ? 'position:fixed;right:24px;bottom:24px;z-index:50;' : 'padding:40px 0;'}">
    <div class="${isFloating ? '' : 'container'}" style="${isFloating ? 'display:flex;flex-direction:column;align-items:flex-end;gap:12px;' : ''}">
      ${normalizedBlock.headline ? `<p style="font-size:14px;color:${t.muted};font-weight:600;">${normalizedBlock.headline}</p>` : ''}
      <div style="display:flex;${isFloating ? 'flex-direction:column;' : 'flex-wrap:wrap;'}gap:12px;">
        ${links.map(item => {
    const platform = item.platform || 'social';
    const url = item.url || '#';
    const meta = platformMeta[platform] || {
      label: platform,
      mark: '•',
      accent: t.primary
    };
    return `<a href="${normalizeUrl(platform, url)}" target="_blank" rel="noreferrer" aria-label="${meta.label}"
            style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:16px;border:1px solid ${meta.accent}33;background:linear-gradient(135deg, ${meta.accent}22, ${t.primary}15);box-shadow:0 14px 32px rgba(15,23,42,0.16);">
            <span style="display:inline-flex;width:36px;height:36px;border-radius:999px;align-items:center;justify-content:center;background:rgba(255,255,255,.92);color:${meta.accent};font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:.04em;border:1px solid ${meta.accent}22;">${meta.mark}</span>
            ${isFloating ? '' : `<span style="font-size:14px;font-weight:600;color:${t.text};">${meta.label}</span>`}
          </a>`;
  }).join('')}
      </div>
    </div>
  </section>`;
}
function renderCartWidget(b, t) {
  const isFloating = (b.variant || 'floating') !== 'inline';
  const label = b.label || 'Cart';
  const showLabel = Boolean(b.showLabel);
  return `<section style="${isFloating ? 'position:fixed;left:24px;bottom:24px;z-index:50;' : 'padding:40px 0;'}">
    <div class="${isFloating ? '' : 'container'}">
      <button type="button"
        style="position:relative;display:inline-flex;align-items:center;gap:12px;padding:14px 16px;border-radius:16px;border:1px solid ${t.primary}55;background:linear-gradient(135deg, ${t.primary}, ${t.secondary});color:#fff;font-weight:600;box-shadow:0 16px 32px rgba(2,6,23,0.22);">
        <span style="font-size:18px;">🛒</span>
        ${showLabel ? `<span>${label}</span>` : ''}
        <span style="position:absolute;right:-8px;top:-8px;display:inline-flex;min-width:24px;min-height:24px;padding:0 6px;align-items:center;justify-content:center;border-radius:999px;background:#fff;color:#0f172a;font-size:12px;font-weight:800;">0</span>
      </button>
    </div>
  </section>`;
}
function renderFeatures(b, t) {
  const items = b.features || [];
  const variant = resolveVariant(b.variant);
  const cardBg = `${t.text}05`;
  const cardBorder = `${t.text}08`;
  const header = `<div style="text-align:center;margin-bottom:60px;">
    ${b.sectionLabel ? `<div class="section-label fade-up">${b.sectionLabel}</div>` : ''}
    <h2 class="section-title fade-up fade-up-d1">${b.headline || ''}</h2>
    <p class="section-subtitle fade-up fade-up-d2" style="margin:0 auto;">${b.subheadline || ''}</p>
  </div>`;
  switch (variant) {
    case 'icon-left':
      return `<section class="section">
        <div class="container">
          ${header}
          <div style="display:flex;flex-direction:column;gap:20px;max-width:700px;margin:0 auto;">
            ${items.map((f, i) => `
              <div class="fade-up fade-up-d${Math.min(i + 1, 4)} card-hover" style="display:flex;gap:20px;align-items:flex-start;padding:24px;background:${cardBg};border:1px solid ${cardBorder};border-radius:14px;">
                <div style="flex-shrink:0;width:52px;height:52px;border-radius:14px;background:${t.primary}15;display:flex;align-items:center;justify-content:center;font-size:24px;">${f.icon || '✦'}</div>
                <div>
                  <h3 style="font-size:17px;font-weight:700;margin-bottom:6px;">${f.title}</h3>
                  <p style="font-size:14px;color:${t.muted};line-height:1.7;">${f.description || ''}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
    case 'zigzag':
      return `<section class="section">
        <div class="container">
          ${header}
          <div style="display:flex;flex-direction:column;gap:48px;">
            ${items.map((f, i) => {
        const imgSrc = (0, _images.getAboutImage)(_category);
        const isEven = i % 2 === 0;
        return `
              <div class="fade-up fade-up-d${Math.min(i + 1, 4)}" style="display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;">
                <div style="order:${isEven ? 1 : 2};">
                  <div style="width:44px;height:44px;border-radius:12px;background:${t.primary}15;display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:16px;">${f.icon || '✦'}</div>
                  <h3 style="font-size:22px;font-weight:700;margin-bottom:10px;">${f.title}</h3>
                  <p style="font-size:15px;color:${t.muted};line-height:1.8;">${f.description || ''}</p>
                </div>
                <div style="order:${isEven ? 2 : 1};aspect-ratio:4/3;border-radius:16px;overflow:hidden;">
                  <img src="${imgSrc}" alt="${f.title}" loading="lazy" style="width:100%;height:100%;object-fit:cover;" />
                </div>
              </div>`;
      }).join('')}
          </div>
        </div>
      </section>`;
    case 'list':
      return `<section class="section">
        <div class="container">
          ${header}
          <div style="max-width:640px;margin:0 auto;">
            ${items.map((f, i) => `
              <div class="fade-up fade-up-d${Math.min(i + 1, 4)}" style="padding:20px 0;${i < items.length - 1 ? `border-bottom:1px solid ${t.text}10;` : ''}">
                <h3 style="font-size:17px;font-weight:700;margin-bottom:6px;display:flex;align-items:center;gap:10px;">
                  <span style="color:${t.primary};font-size:20px;">${f.icon || '✦'}</span> ${f.title}
                </h3>
                <p style="font-size:14px;color:${t.muted};line-height:1.7;padding-left:30px;">${f.description || ''}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
    default:
      return `<section class="section">
        <div class="container">
          ${header}
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;">
            ${items.map((f, i) => `
              <div class="fade-up fade-up-d${Math.min(i + 1, 4)} card-hover" style="padding:36px 28px;background:${cardBg};border:1px solid ${cardBorder};border-radius:16px;position:relative;overflow:hidden;">
                <div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,${t.primary},${t.secondary});opacity:0;transition:opacity .3s;"></div>
                <div style="width:52px;height:52px;border-radius:14px;background:${t.primary}15;display:flex;align-items:center;justify-content:center;font-size:24px;margin-bottom:20px;">${f.icon || '✦'}</div>
                <h3 style="font-size:18px;font-weight:700;margin-bottom:10px;">${f.title}</h3>
                <p style="font-size:14px;color:${t.muted};line-height:1.7;">${f.description || ''}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
  }
}
function renderAbout(b, t) {
  const aboutImg = (0, _images.getAboutImage)(_category);
  return `<section class="section" style="background:${t.primary}06;">
    <div class="container" style="display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;">
      <div>
        ${b.sectionLabel ? `<div class="section-label fade-up">${b.sectionLabel}</div>` : ''}
        <h2 class="section-title fade-up fade-up-d1">${b.headline || ''}</h2>
        <p class="fade-up fade-up-d2" style="font-size:16px;color:${t.muted};line-height:1.8;">${b.body || ''}</p>
      </div>
      <div style="aspect-ratio:4/3;border-radius:20px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,.1);" class="hide-mobile">
        <img src="${aboutImg}" alt="About Us" loading="lazy" style="width:100%;height:100%;object-fit:cover;transition:transform .5s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" />
      </div>
    </div>
  </section>`;
}
function renderTestimonials(b, t) {
  const items = b.testimonials || [];
  const variant = resolveVariant(b.variant);
  const header = `<div style="text-align:center;margin-bottom:60px;">
    <h2 class="section-title fade-up">${b.headline || ''}</h2>
  </div>`;
  switch (variant) {
    case 'carousel':
      {
        const first = items[0];
        if (!first) return `<section class="section"><div class="container">${header}</div></section>`;
        const avatar = (0, _images.getTeamAvatar)(_category, 0);
        return `<section class="section">
        <div class="container">
          ${header}
          <div class="fade-up" style="max-width:700px;margin:0 auto;text-align:center;padding:48px 40px;background:${t.text}04;border-radius:20px;border:1px solid ${t.text}08;">
            <div style="font-size:64px;line-height:1;color:${t.primary};margin-bottom:16px;">&ldquo;</div>
            <p style="font-size:20px;line-height:1.8;color:${t.text};font-style:italic;margin-bottom:24px;">${first.quote}</p>
            <div style="display:flex;gap:4px;justify-content:center;margin-bottom:20px;">${'⭐'.repeat(first.rating || 5)}</div>
            <img src="${avatar}" alt="${first.name}" style="width:56px;height:56px;border-radius:50%;object-fit:cover;margin:0 auto 12px;border:3px solid ${t.primary}30;" />
            <div style="font-size:16px;font-weight:700;">${first.name}</div>
            <div style="font-size:13px;color:${t.muted};">${first.title || ''}</div>
            ${items.length > 1 ? `<div style="display:flex;gap:8px;justify-content:center;margin-top:24px;">${items.map((_, i) => `<span style="width:${i === 0 ? 24 : 8}px;height:8px;border-radius:4px;background:${i === 0 ? t.primary : t.text + '20'};display:inline-block;"></span>`).join('')}</div>` : ''}
          </div>
        </div>
      </section>`;
      }
    case 'spotlight':
      {
        const featured = items[0];
        const rest = items.slice(1, 3);
        if (!featured) return `<section class="section"><div class="container">${header}</div></section>`;
        const featAvatar = (0, _images.getTeamAvatar)(_category, 0);
        return `<section class="section">
        <div class="container">
          ${header}
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:stretch;">
            <div class="fade-up card-hover" style="padding:40px;background:${t.primary}08;border:2px solid ${t.primary}20;border-radius:20px;display:flex;flex-direction:column;justify-content:center;">
              <div style="font-size:48px;line-height:1;color:${t.primary};margin-bottom:12px;">&ldquo;</div>
              <p style="font-size:18px;line-height:1.8;color:${t.text};font-style:italic;margin-bottom:24px;">${featured.quote}</p>
              <div style="display:flex;gap:4px;margin-bottom:16px;">${'⭐'.repeat(featured.rating || 5)}</div>
              <div style="display:flex;align-items:center;gap:12px;">
                <img src="${featAvatar}" alt="${featured.name}" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid ${t.primary}30;" />
                <div>
                  <div style="font-size:15px;font-weight:700;">${featured.name}</div>
                  <div style="font-size:13px;color:${t.muted};">${featured.title || ''}</div>
                </div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:24px;">
              ${rest.map((t2, i) => {
          const av = (0, _images.getTeamAvatar)(_category, i + 1);
          return `
                <div class="fade-up fade-up-d${i + 1} card-hover" style="padding:28px;background:${t.text}04;border:1px solid ${t.text}08;border-radius:16px;flex:1;">
                  <p style="font-size:14px;color:${t.muted};line-height:1.7;margin-bottom:16px;font-style:italic;">"${t2.quote}"</p>
                  <div style="display:flex;align-items:center;gap:10px;">
                    <img src="${av}" alt="${t2.name}" style="width:36px;height:36px;border-radius:50%;object-fit:cover;" />
                    <div>
                      <div style="font-size:13px;font-weight:700;">${t2.name}</div>
                      <div style="font-size:11px;color:${t.muted};">${t2.title || ''}</div>
                    </div>
                  </div>
                </div>`;
        }).join('')}
            </div>
          </div>
        </div>
      </section>`;
      }
    default:
      return `<section class="section">
        <div class="container">
          ${header}
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;">
            ${items.map((t2, i) => {
        const avatar = (0, _images.getTeamAvatar)(_category, i);
        return `
              <div class="fade-up fade-up-d${Math.min(i + 1, 3)} card-hover" style="padding:32px;background:${t.text}04;border:1px solid ${t.text}08;border-radius:16px;">
                <div style="display:flex;gap:4px;margin-bottom:16px;">${'⭐'.repeat(t2.rating || 5)}</div>
                <p style="font-size:15px;color:${t.muted};line-height:1.7;margin-bottom:20px;font-style:italic;">"${t2.quote}"</p>
                <div style="display:flex;align-items:center;gap:12px;">
                  <img src="${avatar}" alt="${t2.name}" style="width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid ${t.primary}30;" />
                  <div>
                    <div style="font-size:14px;font-weight:700;">${t2.name}</div>
                    <div style="font-size:12px;color:${t.muted};">${t2.title || ''}</div>
                  </div>
                </div>
              </div>`;
      }).join('')}
          </div>
        </div>
      </section>`;
  }
}
function renderStats(b, t) {
  const items = b.stats || [];
  return `<section style="padding:60px 0;background:linear-gradient(135deg,${t.primary}08,${t.secondary}05);">
    <div class="container">
      ${b.headline ? `<h2 style="text-align:center;font-size:24px;font-weight:700;margin-bottom:40px;" class="fade-up">${b.headline}</h2>` : ''}
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:24px;text-align:center;">
        ${items.map((s, i) => `
          <div class="fade-up fade-up-d${Math.min(i + 1, 4)}" style="animation:countUp .6s ease both;animation-delay:${i * .15}s;">
            <div style="font-size:clamp(28px,4vw,40px);font-weight:800;color:${t.primary};margin-bottom:4px;">${s.value}</div>
            <div style="font-size:13px;color:${t.muted};font-weight:500;">${s.label}</div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>`;
}
function renderPricing(b, t) {
  const plans = b.plans || [];
  const variant = resolveVariant(b.variant);
  const header = `<div style="text-align:center;margin-bottom:60px;">
    <h2 class="section-title fade-up">${b.headline || ''}</h2>
    <p class="section-subtitle fade-up fade-up-d1" style="margin:0 auto;">${b.subheadline || ''}</p>
  </div>`;
  switch (variant) {
    case 'table':
      {
        const allFeatures = [];
        plans.forEach(p => {
          (p.features || []).forEach(f => {
            const txt = typeof f === 'string' ? f : f.text || '';
            if (txt && !allFeatures.includes(txt)) allFeatures.push(txt);
          });
        });
        return `<section class="section">
        <div class="container">
          ${header}
          <div class="fade-up" style="overflow-x:auto;max-width:900px;margin:0 auto;">
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              <thead>
                <tr>
                  <th style="text-align:left;padding:16px;border-bottom:2px solid ${t.primary};color:${t.muted};font-size:13px;">Features</th>
                  ${plans.map(p => `<th style="text-align:center;padding:16px;border-bottom:2px solid ${p.isPopular ? t.primary : t.text + '15'};${p.isPopular ? `background:${t.primary}08;` : ''}">
                    <div style="font-size:16px;font-weight:700;margin-bottom:4px;">${p.name}</div>
                    <div style="font-size:24px;font-weight:800;color:${t.primary};">${p.price}</div>
                  </th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${allFeatures.map((feat, i) => `
                  <tr style="background:${i % 2 === 0 ? 'transparent' : t.text + '03'};">
                    <td style="padding:12px 16px;border-bottom:1px solid ${t.text}08;color:${t.muted};">${feat}</td>
                    ${plans.map(p => {
          const has = (p.features || []).some(f => (typeof f === 'string' ? f : f.text || '') === feat);
          return `<td style="text-align:center;padding:12px 16px;border-bottom:1px solid ${t.text}08;${p.isPopular ? `background:${t.primary}08;` : ''}"><span style="color:${has ? t.primary : t.text + '20'};font-size:16px;">${has ? '✓' : '—'}</span></td>`;
        }).join('')}
                  </tr>
                `).join('')}
              </tbody>
              <tfoot>
                <tr>
                  <td style="padding:16px;"></td>
                  ${plans.map(p => `<td style="text-align:center;padding:16px;${p.isPopular ? `background:${t.primary}08;` : ''}"><a href="${p.ctaUrl || '#'}" class="${p.isPopular ? 'btn-primary' : 'btn-outline'}" style="display:inline-block;">${p.ctaLabel || 'Choose Plan'}</a></td>`).join('')}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>`;
      }
    case 'horizontal':
      return `<section class="section">
        <div class="container">
          ${header}
          <div style="display:flex;gap:16px;overflow-x:auto;max-width:1000px;margin:0 auto;">
            ${plans.map((p, i) => `
              <div class="fade-up fade-up-d${Math.min(i + 1, 3)} card-hover" style="flex:1;min-width:200px;padding:28px 20px;border-radius:16px;border:${p.isPopular ? `2px solid ${t.primary}` : `1px solid ${t.text}10`};background:${p.isPopular ? `${t.primary}06` : `${t.text}02`};text-align:center;">
                ${p.isPopular ? `<div style="display:inline-block;padding:3px 12px;background:${t.primary};color:#fff;border-radius:100px;font-size:10px;font-weight:700;margin-bottom:10px;">POPULAR</div>` : ''}
                <h3 style="font-size:15px;font-weight:700;margin-bottom:8px;">${p.name}</h3>
                <div style="font-size:28px;font-weight:800;color:${t.primary};margin-bottom:8px;">${p.price}</div>
                <p style="font-size:12px;color:${t.muted};margin-bottom:16px;">${p.description || ''}</p>
                <ul style="list-style:none;margin-bottom:20px;text-align:left;">
                  ${(p.features || []).map(f => `<li style="padding:5px 0;font-size:13px;color:${t.muted};display:flex;align-items:center;gap:6px;"><span style="color:${t.primary};font-size:12px;">✓</span> ${typeof f === 'string' ? f : f.text || ''}</li>`).join('')}
                </ul>
                <a href="${p.ctaUrl || '#'}" class="${p.isPopular ? 'btn-primary' : 'btn-outline'}" style="display:block;text-align:center;width:100%;font-size:13px;">${p.ctaLabel || 'Choose Plan'}</a>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
    default:
      return `<section class="section">
        <div class="container">
          ${header}
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px;max-width:900px;margin:0 auto;">
            ${plans.map((p, i) => `
              <div class="fade-up fade-up-d${Math.min(i + 1, 3)} card-hover" style="padding:36px 28px;border-radius:20px;border:${p.isPopular ? `2px solid ${t.primary}` : `1px solid ${t.text}10`};background:${p.isPopular ? `${t.primary}08` : `${t.text}03`};position:relative;${p.isPopular ? `box-shadow:0 20px 40px ${t.primary}15;transform:scale(1.03);` : ''}">
                ${p.isPopular ? `<div style="position:absolute;top:-12px;left:50%;transform:translateX(-50%);padding:4px 16px;background:${t.primary};color:#fff;border-radius:100px;font-size:11px;font-weight:700;">POPULAR</div>` : ''}
                <h3 style="font-size:18px;font-weight:700;margin-bottom:4px;">${p.name}</h3>
                <p style="font-size:13px;color:${t.muted};margin-bottom:16px;">${p.description || ''}</p>
                <div style="font-size:32px;font-weight:800;color:${t.primary};margin-bottom:24px;">${p.price}</div>
                <ul style="list-style:none;margin-bottom:28px;">
                  ${(p.features || []).map(f => `<li style="padding:8px 0;font-size:14px;color:${t.muted};border-bottom:1px solid ${t.text}06;display:flex;align-items:center;gap:8px;"><span style="color:${t.primary};">✓</span> ${typeof f === 'string' ? f : f.text || ''}</li>`).join('')}
                </ul>
                <a href="${p.ctaUrl || '#'}" class="${p.isPopular ? 'btn-primary' : 'btn-outline'}" style="display:block;text-align:center;width:100%;">${p.ctaLabel || 'Choose Plan'}</a>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
  }
}
function renderFaq(b, t) {
  const items = b.faqs || [];
  const variant = resolveVariant(b.variant);
  switch (variant) {
    case 'grid':
      return `<section class="section">
        <div class="container">
          <h2 class="section-title fade-up" style="text-align:center;margin-bottom:48px;">${b.headline || ''}</h2>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:20px;max-width:900px;margin:0 auto;">
            ${items.map((f, i) => `
              <div class="fade-up fade-up-d${Math.min(i + 1, 4)} card-hover" style="padding:24px;background:${t.text}04;border:1px solid ${t.text}08;border-radius:14px;">
                <h3 style="font-size:15px;font-weight:700;margin-bottom:10px;color:${t.text};">${f.question}</h3>
                <p style="font-size:14px;color:${t.muted};line-height:1.7;">${f.answer}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
    default:
      return `<section class="section">
        <div class="container" style="max-width:700px;">
          <h2 class="section-title fade-up" style="text-align:center;margin-bottom:48px;">${b.headline || ''}</h2>
          ${items.map((f, i) => `
            <div class="fade-up fade-up-d${Math.min(i + 1, 3)}" style="border-bottom:1px solid ${t.text}10;padding:24px 0;">
              <h3 style="font-size:16px;font-weight:600;margin-bottom:10px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;">${f.question} <span style="color:${t.primary};font-size:20px;">+</span></h3>
              <p style="font-size:14px;color:${t.muted};line-height:1.7;">${f.answer}</p>
            </div>
          `).join('')}
        </div>
      </section>`;
  }
}
function renderGallery(b, t) {
  const variant = resolveVariant(b.variant);
  const header = `<h2 class="section-title fade-up" style="text-align:center;margin-bottom:48px;">${b.headline || ''}</h2>`;
  switch (variant) {
    case 'masonry':
      {
        const galleryImages = (0, _images.getGalleryImages)(_category, 6);
        return `<section class="section">
        <div class="container">
          ${header}
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;grid-auto-rows:180px;">
            ${galleryImages.map((imgUrl, i) => {
          const tall = i === 0 || i % 3 === 0;
          return `
              <div class="fade-up fade-up-d${Math.min(i + 1, 4)}" style="${tall ? 'grid-row:span 2;' : ''}border-radius:12px;overflow:hidden;position:relative;cursor:pointer;">
                <img src="${imgUrl}" alt="Gallery ${i + 1}" loading="lazy" style="width:100%;height:100%;object-fit:cover;transition:transform .5s;" onmouseover="this.style.transform='scale(1.08)'" onmouseout="this.style.transform='scale(1)'" />
                <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 60%,rgba(0,0,0,.3));opacity:0;transition:opacity .3s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0'"></div>
              </div>`;
        }).join('')}
          </div>
        </div>
      </section>`;
      }
    case 'two-col':
      {
        const galleryImages = (0, _images.getGalleryImages)(_category, 2);
        return `<section class="section">
        <div class="container">
          ${header}
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
            ${galleryImages.map((imgUrl, i) => `
              <div class="fade-up fade-up-d${i + 1}" style="aspect-ratio:3/2;border-radius:16px;overflow:hidden;position:relative;cursor:pointer;">
                <img src="${imgUrl}" alt="Gallery ${i + 1}" loading="lazy" style="width:100%;height:100%;object-fit:cover;transition:transform .5s;" onmouseover="this.style.transform='scale(1.08)'" onmouseout="this.style.transform='scale(1)'" />
                <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 60%,rgba(0,0,0,.25));opacity:0;transition:opacity .3s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0'"></div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
      }
    default:
      {
        const galleryImages = (0, _images.getGalleryImages)(_category, 6);
        return `<section class="section">
        <div class="container">
          ${header}
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">
            ${galleryImages.map((imgUrl, i) => `
              <div class="fade-up fade-up-d${Math.min(i + 1, 4)}" style="aspect-ratio:${i % 3 === 0 ? '4/3' : '1/1'};border-radius:12px;overflow:hidden;position:relative;cursor:pointer;">
                <img src="${imgUrl}" alt="Gallery ${i + 1}" loading="lazy" style="width:100%;height:100%;object-fit:cover;transition:transform .5s;" onmouseover="this.style.transform='scale(1.08)'" onmouseout="this.style.transform='scale(1)'" />
                <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 60%,rgba(0,0,0,.3));opacity:0;transition:opacity .3s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0'"></div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
      }
  }
}
function renderTeam(b, t) {
  const members = b.members || [];
  const variant = resolveVariant(b.variant);
  const header = `<h2 class="section-title fade-up" style="text-align:center;margin-bottom:48px;">${b.headline || ''}</h2>`;
  switch (variant) {
    case 'cards':
      return `<section class="section" style="background:${t.primary}04;">
        <div class="container">
          ${header}
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;max-width:900px;margin:0 auto;">
            ${members.map((m, i) => {
        const avatar = (0, _images.getTeamAvatar)(_category, i);
        return `
              <div class="fade-up fade-up-d${Math.min(i + 1, 3)} card-hover" style="background:${t.bg};border:1px solid ${t.text}10;border-radius:16px;overflow:hidden;">
                <div style="aspect-ratio:4/3;overflow:hidden;">
                  <img src="${avatar}" alt="${m.name}" style="width:100%;height:100%;object-fit:cover;transition:transform .5s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" />
                </div>
                <div style="padding:20px;">
                  <h3 style="font-size:16px;font-weight:700;margin-bottom:4px;">${m.name}</h3>
                  <p style="font-size:13px;color:${t.muted};">${m.role || ''}</p>
                </div>
              </div>`;
      }).join('')}
          </div>
        </div>
      </section>`;
    default:
      return `<section class="section" style="background:${t.primary}04;">
        <div class="container">
          ${header}
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;max-width:800px;margin:0 auto;">
            ${members.map((m, i) => {
        const avatar = (0, _images.getTeamAvatar)(_category, i);
        return `
              <div class="fade-up fade-up-d${Math.min(i + 1, 3)} card-hover" style="text-align:center;padding:32px 20px;background:${t.text}04;border-radius:16px;border:1px solid ${t.text}06;">
                <img src="${avatar}" alt="${m.name}" style="width:80px;height:80px;border-radius:50%;object-fit:cover;margin:0 auto 16px;border:3px solid ${t.primary}25;" />
                <h3 style="font-size:16px;font-weight:700;margin-bottom:4px;">${m.name}</h3>
                <p style="font-size:13px;color:${t.muted};">${m.role || ''}</p>
              </div>`;
      }).join('')}
          </div>
        </div>
      </section>`;
  }
}
function renderCta(b, t) {
  const variant = resolveVariant(b.variant);
  switch (variant) {
    case 'banner':
      return `<section style="padding:0;">
        <div class="fade-up" style="background:linear-gradient(135deg,${t.primary},${t.secondary});padding:40px 0;">
          <div class="container" style="display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;">
            <div style="flex:1;min-width:200px;">
              <h2 style="font-size:clamp(20px,2.5vw,28px);font-weight:800;color:#fff;margin-bottom:8px;">${b.headline || ''}</h2>
              <p style="font-size:15px;color:rgba(255,255,255,.8);">${b.subheadline || ''}</p>
            </div>
            <a href="${b.ctaUrl || '#'}" class="btn-primary" style="flex-shrink:0;display:inline-flex;padding:14px 36px;background:#fff;color:${t.primary};border-radius:12px;font-weight:700;font-size:15px;box-shadow:0 8px 24px rgba(0,0,0,.15);">${b.ctaLabel || 'Get Started'}</a>
          </div>
        </div>
      </section>`;
    default:
      {
        const img = (0, _images.getAboutImage)(_category);
        return `<section style="padding:80px 0;">
        <div class="container">
          <div class="fade-up" style="text-align:center;padding:64px 40px;border-radius:24px;position:relative;overflow:hidden;">
            <img src="${img}" alt="CTA Background" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" />
            <div style="position:absolute;inset:0;background:linear-gradient(135deg,${t.primary}e6,${t.secondary}cc);"></div>
            <h2 style="font-size:clamp(24px,3vw,36px);font-weight:800;color:#fff;margin-bottom:12px;position:relative;z-index:1;">${b.headline || ''}</h2>
            <p style="font-size:16px;color:rgba(255,255,255,.85);margin-bottom:32px;position:relative;z-index:1;">${b.subheadline || ''}</p>
            <a href="${b.ctaUrl || '#'}" style="display:inline-flex;padding:14px 36px;background:#fff;color:${t.primary};border-radius:12px;font-weight:700;font-size:15px;position:relative;z-index:1;transition:all .2s;box-shadow:0 8px 24px rgba(0,0,0,.2);">${b.ctaLabel || 'Get Started'}</a>
          </div>
        </div>
      </section>`;
      }
  }
}
function renderContact(b, t, site) {
  const mergedBlock = (0, _siteSettings.mergeContactInfoWithSite)(b, site?.contactInfo);
  return `<section class="section">
    <div class="container" style="display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start;">
      <div>
        <h2 class="section-title fade-up">${mergedBlock.headline || ''}</h2>
        <p class="fade-up fade-up-d1" style="font-size:15px;color:${t.muted};margin-bottom:32px;">${mergedBlock.subtext || ''}</p>
        <div style="display:flex;flex-direction:column;gap:20px;">
          ${[{
    icon: '📧',
    label: 'Email',
    value: mergedBlock.email
  }, {
    icon: '📞',
    label: 'Phone',
    value: mergedBlock.phone
  }, {
    icon: '📍',
    label: 'Address',
    value: mergedBlock.address
  }].filter(c => c.value).map((c, i) => `
            <div class="fade-up fade-up-d${i + 2} card-hover" style="display:flex;align-items:center;gap:16px;padding:16px;background:${t.text}04;border-radius:12px;border:1px solid ${t.text}06;">
              <div style="width:44px;height:44px;border-radius:10px;background:${t.primary}12;display:flex;align-items:center;justify-content:center;font-size:20px;">${c.icon}</div>
              <div><div style="font-size:12px;color:${t.muted};margin-bottom:2px;">${c.label}</div><div style="font-size:14px;font-weight:600;">${c.value}</div></div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="fade-up fade-up-d2" style="padding:32px;background:${t.text}04;border:1px solid ${t.text}08;border-radius:20px;">
        ${(mergedBlock.formFields || []).map(f => `
          <div style="margin-bottom:16px;">
            <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">${f.label}</label>
            ${f.fieldType === 'textarea' ? `<textarea placeholder="${f.placeholder || ''}" style="width:100%;padding:12px;border:1px solid ${t.text}12;border-radius:10px;background:transparent;color:${t.text};font-size:14px;resize:vertical;min-height:80px;font-family:inherit;"></textarea>` : `<input type="${f.fieldType || 'text'}" placeholder="${f.placeholder || ''}" style="width:100%;padding:12px;border:1px solid ${t.text}12;border-radius:10px;background:transparent;color:${t.text};font-size:14px;" />`}
          </div>
        `).join('')}
        <button class="btn-primary" style="width:100%;">Send Message</button>
      </div>
    </div>
  </section>`;
}
function renderFooter(b, t, site) {
  const mergedBlock = (0, _siteSettings.mergeFooterSocialsWithSite)(b, site);
  const cols = mergedBlock.columns || [];
  return `<footer style="padding:60px 0 30px;background:${t.text}04;border-top:1px solid ${t.text}08;">
    <div class="container">
      <div style="display:grid;grid-template-columns:2fr ${cols.map(() => '1fr').join(' ')};gap:40px;margin-bottom:40px;">
        <div>
          <div style="font-family:'${t.fontHeading}',serif;font-size:22px;font-weight:700;margin-bottom:12px;color:${t.primary};">${mergedBlock.logoText || ''}</div>
          <p style="font-size:14px;color:${t.muted};max-width:280px;line-height:1.7;">${mergedBlock.tagline || ''}</p>
          ${mergedBlock.socials && mergedBlock.socials.length > 0 ? `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px;">${mergedBlock.socials.map(social => `<a href="${sanitizeUrl(social.url)}" target="_blank" rel="noreferrer" style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;background:${t.primary}10;border:1px solid ${t.primary}15;color:${t.primary};font-size:12px;font-weight:800;text-transform:uppercase;">${(social.platform || '•').slice(0, 2)}</a>`).join('')}</div>` : ''}
        </div>
        ${cols.map(c => `
          <div>
            <h4 style="font-size:14px;font-weight:700;margin-bottom:16px;">${c.title}</h4>
            ${(c.links || []).map(l => `<div style="margin-bottom:10px;"><a href="${sanitizeUrl(l.url)}" style="font-size:13px;color:${t.muted};transition:color .2s;">${l.label}</a></div>`).join('')}
          </div>
        `).join('')}
      </div>
      <div style="border-top:1px solid ${t.text}08;padding-top:20px;text-align:center;">
        <p style="font-size:12px;color:${t.muted};">${mergedBlock.copyrightText || ''}</p>
      </div>
    </div>
  </footer>`;
}
  };
  defs['./index'] = function (require, exports, module) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "THEMES", {
  enumerable: true,
  get: function () {
    return _styles.THEMES;
  }
});
Object.defineProperty(exports, "baseCSS", {
  enumerable: true,
  get: function () {
    return _styles.baseCSS;
  }
});
Object.defineProperty(exports, "getGoogleFontsLink", {
  enumerable: true,
  get: function () {
    return _styles.getGoogleFontsLink;
  }
});
Object.defineProperty(exports, "renderHero", {
  enumerable: true,
  get: function () {
    return _hero.renderHero;
  }
});
Object.defineProperty(exports, "renderNav", {
  enumerable: true,
  get: function () {
    return _nav.renderNav;
  }
});
Object.defineProperty(exports, "renderSections", {
  enumerable: true,
  get: function () {
    return _sections.renderSections;
  }
});
var _nav = require("./nav");
var _hero = require("./hero");
var _sections = require("./sections");
var _styles = require("./styles");
  };
  defs['htmlBuilder'] = function (require, exports, module) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.buildFullHTML = buildFullHTML;
var _index = require("./index");
var _hero = require("./hero");
var _sections = require("./sections");
function buildFullHTML(blocks, theme, category, meta, heroImageIndex) {
  const cat = category || 'business';
  const defaultTheme = _index.THEMES[cat] || _index.THEMES.business;
  const t = {
    primary: theme?.primary || defaultTheme.primary,
    secondary: theme?.secondary || defaultTheme.secondary,
    bg: theme?.bg || defaultTheme.bg,
    text: theme?.text || defaultTheme.text,
    muted: theme?.muted || defaultTheme.muted,
    accent: theme?.accent || defaultTheme.accent,
    fontHeading: theme?.fontHeading || defaultTheme.fontHeading,
    fontBody: theme?.fontBody || defaultTheme.fontBody,
    navStyle: theme?.navStyle || defaultTheme.navStyle,
    heroStyle: theme?.heroStyle || defaultTheme.heroStyle
  };
  const heroBlock = blocks.find(b => b.blockType === 'hero');
  const navBlock = blocks.find(b => b.blockType === 'navigation');
  const siteName = meta?.name || navBlock?.logoText || 'Website';
  const siteDesc = meta?.description || heroBlock?.subheadline || `${siteName} — Professional website`;
  const lang = meta?.lang || 'en';
  (0, _hero.setHeroCategory)(cat);
  (0, _hero.setHeroImageIndex)(heroImageIndex ?? 0);
  (0, _sections.setSectionCategory)(cat);
  blocks.filter(b => b.blockType === 'navigation').forEach(b => {
    if (Array.isArray(b.links)) {
      b.links.forEach(l => {
        l.url = '#';
      });
    }
    if (b.ctaButton) {
      b.ctaButton.url = '#';
    }
  });
  const navHtml = blocks.filter(b => b.blockType === 'navigation').map(b => (0, _index.renderNav)(b, t)).join('\n');
  blocks.filter(b => ['hero', 'cta'].includes(b.blockType)).forEach(b => {
    if (Array.isArray(b.ctaButtons)) {
      b.ctaButtons.forEach(c => {
        if (c.url && !c.url.startsWith('http')) c.url = '#';
      });
    }
    if (b.ctaUrl && !b.ctaUrl.startsWith('http')) b.ctaUrl = '#';
  });
  const heroHtml = blocks.filter(b => b.blockType === 'hero').map(b => (0, _index.renderHero)(b, t, cat)).join('\n');
  blocks.filter(b => b.blockType === 'footer').forEach(b => {
    if (Array.isArray(b.columns)) {
      b.columns.forEach(col => {
        if (Array.isArray(col.links)) {
          col.links.forEach(l => {
            if (l.url && !l.url.startsWith('http') && !l.url.startsWith('mailto')) l.url = '#';
          });
        }
      });
    }
  });
  const footerHtml = blocks.filter(b => b.blockType === 'footer').map(b => (0, _index.renderSections)(b, t, cat)).join('\n');
  const mainHtml = blocks.filter(b => !['navigation', 'hero', 'footer'].includes(b.blockType)).map(b => (0, _index.renderSections)(b, t, cat)).join('\n');
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${siteName}</title>
  <meta name="description" content="${siteDesc.substring(0, 160)}">
  <meta property="og:title" content="${siteName}">
  <meta property="og:description" content="${siteDesc.substring(0, 160)}">
  <meta property="og:type" content="website">
  <meta name="robots" content="index, follow">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="${(0, _index.getGoogleFontsLink)(t)}" rel="stylesheet">
  <style>${(0, _index.baseCSS)(t)}</style>
  <script type="application/ld+json">
  ${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": siteName,
    "description": siteDesc.substring(0, 160)
  })}
  </script>
</head>
<body>
  <header role="banner">${navHtml}</header>
  <main role="main">
    ${heroHtml}
    ${mainHtml}
  </main>
  ${footerHtml}
</body>
</html>`;
}
  };
  const hb = req('htmlBuilder'), idx = req('./index'), img = req('./images'), opt = (n) => { try { return req(n); } catch (e) { return {}; } }, hro = opt('./hero'), sec = opt('./sections'), noop = () => {};
  window.PWTemplatePreview = { buildFullHTML: hb.buildFullHTML, THEMES: idx.THEMES, getHeroImage: img.getHeroImage, renderNav: idx.renderNav, renderHero: idx.renderHero, renderSections: idx.renderSections, baseCSS: idx.baseCSS, fontsLink: idx.getGoogleFontsLink, setHeroCategory: hro.setHeroCategory || noop, setHeroImageIndex: hro.setHeroImageIndex || noop, setSectionCategory: sec.setSectionCategory || noop };
})();
