import React from 'react';
/** Bottom-centre confirmation: inverted pill (navy on light), green check, 13.5/600. Auto-hides after ~2.5 s (caller). */
export function Toast({ children, icon = 'circle-check', inline }) {
  return <div role="status" style={{ position: inline ? 'relative' : 'fixed', left: inline ? undefined : '50%', bottom: inline ? undefined : 72, transform: inline ? undefined : 'translateX(-50%)', zIndex: 95, display: 'inline-flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderRadius: 12, background: 'var(--text)', color: 'var(--bg)', fontWeight: 600, fontSize: 13.5, boxShadow: '0 12px 32px rgba(0,0,0,.45)', animation: 'kd-in .2s ease-out' }}>
    <span style={{ color: '#059669', display: 'flex' }}><span style={{ width: 18, height: 18, flex: 'none', backgroundColor: 'currentColor', WebkitMask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + icon + '.svg) center / contain no-repeat', mask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + icon + '.svg) center / contain no-repeat' }} /></span>{children}</div>;
}
