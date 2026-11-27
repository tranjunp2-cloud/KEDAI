import React from 'react';
import { Button } from '../actions/Button.jsx';
/** Proactive bubble under the AgentButton: one item at a time, area + n / total, one sentence, main action + Later. */
export function AgentNudge({ area, position, text, action, later = 'Later', onAction, onLater, onHide, avatar = 'assets/dan-bot-flat-v2.png', inline }) {
  return <div role="status" style={{ position: inline ? 'relative' : 'absolute', top: inline ? undefined : 'calc(100% + 10px)', right: inline ? undefined : 0, zIndex: 72, width: 'min(320px, calc(100vw - 24px))', boxSizing: 'border-box', padding: '12px 14px 14px', border: '1px solid var(--line)', borderRadius: 14, background: 'var(--surface)', color: 'var(--text)', boxShadow: 'var(--shadow-nudge)', animation: 'kd-in .2s ease-out' }}>
    <span aria-hidden="true" style={{ position: 'absolute', top: -6, right: 34, width: 10, height: 10, background: 'var(--surface)', borderLeft: '1px solid var(--line)', borderTop: '1px solid var(--line)', transform: 'rotate(45deg)' }} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}><img src={avatar} alt="" style={{ width: 22, height: 22, borderRadius: '50%' }} /><span style={{ flex: 1, minWidth: 0, fontSize: 12, fontWeight: 600, color: 'var(--muted)' }}>{area}</span>{position ? <span style={{ fontSize: 11.5, color: 'var(--muted)', fontVariantNumeric: 'tabular-nums' }}>{position}</span> : null}
      <button type="button" aria-label="Hide" onClick={onHide} style={{ width: 26, height: 26, margin: '-4px -6px -4px 0', display: 'grid', placeItems: 'center', border: 0, borderRadius: 7, background: 'transparent', color: 'var(--muted)', cursor: 'pointer' }}>✕</button></div>
    <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, textWrap: 'pretty' }}>{text}</p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}><Button onClick={onAction}>{action}</Button>{later ? <Button variant="secondary" onClick={onLater}>{later}</Button> : null}</div>
  </div>;
}
