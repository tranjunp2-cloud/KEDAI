import React from 'react';
/** ECH Agent drawer body: header, greeting, urgent tasks, one approval card flow. */
export function AgentPanel({ onClose, onToast }) {
  const [st, setSt] = React.useState('hello');
  const A = '../../../assets/dan-bot-flat-v2.png';
  return <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
    <div style={{ height: 52, flex: 'none', display: 'flex', alignItems: 'center', gap: 8, padding: '0 8px 0 14px', borderBottom: '1px solid var(--line2)' }}><img src={A} alt="" style={{ width: 24, height: 24, borderRadius: '50%' }} /><b style={{ flex: 1, fontSize: 14, color: 'var(--text)' }}>{st === 'hello' ? 'New chat' : '5 paid orders need a label'}</b><IconButton icon="history" label="History" /><IconButton icon="square-pen" label="New chat" /><IconButton icon="x" label="Close" onClick={onClose} /></div>
    <div style={{ flex: 1, overflow: 'auto', padding: 16, display: 'grid', alignContent: 'start', gap: 14 }}>
      {st === 'hello' ? <>
        <div style={{ display: 'grid', gridTemplateColumns: '24px minmax(0,1fr)', gap: 8 }}><img src={A} alt="" style={{ width: 24, height: 24, borderRadius: '50%' }} /><div style={{ padding: '9px 14px', borderRadius: '18px 18px 18px 4px', background: 'var(--surface2)', fontSize: 14, lineHeight: 1.5, color: 'var(--text)' }}><b>Good morning, Aina.</b> 3 things are urgent today. I can do 2 of them, you just approve.</div></div>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--bad)' }}>Urgent · 3</span>
        <div style={{ display: 'grid', gap: 6 }}><TaskRow icon="unplug" title="TikTok Shop stopped syncing" fact="login expired 18 min ago" urgent /><TaskRow icon="printer" title="5 paid orders need a label" fact="book by 3 pm for tomorrow’s pickup" urgent ai onClick={() => setSt('card')} /><TaskRow icon="clipboard-check" title="2 orders waiting for you to confirm" fact="waiting since 09:12" urgent ai onClick={() => setSt('card')} /></div>
      </> : <>
        <div style={{ justifySelf: 'end', maxWidth: '85%', padding: '9px 14px', borderRadius: '18px 18px 4px 18px', background: 'var(--text)', color: 'var(--bg)', fontSize: 14 }}>Create labels for the paid orders and book a pickup</div>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--text)' }}>Labels for <b>5 orders</b> are ready to create. The courier picks up tomorrow morning.</p>
        <ApprovalCard status={st === 'done' ? 'applied' : 'pending'} undo onApprove={() => { setSt('done'); onToast('Labels created'); }} onDiscard={() => setSt('hello')} onUndo={() => setSt('card')} onShow={() => {}} title="Create 5 shipping labels" summary="Pickup tomorrow, 10:00–12:00 · RM 17.30 for EasyParcel" rows={[{ label: 'WS-1041 · Website · Cyberjaya', after: 'J&T Express (EasyParcel) · RM 5.90' }, { label: 'SP-88231 · Shopee · Seremban', after: 'SPX Express' }, { label: 'TT-5521 · TikTok Shop · Alor Setar', after: 'TikTok Shop logistics' }]} notes={['Marketplace orders use Shopee / TikTok Shop logistics at no cost to you.', 'You can cancel the labels until the courier picks up.']} />
      </>}
    </div>
    <div style={{ flex: 'none', padding: 12, borderTop: '1px solid var(--line2)' }}><div style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 44, padding: '0 8px 0 14px', border: '1px solid var(--line)', borderRadius: 14, background: 'var(--input)' }}><span style={{ flex: 1, fontSize: 13.5, color: 'var(--faint)' }}>Ask, or tell me what to do…</span><IconButton icon="paperclip" label="Attach photos or files" /><IconButton icon="arrow-up" label="Send" active /></div></div>
  </div>;
}
