import React from 'react';
/** Right-side panel (ECH Agent): 420px, slides in with the app's ease, left border + soft shadow. Stays mounted when closed. */
export function Drawer({ open, label, children, width = 420 }) {
  return <div role="dialog" aria-label={label} aria-hidden={!open} style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 'min(' + width + 'px, 100vw)', zIndex: 75, display: 'flex', flexDirection: 'column', background: 'var(--surface)', borderLeft: '1px solid var(--line)', boxShadow: open ? 'var(--shadow-drawer)' : 'none', transform: open ? 'none' : 'translateX(104%)', visibility: open ? 'visible' : 'hidden', transition: open ? 'transform .26s var(--ease-out)' : 'transform .2s ease, visibility 0s linear .2s' }}>{children}</div>;
}
