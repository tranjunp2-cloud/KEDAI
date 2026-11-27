import React from 'react';
import { Button } from '../actions/Button.jsx';
const ST = { pending: ['Needs you', 'var(--acc-tint)', 'var(--acc-text)'], applied: ['Done', 'var(--ok-tint)', 'var(--ok)'], rejected: ['Discarded', 'var(--surface2)', 'var(--muted)'], reverted: ['Undone', 'var(--surface2)', 'var(--muted)'] };
/** A change ECH Agent prepared. Nothing happens until Approve. Rows show before → after; notes say who is affected; Undo when reversible. */
export function ApprovalCard({ kicker = 'Draft', title, summary, rows = [], notes = [], status = 'pending', undo, onApprove, onDiscard, onUndo, onShow, showLabel = 'Show me' }) {
  const [lab, bg, fg] = ST[status] || ST.pending;
  return <article style={{ border: '1px solid var(--line)', borderRadius: 12, background: 'var(--surface)', overflow: 'hidden' }}>
    <div style={{ padding: '12px 14px 10px' }}><div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)' }}>{kicker}<span style={{ height: 18, padding: '0 7px', borderRadius: 99, background: bg, color: fg, fontSize: 11, fontWeight: 600, lineHeight: '18px' }}>{lab}</span></div>
      <h3 style={{ margin: '2px 0', fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>{title}</h3>{summary ? <div style={{ fontSize: 13, lineHeight: 1.4, color: 'var(--text2)' }}>{summary}</div> : null}</div>
    {rows.length ? <div style={{ display: 'grid', gap: 6, padding: '0 14px 10px', fontSize: 13 }}>{rows.map((r, i) => <div key={i} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,55%)', gap: 12, alignItems: 'baseline' }}><span style={{ color: 'var(--muted)', overflowWrap: 'anywhere' }}>{r.label}</span><span style={{ display: 'grid', gap: 2, minWidth: 0 }}>{r.before ? <s style={{ color: 'var(--faint)' }}>{r.before}</s> : null}<b style={{ fontWeight: 500, color: 'var(--text)' }}>{r.before ? '→ ' : ''}{r.after}</b></span></div>)}</div> : null}
    {notes.length ? <ul style={{ margin: 0, padding: '0 14px 12px 30px', display: 'grid', gap: 3, fontSize: 12.5, color: 'var(--muted)' }}>{notes.map((n, i) => <li key={i}>{n}</li>)}</ul> : null}
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, padding: '10px 14px', borderTop: '1px solid var(--line2)' }}>
      {status === 'pending' ? <><Button size="sm" icon="check" onClick={onApprove}>Approve</Button><Button size="sm" variant="ghost" onClick={onDiscard}>No</Button></> : null}
      {status === 'applied' && undo ? <Button size="sm" variant="secondary" icon="undo-2" onClick={onUndo}>Undo</Button> : null}
      {status === 'applied' && onShow ? <Button size="sm" variant="ghost" iconRight="arrow-up-right" onClick={onShow}>{showLabel}</Button> : null}
    </div>
  </article>;
}
