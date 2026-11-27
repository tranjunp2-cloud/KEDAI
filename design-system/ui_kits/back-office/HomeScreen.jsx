import React from 'react';
const TOP = [['Sambal Nyet Berapi 250g', 'Sambal & sauces', 'RM 170.10', '9 sold', 1], ['Raya Gift Box', 'Gift sets', 'RM 158.00', '2 sold', .93], ['Kerepek Pisang Pedas 200g', 'Kerepek', 'RM 76.00', '8 sold', .45]];
/** Home: Performance (period switch + 4 KPI tiles) and Channel revenue / Top selling products. */
export function HomeScreen() {
  const [p, setP] = React.useState('today');
  return <div style={{ display: 'grid', gap: 20 }}>
    <section style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '10px 16px' }}><div><h2 style={{ margin: '2px 0 0', font: '700 18px/1.25 var(--font-sans)', color: 'var(--text)' }}>Performance</h2><p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--muted)' }}>Website, Shopee, TikTok Shop and WhatsApp</p></div>
        <SegmentedControl label="Period" value={p} onChange={setP} options={[{ value: 'today', label: 'Today' }, { value: '7d', label: '7 days' }, { value: '30d', label: '30 days' }]} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: 12 }}>
        <StatCard icon="banknote" label="Sales" value="RM 1,171.18" delta="+18%" caption="vs same time yesterday" spark={[.05, 0, 0, 0, 0, .15, .6, .5, .55, .3]} />
        <StatCard icon="shopping-bag" label="Orders" value="23" delta="+9%" caption="vs same time yesterday" spark={[.05, 0, 0, 0, .1, .5, .45, .5, .25]} />
        <StatCard icon="users" label="Website visitors" value="304" delta="+12%" caption="vs same time yesterday" spark={[.02, 0, 0, .02, .1, .25, .4, .45, .5, .35]} />
        <StatCard icon="percent" label="Website conversion" value="3.0%" delta="-0.2 pts" up={false} caption="vs same time yesterday" spark={[0, 0, 0, 0, .1, .45, .5, .4, .55, .3]} />
      </div>
    </section>
    <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))' }}>
      <Card title="Channel revenue" subtitle="Today · 4 sales channels"><div style={{ margin: '14px 0 10px', display: 'flex', alignItems: 'baseline', gap: 8 }}><span style={{ font: '700 26px/1.1 var(--font-sans)', color: 'var(--text)', fontVariantNumeric: 'tabular-nums' }}>RM 1,171.18</span><span style={{ fontSize: 12.5, color: 'var(--muted)' }}>total sales</span></div>
        <ChannelBar parts={[{ label: 'Website', value: 451, color: 'var(--ch-web)' }, { label: 'Shopee', value: 420, color: 'var(--ch-shopee)' }, { label: 'TikTok Shop', value: 160, color: 'var(--ch-tiktok)' }, { label: 'WhatsApp', value: 140, color: 'var(--ch-wa)' }]} />
        {[['web', 'Website', '9 orders', 'RM 450.98', '39%'], ['shopee', 'Shopee', '8 orders', 'RM 420.10', '36%'], ['tiktok', 'TikTok Shop', '4 orders', 'RM 160.10', '14%']].map(([c, n, o, v, pct]) => <div key={c} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderTop: '1px solid var(--line2)', marginTop: c === 'web' ? 12 : 0 }}><span style={{ flex: 1 }}><ChannelDot channel={c} label={n} /><span style={{ display: 'block', marginTop: 2, fontSize: 12, color: 'var(--muted)' }}>{o}</span></span><b style={{ fontSize: 13.5, fontVariantNumeric: 'tabular-nums' }}>{v}</b><Badge>{pct}</Badge></div>)}
      </Card>
      <Card title="Top selling products" subtitle="Most sold across all channels · Today" action={<a href="#">View all →</a>}>
        <div style={{ marginTop: 12, display: 'grid', gap: 4 }}>{TOP.map(([n, c, v, s, w], i) => <div key={n} style={{ display: 'grid', gridTemplateColumns: '18px 32px minmax(0,1fr) auto', alignItems: 'center', gap: 10, padding: '8px 0' }}><b style={{ fontSize: 13, color: i === 0 ? 'var(--acc-text)' : 'var(--muted)' }}>{i + 1}</b><span style={{ width: 32, height: 32, borderRadius: 8, background: i === 0 ? 'var(--acc-tint)' : 'var(--surface2)', color: i === 0 ? 'var(--acc)' : 'var(--text2)', display: 'grid', placeItems: 'center' }}><Icon name={['flame', 'gift', 'cookie'][i]} size={16} /></span><span style={{ minWidth: 0 }}><b style={{ display: 'block', fontSize: 13.5, color: 'var(--text)' }}>{n}</b><span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--muted)' }}>{c}<i style={{ flex: 1, height: 4, borderRadius: 99, background: 'var(--surface2)', overflow: 'hidden' }}><i style={{ display: 'block', height: '100%', width: w * 100 + '%', background: i === 0 ? 'var(--acc)' : 'rgba(255,95,0,.45)' }} /></i></span></span><span style={{ textAlign: 'right' }}><b style={{ display: 'block', fontSize: 13.5, fontVariantNumeric: 'tabular-nums' }}>{v}</b><span style={{ fontSize: 12, color: 'var(--muted)' }}>{s}</span></span></div>)}</div>
      </Card>
    </div>
  </div>;
}
