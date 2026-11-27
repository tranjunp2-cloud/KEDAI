/* Daily briefing + today's tasks, built from the live shop data (DisWeb Prototype → Home bar + Kedai AI "Today").
   build(P, cos, api) → tasks; api = { go, setTk, doNow, writeCos }. Tasks of kind 'ai' are done by Kedai AI after the
   merchant confirms; kind 'you' need the merchant (guide = page tour that shows how, act = do it right away). */
(function () {
  const LSK = 'dw-order-flows-v1';
  const rm = (n) => 'RM ' + Number(n || 0).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pl = (n, w, many) => n + ' ' + (n === 1 ? w : many || w + 's');
  const first = (n) => String(n || '').split(' ')[0];
  const listOf = (a) => (a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
  const CHN = { web: 'website', wa: 'WhatsApp', shopee: 'Shopee', tiktok: 'TikTok Shop', lazada: 'Lazada', pos: 'POS' };
  const COURIER = { web: 'J&T Express', wa: 'J&T Express', shopee: 'SPX Express', tiktok: 'TikTok Shop logistics', lazada: 'LEX' };
  /* same seed as Order Flows.dc.html (Abandoned checkouts) until that page saves its own copy */
  const CO0 = [
    { id: 'CO-2048', name: 'Farah Idris', phone: '+60 13-555 0192', email: 'farah.idris@gmail.com', city: 'Shah Alam', items: [['p8', 1], ['p7', 2]], step: 'payfail', why: 'FPX payment timed out', ago: '35 min ago', mins: 35, status: 'open' },
    { id: 'CO-2047', name: 'Hannah Tan', phone: '', email: 'hannah.tan@outlook.com', city: 'Subang Jaya', items: [['p3', 2]], step: 'shipping', why: '', ago: '1 h ago', mins: 60, status: 'open' },
    { id: 'CO-2046', name: 'Mohd Syafiq', phone: '+60 12-404 7781', email: '', city: 'Kajang', items: [['p1', 3], ['p2', 2]], step: 'payfail', why: 'Card declined', ago: '2 h ago', mins: 120, status: 'open' },
    { id: 'CO-2045', name: 'Priya Nair', phone: '+60 16-220 9134', email: 'priya.n@gmail.com', city: 'Klang', items: [['p6', 2]], step: 'payment', why: '', ago: '5 h ago', mins: 300, status: 'open' },
    { id: 'CO-2043', name: 'Wong Mei Yee', phone: '+60 11-3021 4470', email: '', city: 'Cheras', items: [['p8', 2]], step: 'payment', why: '', ago: 'Yesterday, 20:41', mins: 900, status: 'reminded', remindedAt: 'Yesterday, 21:41', via: 'WhatsApp' },
    { id: 'CO-2042', name: 'Azlan Shah', phone: '+60 19-881 2270', email: 'azlan.shah@yahoo.com', city: 'Seremban', items: [['p5', 2]], step: 'shipping', why: '', ago: 'Yesterday, 16:05', mins: 1100, status: 'reminded', remindedAt: 'Yesterday, 17:05', via: 'WhatsApp' },
    { id: 'CO-2039', name: 'Nur Aisyah', phone: '+60 17-662 0841', email: '', city: 'Petaling Jaya', items: [['p1', 2]], step: 'payment', why: '', ago: 'Today, 09:20', mins: 0, status: 'recovered', order: 'WS-1043', remindedAt: 'Today, 10:20', via: 'WhatsApp', paidAt: 'Today, 10:42' },
    { id: 'CO-2036', name: 'Lim Wei Jie', phone: '+60 12-339 5120', email: 'weijie.lim@gmail.com', city: 'Ipoh', items: [['p8', 1]], step: 'payfail', why: 'FPX payment timed out', ago: 'Today, 08:47', mins: 0, status: 'recovered', order: 'WS-1044', remindedAt: 'Today, 09:47', via: 'Email', paidAt: 'Today, 10:15' },
    { id: 'CO-2031', name: 'Grace Lee', phone: '+60 18-207 6613', email: 'grace.lee@gmail.com', city: 'Cyberjaya', items: [['p1', 1], ['p2', 1]], step: 'shipping', why: '', ago: '2 days ago', mins: 0, status: 'recovered', order: 'WS-1038', remindedAt: '2 days ago', via: 'WhatsApp', paidAt: '2 days ago' },
  ];
  const readCos = () => { try { const d = JSON.parse(localStorage.getItem(LSK) || 'null'); return { d: d || {}, cos: (d && Array.isArray(d.cos) && d.cos) || CO0 }; } catch (e) { return { d: {}, cos: CO0 }; } };
  const saveCos = (cos) => { const { d } = readCos(), n = cos.filter((c) => c.status === 'open').length; try { localStorage.setItem(LSK, JSON.stringify({ ...d, cos, counts: { ...(d.counts || {}), remind: n } })); } catch (e) {} return n; };

  function build(P, cos, api) {
    api = api || {};
    const orders = P.orders || [], products = P.products || [];
    const prod = (id) => products.find((x) => x.id === id) || { id, name: id, price: 0 };
    const sub = (items) => items.reduce((t, [pid, q]) => t + prod(pid).price * q, 0);
    const total = (o) => sub(o.items || []) + (o.ch === 'web' || o.ch === 'wa' ? (o.east ? 12 : 6) : 0);
    const patch = (id, p) => P.onPatch && P.onPatch(id, p, '');
    const go = (t) => () => api.go && api.go(t);
    const T = [], tt = P.tiktok || {};
    if (tt.on && (tt.err || tt.busy)) T.push({ id: 'tiktok', sig: 'tiktok', kind: 'you', tone: 'bad', ic: 'unplug', urg: 0, guide: 'tiktok',
      title: 'Sign in to TikTok Shop again', why: tt.busy ? 'Signing in to TikTok Shop…' : 'The login expired 18 min ago, so new TikTok Shop orders aren’t coming in. Only you can sign in.', due: 'Now', dueTone: 'bad', short: 'TikTok Shop stopped syncing',
      act: { l: tt.busy ? 'Signing in…' : 'Reconnect now', off: !!tt.busy, run: () => { if (tt.reconnect) tt.reconnect(); if (api.setTk) api.setTk('tiktok', { phase: 'busy' }); } } });
    const cf = orders.filter((o) => o.stage === 'confirm' && (o.ps === 'cod' || o.ps === 'qr')), wp = orders.find((o) => o.stage === 'confirm' && o.ps === 'awaiting');
    if (cf.length) { const n = cf.length; T.push({ id: 'confirm', sig: cf.map((o) => o.id).join(), kind: 'ai', tone: 'acc', ic: 'clipboard-check', urg: 1, view: 'orders:ship',
      title: 'Confirm ' + pl(n, 'new order'), why: rm(cf.reduce((t, o) => t + total(o), 0)) + ' from ' + listOf(cf.map((o) => first(o.cust))) + (wp ? '. ' + first(wp.cust) + ' hasn’t paid yet' : '') + '.', due: 'Today', dueTone: 'warn',
      short: pl(n, 'new order') + ' ' + (n === 1 ? 'is' : 'are') + ' waiting for you to confirm', est: n * 2,
      ai: { ask: 'Confirm ' + pl(n, 'order') + '?', approveL: 'Confirm', note: 'Stock is reserved once an order is confirmed.',
        plan: cf.map((o) => o.ps === 'cod' ? o.id + ' · ' + o.cust + ' · cash on delivery ' + rm(total(o)) + ': phone number checks out' : o.id + ' · ' + o.cust + ' · bank transfer ' + rm(total(o)) + ': the proof matches, mark it paid').concat(wp ? [wp.id + ' · ' + first(wp.cust) + ' hasn’t paid: send a payment reminder'] : []),
        exec: () => { cf.forEach((o) => patch(o.id, o.ps === 'qr' ? { stage: 'ship', ps: 'paid', pay: 'Paid · Bank transfer (verified)' } : { stage: 'ship' })); return { title: 'Confirmed ' + pl(n, 'order'), result: listOf(cf.map((o) => o.id)) + ' moved to To ship' + (wp ? ' · payment reminder sent to ' + first(wp.cust) : ''), undo: () => cf.forEach((o) => patch(o.id, { stage: 'confirm', ps: o.ps, pay: o.pay })) }; } },
      open: { l: 'Open', go: go('orders:confirm') } }); }
    const ship = orders.filter((o) => o.stage === 'ship');
    if (ship.length) { const n = ship.length, by = {}; ship.forEach((o) => { by[o.ch] = (by[o.ch] || 0) + 1; });
      const mix = Object.keys(by).map((c) => by[c] + ' ' + CHN[c]), cour = [...new Set(ship.map((o) => COURIER[o.ch] || 'J&T Express'))];
      T.push({ id: 'labels', sig: ship.map((o) => o.id).join(), kind: 'ai', tone: 'acc', ic: 'printer', urg: 2, view: 'shipments:handover',
        title: 'Create labels for ' + pl(n, 'paid order'), why: listOf(mix) + '. Book by 3 pm for tomorrow’s 10:00 pickup.', due: 'By 3 pm', dueTone: 'bad',
        short: pl(n, 'paid order') + ' need' + (n === 1 ? 's' : '') + ' a label by 3 pm', est: n * 2,
        ai: { ask: 'Create ' + pl(n, 'label') + ' and book the pickup?', approveL: 'Create labels', note: 'You can change a courier in Orders before the pickup.', plan: ['Courier per parcel: ' + listOf(cour), 'Print ' + pl(n, 'shipping label'), 'Book one pickup for tomorrow, 10:00–12:00'],
          exec: () => { const ids = ship.map((o) => o.id); if (P.onLabels) P.onLabels(ids); return { title: 'Created ' + pl(n, 'shipping label'), result: 'Pickup booked for tomorrow, 10:00–12:00', undo: () => ids.forEach((id) => patch(id, { stage: 'ship', courier: undefined, track: undefined, note: undefined })) }; } },
        open: { l: 'Open', go: go('labels') } }); }
    const iss = orders.filter((o) => o.stage === 'issue');
    if (iss.length) { const o = iss[0], why = String(o.note || '').split('·')[1], f = first(o.cust), c = o.courier || 'The courier';
      const book = (msg) => { patch(o.id, { stage: 'shipping', note: 'Redelivery booked for tomorrow' }); return { title: 'Redelivery booked for ' + o.cust, result: msg, undo: () => patch(o.id, { stage: 'issue', note: o.note }) }; };
      T.push({ id: 'issue', sig: o.id, kind: 'you', tone: 'bad', ic: 'package-x', urg: 3, guide: 'issue', guideCtx: { id: o.id, cust: o.cust, first: f, reason: (why || 'delivery failed').trim(), courier: c }, view: 'shipments:transit',
        title: iss.length === 1 ? 'Delivery failed for ' + o.cust : pl(iss.length, 'delivery', 'deliveries') + ' failed', why: o.id + (why ? ' · ' + why.trim() : '') + ' · ' + (o.ps === 'cod' ? 'COD ' : '') + rm(total(o)) + '. Decide today, or the courier sends it back.', due: 'Today', dueTone: 'warn',
        short: 'a delivery to ' + f + ' failed', est: 4,
        ai: { secL: 'Let AI message ' + f, ask: 'Message ' + f + ' and book a redelivery?', approveL: 'Send & book', note: 'Sent from your shop’s WhatsApp number.',
          plan: ['WhatsApp ' + f + ': “Hi ' + f + ', ' + c + ' missed you today with order ' + o.id + '. Is tomorrow OK?”', 'Book a redelivery for tomorrow', 'Tell you if ' + f + ' wants to cancel'],
          exec: () => book('Message sent to ' + f + ' on WhatsApp · redelivery booked for tomorrow') } }); }
    const su = P.setup || {};
    if (su.show && su.next) T.push({ id: 'setup', sig: su.next, kind: 'you', tone: 'info', ic: 'rocket', urg: 4, title: su.next, why: 'Store setup ' + su.pct + '% done' + (su.sub ? ' · ' + su.sub : '') + '.', short: 'your store setup isn’t finished',
      act: su.cta && su.go ? { l: su.cta, run: () => su.go() } : null, pill: su.review ? 'Under review' : '' });
    const open = (cos || []).filter((x) => x.status === 'open');
    if (open.length) { const n = open.length, wa = open.filter((x) => x.phone), em = open.filter((x) => !x.phone && x.email), val = open.reduce((t, x) => t + sub(x.items) + 6, 0);
      T.push({ id: 'carts', sig: open.map((x) => x.id).join(), kind: 'ai', tone: 'warn', ic: 'shopping-cart', urg: 5, view: 'incomplete',
        title: 'Remind ' + pl(n, 'shopper') + ' who left checkout', why: rm(val) + ' in saved carts from ' + listOf(open.map((x) => first(x.name))) + '.',
        short: pl(n, 'shopper') + ' left checkout without paying', est: n * 3,
        ai: { ask: 'Send ' + pl(n, 'reminder') + '?', approveL: 'Send reminders', note: 'No discount added. You can offer COMEBACK5 in Abandoned checkouts.', plan: [wa.length ? 'WhatsApp ' + listOf(wa.map((x) => first(x.name))) + ' their saved cart link' : '', em.length ? 'Email ' + listOf(em.map((x) => first(x.name))) + ' their saved cart link' : '', 'One reminder each'].filter(Boolean),
          exec: () => { const before = cos; if (api.writeCos) api.writeCos(before.map((x) => (x.status === 'open' ? { ...x, status: 'reminded', remindedAt: 'Just now', via: x.phone ? 'WhatsApp' : 'Email' } : x))); return { title: 'Reminded ' + pl(n, 'shopper'), result: [wa.length ? wa.length + ' on WhatsApp' : '', em.length ? em.length + ' by email' : ''].filter(Boolean).join(', ') + ' · ' + rm(val) + ' in carts', undo: () => api.writeCos && api.writeCos(before) }; } },
        open: { l: 'Open', go: go('incomplete') } }); }
    const fx = (P.fixes || []).filter((x) => x.open);
    if (fx.length) { const n = fx.length; T.push({ id: 'fixes', sig: fx.map((x) => x.id).join(), kind: 'ai', tone: 'warn', ic: 'wand-sparkles', urg: 6, view: 'products',
      title: 'Apply ' + pl(n, 'product fix', 'product fixes'), why: fx.map((x) => x.t).join(' · ') + '.', short: pl(n, 'product') + ' need' + (n === 1 ? 's' : '') + ' a small fix', est: n * 2,
      ai: { ask: 'Apply ' + pl(n, 'fix', 'fixes') + '?', approveL: 'Apply', note: fx[0].why, plan: fx.map((x) => x.t + ': ' + x.from + ' → ' + x.to.replace(/^\w+: /, '')),
        exec: () => { fx.forEach((x) => x.apply && x.apply()); return { title: 'Applied ' + pl(n, 'product fix', 'product fixes'), result: fx.map((x) => x.to).join(' · '), undo: () => fx.forEach((x) => x.undo && x.undo()) }; } },
      open: { l: 'Open', go: go('products') } }); }
    if (!P.seoFixed) T.push({ id: 'seo', sig: 'seo', kind: 'ai', tone: 'info', ic: 'search', urg: 7, view: 'seo',
      title: 'Fix 2 things that hurt your Google ranking', why: '3 product photos have no alt text, and the About page title is too short.', short: 'two things are hurting your Google ranking', est: 8,
      ai: { ask: 'Apply these 2 SEO fixes?', approveL: 'Apply', note: 'Saved to your website straight away. You can edit them in SEO.', plan: ['Alt text for 3 product photos, written from their product names', 'About page title: “About Kedai Kak Aina · Homemade sambal & kuih”'],
        exec: () => { if (P.onSeo) P.onSeo(true); return { title: 'Fixed 2 SEO issues', result: 'Alt text added to 3 photos · About page title updated', undo: () => P.onSeo && P.onSeo(false) }; } },
      open: { l: 'Open', go: go('seo') } });
    const TEAM = { admins: ['setup', 'tiktok', 'fixes', 'seo'], warehouse: ['labels'], cs: ['confirm', 'issue', 'carts'] }[P.team];
    return (TEAM ? T.filter((t) => TEAM.includes(t.id)) : T).sort((a, b) => a.urg - b.urg);
  }

  function briefing(P, active) {
    const T = P.today || {}, ai = active.filter((t) => t.kind === 'ai'), mins = ai.reduce((a, t) => a + (t.est || 2), 0), hr = new Date().getHours();
    const greet = (hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening') + ', ' + (P.userName || 'there');
    const paras = [T.empty ? 'No sales yet today. I’ll tell you as soon as the first order comes in.' : 'So far today you’ve made **' + rm(T.sales) + '** from **' + pl(T.orders, 'order') + '**, ' + Math.abs(T.dSales) + '% ' + (T.dSales >= 0 ? 'more' : 'less') + ' than this time yesterday.' + (T.top ? ' **' + T.top.n + '** is selling best (' + T.top.u + ' sold)' + (T.topCh ? ' and **' + T.topCh.l + '** brings ' + T.topCh.pct + '% of your sales.' : '.') : '')];
    if (active.length) { const sh = active.map((t) => t.short); paras.push('**' + pl(active.length, 'thing') + ' need' + (active.length === 1 ? 's' : '') + ' you today**: ' + (sh.length > 3 ? sh.slice(0, 3).join(', ') + ' and ' + (sh.length - 3) + ' more' : listOf(sh)) + '.'); }
    else paras.push('Nothing needs you right now. I’ll keep an eye on your channels.');
    if (ai.length) paras.push('I can do **' + ai.length + ' of them** for you, about ' + mins + ' minutes of work. I’ll ask before I change anything.');
    const headline = T.empty ? 'No sales yet today' : rm(T.sales) + ' today · ' + (T.dSales >= 0 ? '+' : '−') + Math.abs(T.dSales) + '% vs yesterday';
    return { greet, paras, headline, aiN: ai.length, mins };
  }

  window.DWDaily = { build, briefing, readCos, saveCos, rm, pl, listOf, first, CO0 };
})();
