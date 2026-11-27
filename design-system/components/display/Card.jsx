import React from 'react';
/** Section card: 1px line, radius 16, padding 18/20, title 15/600 + muted subtitle + optional action on the right. Flat (no shadow). */
export function Card({ title, subtitle, action, children, padding = '18px 20px', radius = 16, style }) {
  return <section style={{ display: 'flex', flexDirection: 'column', minWidth: 0, border: '1px solid var(--line)', borderRadius: radius, background: 'var(--surface)', padding, ...style }}>
    {title || action ? <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}><div style={{ minWidth: 0 }}>{title ? <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>{title}</h3> : null}{subtitle ? <p style={{ margin: '3px 0 0', fontSize: 12.5, color: 'var(--muted)' }}>{subtitle}</p> : null}</div>{action || null}</div> : null}
    {children}
  </section>;
}
