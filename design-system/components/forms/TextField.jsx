import React from 'react';
/** Labelled 40px input. Label 12.5/500 above, hint or error 12px below. */
export function TextField({ label, value, onChange, placeholder, hint, error, type = 'text', prefix }) {
  const [focus, setFocus] = React.useState(false);
  return <label style={{ display: 'grid', gap: 6, minWidth: 0 }}>
    {label ? <span style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text)' }}>{label}</span> : null}
    <span style={{ position: 'relative', display: 'block' }}>{prefix ? <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 13.5, color: 'var(--muted)' }}>{prefix}</span> : null}
      <input type={type} value={value} placeholder={placeholder} onChange={(e) => onChange && onChange(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} aria-invalid={!!error || undefined} style={{ ...{ width: '100%', boxSizing: 'border-box', height: 40, padding: '0 12px', border: '1px solid ' + (error ? 'var(--bad)' : focus ? 'var(--acc)' : 'var(--line)'), borderRadius: 8, background: 'var(--input)', color: 'var(--text)', fontFamily: 'inherit', fontSize: 13.5, outline: 'none', boxShadow: focus ? 'var(--ring-focus)' : 'none' }, paddingLeft: prefix ? 40 : 12 }} /></span>
    {error ? <span style={{ fontSize: 12, color: 'var(--bad)' }}>{error}</span> : hint ? <span style={{ fontSize: 12, color: 'var(--muted)' }}>{hint}</span> : null}
  </label>;
}
