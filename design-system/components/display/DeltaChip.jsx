import React from 'react';
/** Change vs the previous period: green up / red down, trend icon + value. */
export function DeltaChip({ value, up }) {
  const good = up !== false;
  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, height: 20, padding: '0 7px', borderRadius: 99, background: good ? 'var(--ok-tint)' : 'var(--bad-tint)', color: good ? 'var(--ok)' : 'var(--bad)', fontSize: 11.5, fontWeight: 700, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
    <span style={{ width: 12, height: 12, backgroundColor: 'currentColor', WebkitMask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + (good ? 'trending-up' : 'trending-down') + '.svg) center / contain no-repeat', mask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + (good ? 'trending-up' : 'trending-down') + '.svg) center / contain no-repeat' }} />{value}</span>;
}
