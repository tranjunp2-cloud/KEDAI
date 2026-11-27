import React from 'react';
import { Icon } from '../display/Icon.jsx';
/** Square icon-only button (header, toolbars, row actions). Always pass a label. */
export function IconButton({ icon, label, size = 32, active, onClick }) {
  const [hover, setHover] = React.useState(false);
  return <button type="button" aria-label={label} title={label} aria-pressed={active || undefined} onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
    style={{ display: 'grid', placeItems: 'center', width: size, height: size, padding: 0, border: 0, borderRadius: 8, background: active ? 'var(--acc-tint)' : hover ? 'var(--surface2)' : 'transparent', color: active ? 'var(--acc-text)' : 'var(--muted)', cursor: 'pointer' }}><Icon name={icon} size={size <= 28 ? 14 : 16} /></button>;
}
