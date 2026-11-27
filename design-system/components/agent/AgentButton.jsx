import React from 'react';
/** Header entry to ECH Agent: orange-tint button, 22px Dần Bot avatar, count = urgent tasks only. busy = spinning ring, ready = green dot. */
export function AgentButton({ urgent = 0, busy, ready, open, onClick, avatar = 'assets/dan-bot-flat-v2.png' }) {
  const [hover, setHover] = React.useState(false);
  return <button type="button" onClick={onClick} aria-expanded={!!open} aria-label={'ECH Agent' + (urgent ? ' · ' + urgent + ' urgent' : '')} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
    style={{ display: 'inline-flex', alignItems: 'center', gap: 7, height: 32, padding: '0 10px 0 5px', borderRadius: 8, border: 0, background: hover ? 'var(--acc-tint-hover)' : 'var(--acc-tint)', color: 'var(--text)', fontFamily: 'inherit', fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>
    <span style={{ position: 'relative', display: 'block', width: 22, height: 22, flex: 'none' }}><img src={avatar} alt="" style={{ width: 22, height: 22, borderRadius: '50%', display: 'block' }} />
      {busy ? <span aria-hidden="true" style={{ position: 'absolute', inset: -3, borderRadius: '50%', border: '2px solid rgba(255,95,0,.22)', borderTopColor: 'var(--acc)', animation: 'kd-spin .9s linear infinite' }} /> : null}
      {ready && !busy ? <span aria-hidden="true" style={{ position: 'absolute', right: -3, bottom: -3, width: 10, height: 10, borderRadius: '50%', background: '#12B76A', border: '2px solid var(--surface)' }} /> : null}</span>
    ECH Agent{urgent ? <span style={{ minWidth: 18, height: 18, padding: '0 5px', boxSizing: 'border-box', borderRadius: 99, background: 'var(--acc)', color: '#FFFFFF', fontSize: 11, lineHeight: '18px', textAlign: 'center', fontVariantNumeric: 'tabular-nums' }}>{urgent}</span> : null}
  </button>;
}
