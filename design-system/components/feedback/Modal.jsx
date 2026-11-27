import React from 'react';
/** Centred dialog on a 72% navy scrim; header (title + close), body, footer with right-aligned actions. */
export function Modal({ title, subtitle, onClose, footer, children, width = 520, inline }) {
  const box = <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} style={{ width: 'min(' + width + 'px, calc(100vw - 32px))', maxHeight: 'calc(100vh - 48px)', display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--line)', boxShadow: 'var(--shadow-popover)' }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '16px 20px', borderBottom: '1px solid var(--line)' }}><div style={{ flex: 1, minWidth: 0 }}><div style={{ font: '700 16px/1.3 var(--font-sans)', color: 'var(--text)' }}>{title}</div>{subtitle ? <div style={{ marginTop: 2, fontSize: 12.5, color: 'var(--muted)' }}>{subtitle}</div> : null}</div>
      <button type="button" aria-label="Close" onClick={onClose} style={{ width: 32, height: 32, display: 'grid', placeItems: 'center', border: 0, borderRadius: 8, background: 'transparent', color: 'var(--muted)', cursor: 'pointer' }}><span style={{ width: 16, height: 16, backgroundColor: 'currentColor', WebkitMask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/x.svg) center / contain no-repeat', mask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/x.svg) center / contain no-repeat' }} /></button></div>
    <div style={{ padding: 20, overflow: 'auto', fontSize: 13, color: 'var(--text2)' }}>{children}</div>
    {footer ? <div style={{ padding: '14px 20px', borderTop: '1px solid var(--line)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'flex-end', gap: 10 }}>{footer}</div> : null}
  </div>;
  if (inline) return box;
  return <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 70, background: 'var(--scrim)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>{box}</div>;
}
