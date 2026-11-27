import React from 'react';
const C = { web: ['Website', 'var(--ch-web)'], shopee: ['Shopee', 'var(--ch-shopee)'], lazada: ['Lazada', 'var(--ch-lazada)'], tiktok: ['TikTok Shop', 'var(--ch-tiktok)'], wa: ['WhatsApp', 'var(--ch-wa)'] };
/** Sales-channel marker: coloured dot + name (or logo when logo is set). */
export function ChannelDot({ channel, label, logo, size = 8 }) {
  const [name, c] = C[channel] || [channel, 'var(--muted)'];
  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap' }}>
    {logo ? <img src={logo} alt="" style={{ width: 16, height: 16, objectFit: 'contain' }} /> : <span style={{ width: size, height: size, borderRadius: 99, background: c }} />}{label === false ? null : label || name}</span>;
}
