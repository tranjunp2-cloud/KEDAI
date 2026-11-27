import React from 'react';
/** Work item in the agent start screen: icon tile, title, fact (red when urgent), "AI can do" / "Needs you" tag, chevron. */
export function TaskRow({ icon, title, fact, urgent, ai, aiLabel = 'AI can do', youLabel = 'Needs you', onClick }) {
  const [hover, setHover] = React.useState(false);
  const m = (n, s) => ({ width: s, height: s, flex: 'none', backgroundColor: 'currentColor', WebkitMask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + n + '.svg) center / contain no-repeat', mask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + n + '.svg) center / contain no-repeat' });
  return <button type="button" onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', minWidth: 0, padding: '9px 10px', border: '1px solid ' + (hover ? 'var(--acc)' : 'var(--line)'), borderRadius: 12, background: hover ? 'var(--acc-tint)' : 'var(--surface)', color: 'var(--text)', fontFamily: 'inherit', textAlign: 'left', cursor: 'pointer', transition: 'border-color 120ms, background 120ms' }}>
    <span style={{ display: 'grid', placeItems: 'center', flex: 'none', width: 32, height: 32, borderRadius: 9, background: urgent ? 'var(--bad-tint)' : 'var(--surface2)', color: urgent ? 'var(--bad)' : 'var(--text2)' }}><span style={m(icon, 16)} /></span>
    <span style={{ display: 'grid', flex: 1, minWidth: 0, gap: 2 }}><b style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.35 }}>{title}</b>
      <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 8px', fontSize: 12, lineHeight: 1.35 }}><span style={{ color: urgent ? 'var(--bad)' : 'var(--muted)', fontWeight: urgent ? 500 : 400 }}>{fact}</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', height: 18, padding: '0 7px', borderRadius: 99, fontSize: 11, fontWeight: 600, background: ai ? 'var(--acc-tint)' : 'var(--surface2)', color: ai ? 'var(--acc-text)' : 'var(--text2)' }}>{ai ? aiLabel : youLabel}</span></span></span>
    <span style={{ ...m('chevron-right', 16), color: 'var(--muted)' }} />
  </button>;
}
