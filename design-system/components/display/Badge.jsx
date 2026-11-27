import React from 'react';
const T = { neutral: ['var(--surface2)', 'var(--text2)'], accent: ['rgba(255,95,0,.12)', 'var(--acc-text)'], ok: ['var(--ok-tint)', 'var(--ok)'], warn: ['var(--warn-tint)', 'var(--warn)'], bad: ['var(--bad-tint)', 'var(--bad)'], info: ['var(--info-tint)', 'var(--info)'], vip: ['var(--vip-tint)', 'var(--vip)'], count: ['var(--acc)', '#FFFFFF'] };
/** Pill for status, tags and counts. 18px high, 11px semibold. */
export function Badge({ tone = 'neutral', dot, icon, children }) {
  const [bg, fg] = T[tone] || T.neutral;
  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, minWidth: tone === 'count' ? 18 : undefined, height: 18, padding: tone === 'count' ? '0 5px' : '0 8px', boxSizing: 'border-box', justifyContent: 'center', borderRadius: 99, background: bg, color: fg, fontSize: 11, fontWeight: 600, lineHeight: '18px', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
    {dot ? <span style={{ width: 6, height: 6, borderRadius: 99, background: 'currentColor' }} /> : null}{icon ? <span style={{ width: 12, height: 12, backgroundColor: 'currentColor', WebkitMask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + icon + '.svg) center / contain no-repeat', mask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + icon + '.svg) center / contain no-repeat' }} /> : null}{children}</span>;
}
