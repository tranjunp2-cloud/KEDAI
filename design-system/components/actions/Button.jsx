import React from 'react';
import { Icon } from '../display/Icon.jsx';
const H = { xs: 28, sm: 30, md: 32, lg: 40, xl: 44 };
const V = {
  primary: { background: 'var(--cta)', color: '#FFFFFF', border: 0 },
  secondary: { background: 'var(--surface)', color: 'var(--text2)', border: '1px solid var(--line)' },
  ghost: { background: 'transparent', color: 'var(--text2)', border: 0 },
  accent: { background: 'var(--acc-tint)', color: 'var(--text)', border: '1px solid var(--acc-line)' },
  danger: { background: 'var(--bad)', color: '#FFFFFF', border: 0 },
};
/** DisWeb button. primary = orange CTA (one per view), secondary = outline, ghost = text, accent = orange-tint pill (agent entry points). */
export function Button({ variant = 'primary', size = 'md', icon, iconRight, pill, block, disabled, onClick, children, style }) {
  const [hover, setHover] = React.useState(false);
  const v = V[variant] || V.primary, h = H[size] || 32;
  const hov = hover && !disabled ? (variant === 'primary' ? { background: 'var(--cta-hover)' } : variant === 'accent' ? { background: 'var(--acc-tint-hover)' } : variant === 'danger' ? { filter: 'brightness(1.08)' } : { background: 'var(--surface2)' }) : null;
  return <button type="button" disabled={disabled} onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
    style={{ display: block ? 'flex' : 'inline-flex', width: block ? '100%' : undefined, alignItems: 'center', justifyContent: 'center', gap: 6, height: h, padding: size === 'xs' ? '0 10px' : size === 'lg' || size === 'xl' ? '0 16px' : '0 12px', borderRadius: pill ? 99 : size === 'xl' ? 10 : 8, fontFamily: 'inherit', fontSize: size === 'lg' || size === 'xl' ? 13.5 : 13, fontWeight: variant === 'secondary' || variant === 'ghost' ? 500 : 600, whiteSpace: 'nowrap', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1, transition: 'background .12s ease', ...v, ...hov, ...style }}>
    {icon ? <Icon name={icon} size={14} /> : null}{children}{iconRight ? <Icon name={iconRight} size={14} /> : null}
  </button>;
}
