import React from 'react';
/** 36×20 toggle; on = orange track. Use with a label + one-line description. */
export function Switch({ checked, onChange, label, description, disabled }) {
  const sw = <button type="button" role="switch" aria-checked={!!checked} aria-label={label} disabled={disabled} onClick={() => onChange && onChange(!checked)}
    style={{ width: 36, height: 20, flex: 'none', padding: 2, border: 0, borderRadius: 99, boxSizing: 'border-box', display: 'flex', justifyContent: checked ? 'flex-end' : 'flex-start', background: checked ? 'var(--acc)' : 'var(--track)', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, transition: 'background .15s ease' }}>
    <span style={{ width: 16, height: 16, borderRadius: 99, background: '#FFFFFF', boxShadow: '0 1px 2px rgba(16,24,40,.2)' }} /></button>;
  if (!description) return sw;
  return <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ flex: 1, minWidth: 0 }}><span style={{ display: 'block', fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>{label}</span><span style={{ display: 'block', marginTop: 1, fontSize: 12, lineHeight: 1.4, color: 'var(--muted)' }}>{description}</span></span>{sw}</div>;
}
