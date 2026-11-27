import React from 'react';
/** Stacked share bar (Channel revenue): one segment per channel, 2px white gaps, radius 99. */
export function ChannelBar({ parts, height = 10 }) {
  const tot = parts.reduce((a, p) => a + p.value, 0) || 1;
  return <div role="img" aria-label={parts.map((p) => p.label + ' ' + Math.round((p.value / tot) * 100) + '%').join(', ')} style={{ display: 'flex', gap: 2, height, borderRadius: 99, overflow: 'hidden', background: 'var(--surface2)' }}>
    {parts.map((p) => <span key={p.label} style={{ flex: p.value + ' 1 0', background: p.color }} />)}
  </div>;
}
