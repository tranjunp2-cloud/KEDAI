import React from 'react';
/** Period / view switch (Today · 7 days · 30 days). Selected segment is a raised white chip. */
export function SegmentedControl({ options, value, onChange, label }) {
  return <div role="group" aria-label={label} style={{ display: 'inline-flex', gap: 2, padding: 3, borderRadius: 10, border: '1px solid var(--line)', background: 'var(--surface2)' }}>
    {options.map((o) => { const on = o.value === value; return <button key={o.value} type="button" aria-pressed={on} onClick={() => onChange && onChange(o.value)}
      style={{ height: 30, padding: '0 12px', border: 0, borderRadius: 8, background: on ? 'var(--surface)' : 'transparent', color: on ? 'var(--text)' : 'var(--muted)', fontFamily: 'inherit', fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', cursor: 'pointer', boxShadow: on ? '0 1px 2px rgba(16,24,40,.08), 0 0 0 1px var(--line)' : 'none' }}>{o.label}</button>; })}
  </div>;
}
