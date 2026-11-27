import React from 'react';
/** Underline tabs with optional count (Orders work tabs, Notifications). 2px orange underline on the active tab. */
export function Tabs({ tabs, value, onChange }) {
  return <div role="tablist" style={{ display: 'flex', gap: 24, borderBottom: '1px solid var(--line)', overflowX: 'auto', overflowY: 'hidden', scrollbarWidth: 'none' }}>
    {tabs.map((t) => { const on = t.value === value; return <button key={t.value} type="button" role="tab" aria-selected={on} onClick={() => onChange && onChange(t.value)}
      style={{ height: 44, display: 'flex', alignItems: 'center', gap: 6, padding: '0 2px', marginBottom: -1, border: 0, borderBottom: '2px solid ' + (on ? 'var(--acc)' : 'transparent'), background: 'transparent', color: on ? 'var(--text)' : 'var(--muted)', fontFamily: 'inherit', fontSize: 14, fontWeight: on ? 600 : 500, whiteSpace: 'nowrap', cursor: 'pointer' }}>
      {t.label}{t.count ? <span style={{ minWidth: 18, height: 18, padding: '0 6px', boxSizing: 'border-box', borderRadius: 99, background: 'rgba(255,95,0,.12)', color: 'var(--acc-text)', fontSize: 11, fontWeight: 700, lineHeight: '18px', textAlign: 'center' }}>{t.count}</span> : null}</button>; })}
  </div>;
}
