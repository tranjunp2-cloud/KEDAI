import React from 'react';
/** 16px checkbox for row selection and multi-pick lists. */
export function Checkbox({ checked, indeterminate, onChange, label }) {
  const on = checked || indeterminate;
  return <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, color: 'var(--text)' }}>
    <button type="button" role="checkbox" aria-checked={indeterminate ? 'mixed' : !!checked} aria-label={label ? undefined : 'Select'} onClick={() => onChange && onChange(!checked)}
      style={{ width: 16, height: 16, flex: 'none', display: 'grid', placeItems: 'center', padding: 0, border: '1px solid ' + (on ? 'var(--acc)' : 'var(--track)'), borderRadius: 4, background: on ? 'var(--acc)' : 'var(--input)', color: '#FFFFFF', cursor: 'pointer' }}>
      {on ? <span style={{ width: 12, height: 12, backgroundColor: 'currentColor', WebkitMask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + (indeterminate ? 'minus' : 'check') + '.svg) center / contain no-repeat', mask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + (indeterminate ? 'minus' : 'check') + '.svg) center / contain no-repeat' }} /> : null}
    </button>{label}</label>;
}
