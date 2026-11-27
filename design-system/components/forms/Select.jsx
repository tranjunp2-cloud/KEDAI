import React from 'react';
/** Native select styled like TextField, chevron on the right. */
export function Select({ label, value, onChange, options, error }) {
  const [focus, setFocus] = React.useState(false);
  return <label style={{ display: 'grid', gap: 6, minWidth: 0 }}>
    {label ? <span style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text)' }}>{label}</span> : null}
    <span style={{ position: 'relative', display: 'block' }}>
      <select value={value} onChange={(e) => onChange && onChange(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} style={{ ...{ width: '100%', boxSizing: 'border-box', height: 40, padding: '0 12px', border: '1px solid ' + (error ? 'var(--bad)' : focus ? 'var(--acc)' : 'var(--line)'), borderRadius: 8, background: 'var(--input)', color: 'var(--text)', fontFamily: 'inherit', fontSize: 13.5, outline: 'none', boxShadow: focus ? 'var(--ring-focus)' : 'none' }, appearance: 'none', paddingRight: 36, cursor: 'pointer' }}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <span aria-hidden="true" style={{ position: 'absolute', right: 12, top: '50%', width: 14, height: 14, transform: 'translateY(-50%)', backgroundColor: 'var(--muted)', WebkitMask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/chevron-down.svg) center / contain no-repeat', mask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/chevron-down.svg) center / contain no-repeat', pointerEvents: 'none' }} />
    </span>
    {error ? <span style={{ fontSize: 12, color: 'var(--bad)' }}>{error}</span> : null}
  </label>;
}
