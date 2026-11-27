/* Page guides for Kedai AI (Kedai Agent.dc.html). One pack per screen: what the agent shows when the
   merchant presses "Page guide", the instant answers behind the suggested questions, and the context
   the AI gets for free-form questions. ctx = live numbers sent by the screen when the guide opens. */
(function () {
  const pl = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');
  const n0 = (x) => Number(x) || 0;

  const G = {};

  G.orders = {
    title: 'All orders', noun: 'orders', ask: 'How does the All orders page work?',
    intro: (c) => {
      const k = (c && c.counts) || {}, p = n0(k.pending), r = n0(c && c.review);
      let t = 'This page lists every order from your website, POS and marketplaces in one place. Orders move through the tabs from left to right, and the **Next action** button on each row always shows the one step to do now.';
      if (p) t += '\n\nStart with **Awaiting confirmation** — ' + pl(p, 'order is', 'orders are') + ' waiting for you' + (r ? ', and ' + r + ' of them ' + (r === 1 ? 'is' : 'are') + ' overdue (the Ship by time is red).' : '.');
      else t += '\n\nNothing is waiting for confirmation right now.';
      return t;
    },
    sections: [
      { kind: 'flow', title: 'How an order moves', items: [
        ['Awaiting confirmation', 'You', 'New order. Check the items, address and payment.', '#FF5F00', 'Confirm order — it moves to Preparing'],
        ['Preparing', 'You', 'Confirmed and stock reserved. Pick and pack the items.', '#f59e0b', 'Prepare shipment — it moves to Ready to ship'],
        ['Ready to ship', 'You and the courier', 'Packed and labelled, waiting for the courier to collect it.', '#3b82f6', 'Record carrier pickup when the courier takes it — it moves to Shipping'],
        ['Shipping', 'The courier', 'With the courier, on the way to the customer. The customer doesn\u2019t have it yet.', '#0ea5e9', 'Record delivery once the courier confirms it arrived — it moves to Delivered'],
        ['Delivered', 'Nobody', 'The customer has received it. The return window is still open.', '#14b8a6', 'Nothing — it moves to Completed by itself when the return window ends'],
        ['Completed', 'Nobody', 'Done. Payment is settled and the return window has closed.', '#10b981', 'Nothing'],
      ] },
      { kind: 'list', title: 'Off the main path', items: [
        ['Returns & refunds', 'The customer wants to send it back or get money back. Open it to approve or refuse.'],
        ['Delivery issues', 'The courier couldn\u2019t deliver the parcel (it is still under Shipping). Open it and press Resolve delivery to book another try or return it to you.'],
        ['Cancelled', 'Stopped before shipping. Reserved stock goes back on sale.'],
        ['Draft', 'Made by your team and not submitted yet. Find them under Draft orders.'],
      ] },
      { kind: 'todo', title: 'Right now' },
      { kind: 'list', title: 'Words on this page', items: [
        ['Seller fulfilled', 'You pack and ship it yourself.'],
        ['Marketplace fulfilled', 'The marketplace packs and delivers it from its own warehouse. You only follow it.'],
        ['Store pickup', 'The customer collects it at your shop.'],
        ['Ship by', 'The deadline to hand the parcel to the courier. Red means overdue.'],
      ] },
      { kind: 'steps', title: 'Handle a new order in 4 steps', items: [
        'Open Awaiting confirmation and check the order details.',
        'Press Confirm order. Tick several rows to confirm them together.',
        'Pack the items, then press Prepare shipment to print the label.',
        'When the courier collects it, press Record carrier pickup. Tracking takes over from there.',
      ] },
    ],
    todo: (c) => { const k = (c && c.counts) || {}; return [
      ['pending', 'Awaiting confirmation', n0(k.pending)], ['review', 'Overdue — confirm first', n0(c && c.review)], ['preparing', 'To pack (Preparing)', n0(k.preparing)],
      ['pickup', 'Waiting for the courier (Ready to ship)', n0(k.pickup)], ['issues', 'Failed deliveries (Delivery issues)', n0(k.issues)], ['returns', 'Return or refund requests', n0(k.returns)]]; },
    faqs: [
      ['What does Ready to ship mean?', 'The order is packed and labelled, and it is waiting for the courier. When the courier takes the parcel, press **Record carrier pickup** and it moves to **Shipping**.'],
      ['How do I confirm many orders at once?', 'Tick the boxes on the left of the rows (the box in the header picks the whole page), then press **Confirm orders** in the bar at the bottom. Only orders that are **Awaiting confirmation** get confirmed.'],
      ['Why is an order marked overdue?', 'It passed its **Ship by** time without being handed to the courier. Marketplaces can penalise late orders, so do these first. Their Ship by time shows in red.'],
      ['Who ships Marketplace fulfilled orders?', 'The marketplace does. Shopee, Lazada or TikTok Shop pack and deliver it from their own warehouse, and the status updates by itself. You don\u2019t need to do anything.'],
      ['What is a draft order?', 'An order your team created by hand that isn\u2019t submitted yet. Customers don\u2019t see it and no stock is reserved. Open **More → Draft orders**, check it and press **Submit order**.'],
      ['How do I print packing slips?', 'Tick the orders you want, then press **Print packing slips** in the bar at the bottom.'],
      ['A delivery failed. What now?', 'Open the **Delivery issues** tab, press **Resolve delivery**, then choose **Arrange redelivery** for another attempt or **Return to sender** to bring the parcel back.'],
      ['Where do I find a tracking number?', 'Type it into the search box, or look in the **Courier / tracking** column on the Ready to ship, Shipping and Delivery issues tabs.'],
    ],
    extra: 'Tabs: All, Awaiting confirmation, Preparing, Ready to ship, Shipping, Delivery issues, Delivered, Completed, Returns & refunds, Cancelled, Draft orders (some sit under More; Draft orders only when there are drafts). Columns: Order (number, customer, date), Sales channel (with Seller fulfilled / Marketplace fulfilled / Store pickup under it), Order status, Ship by (a dash once the parcel is handed over or the order is closed), Total / payment, and Next action pinned on the right. On the Ready to ship, Shipping and Delivery issues tabs a Courier / tracking column is added before Next action. Delivery issues lists parcels the courier failed to deliver, with the courier\u2019s note under the status. Tools: search by order, customer or tracking number; the tabs are the only status filter (no status or available-action dropdown); Shop dropdown; Filters panel with Courier and Payment. No Create order button in the page header (manual orders are not created from this page). Buttons: Next action on each row (Review & confirm, Prepare shipment, Hand to courier, Mark as delivered, Resolve delivery, View return / refund, View order). Bulk bar after ticking rows shows only the actions that fit: Confirm orders (n), Print packing slips (n), More (export, clear selection). Filters also include Courier. The \u2026 menu next to Filters has Export orders (CSV) and Courier settings. The Orders menu also has Abandoned checkouts, Order tags and Custom fields (parcels and tracking are no longer on a separate Shipments page). Hover a status to see what it means.',
    summary: (c) => { const k = (c && c.counts) || {}; return 'Awaiting confirmation ' + n0(k.pending) + ', Preparing ' + n0(k.preparing) + ', Ready to ship ' + n0(k.pickup) + ', Shipping ' + n0(k.shipping) + ', Delivery issues ' + n0(k.issues) + ', Returns & refunds ' + n0(k.returns) + ', Drafts ' + n0(k.draft) + ', overdue ' + n0(c && c.review) + '.'; },
  };

  G.incomplete = {
    title: 'Abandoned checkouts', noun: 'checkouts', ask: 'How does the Abandoned checkouts page work?',
    intro: (c) => 'These shoppers filled in checkout on your website but didn\u2019t pay. Send their saved cart back with a short reminder — many come back within a day.' + (c && n0(c.remind) ? '\n\n**' + pl(n0(c.remind), 'cart') + '** (' + (c.waiting || '') + ') ' + (n0(c.remind) === 1 ? 'is' : 'are') + ' waiting for a reminder.' : '\n\nEveryone has been reminded.'),
    sections: [
      { kind: 'flow', title: 'How a checkout moves', items: [
        ['To remind', 'You remind', 'Left checkout and hasn\u2019t heard from you yet.', '#f59e0b'],
        ['Reminded', 'Customer decides', 'Got your WhatsApp or email with the cart link.', '#0ea5e9'],
        ['Recovered', 'Done', 'Paid. It\u2019s now a normal order in All orders.', '#10b981'],
      ] },
      { kind: 'todo', title: 'Right now' },
      { kind: 'list', title: 'Where they stopped', items: [
        ['Shipping details', 'Left before finishing the address.'],
        ['Payment', 'Reached payment but didn\u2019t pay.'],
        ['Payment failed', 'Tried to pay and the bank or card declined it.'],
      ] },
      { kind: 'steps', title: 'Win a cart back', items: [
        'Open To remind.',
        'Press Send reminder, check the message and pick WhatsApp or email.',
        'Tick the COMEBACK5 discount if you want an extra nudge.',
        'Turn on Auto-remind so new carts get one reminder by themselves.',
      ] },
    ],
    todo: (c) => [['remind', 'Carts to remind', n0(c && c.remind)], ['reminded', 'Reminded, waiting to pay', n0(c && c.reminded)]],
    faqs: [
      ['Is stock held for these carts?', 'No. Stock is only reserved when they pay. If something sells out first, the cart link shows it as unavailable.'],
      ['What does Auto-remind do?', 'It sends one reminder by itself 1, 4 or 24 hours after a shopper leaves — on WhatsApp when there\u2019s a phone number, otherwise by email.'],
      ['When should I dismiss a checkout?', 'Dismiss test orders, duplicates or customers who said no. Dismissed checkouts stay under All and can be restored.'],
    ],
    extra: 'Tabs: All, To remind, Reminded, Recovered. Each row shows how far the shopper got (Contact, Shipping, Payment), the cart, total and a Next action (Send reminder, Remind again, View order, Restore). Remind all sends every open reminder at once. The reminder drawer has WhatsApp / Email, an editable message, the COMEBACK5 5% discount, Copy link and Dismiss.',
    summary: (c) => 'To remind ' + n0(c && c.remind) + ', Reminded ' + n0(c && c.reminded) + ', Recovered ' + n0(c && c.recovered) + ', value waiting ' + ((c && c.waiting) || 'RM 0.00') + '.',
  };

  G.shipments = {
    title: 'Shipments', noun: 'parcels', ask: 'How does the Shipments page work?',
    intro: (c) => 'Every parcel shows up here once its label is printed. Use it to hand parcels to the courier, follow them and fix failed deliveries.' + (c ? '\n\n' + (n0(c.handover) ? '**' + pl(n0(c.handover), 'parcel is', 'parcels are') + '** waiting for pickup' : 'Nothing is waiting for pickup') + (n0(c.issues) ? ' and **' + pl(n0(c.issues), 'parcel has', 'parcels have') + ' a delivery issue**.' : '.') : ''),
    sections: [
      { kind: 'flow', title: 'How a parcel moves', items: [
        ['To hand over', 'You hand over', 'Label printed. Give the parcel to the courier, then press Mark handed over.', '#f59e0b'],
        ['In transit', 'Courier', 'On the way, including booked redeliveries.', '#0ea5e9'],
        ['Delivered', 'Done', 'The customer received it. COD cash is collected.', '#10b981'],
      ] },
      { kind: 'todo', title: 'Right now' },
      { kind: 'list', title: 'Good to know', items: [
        ['Delivery issues', 'Delivery failed or the parcel is coming back. Redeliver, message the customer, or return it to you.'],
        ['Marketplace parcels', 'Shopee, Lazada and TikTok Shop arrange their own redelivery. Change them in the marketplace\u2019s Seller Centre.'],
        ['COD', 'Cash on delivery. The courier collects it from the customer for you.'],
      ] },
      { kind: 'steps', title: 'A day of shipping', items: [
        'Press Create labels on the banner for paid orders.',
        'Print the handover list and give the parcels to the courier.',
        'Tick them and press Mark handed over.',
        'Check Delivery issues and redeliver or return.',
      ] },
    ],
    todo: (c) => [['label', 'Paid orders without a label', n0(c && c.toLabel)], ['handover', 'Waiting for pickup', n0(c && c.handover)], ['issues', 'Delivery issues', n0(c && c.issues)]],
    faqs: [
      ['What should I do when a delivery fails?', 'Open the parcel under **Delivery issues**. Message the customer to check the address, then press **Redeliver tomorrow** — or **Return to sender** if they don\u2019t answer.'],
      ['What is the handover list?', 'A printed list of the parcels you give to the courier. The rider signs it, so you have proof they took them.'],
      ['When do I get COD money?', 'The courier collects it on delivery and pays it out on its own payout schedule. Delivered COD parcels show **Collected**.'],
    ],
    extra: 'Tabs: All, To hand over, In transit, Delivery issues, Delivered. Search by tracking number, order or customer; filter by courier. Bulk bar: Reprint labels, Print handover list, Mark handed over. Row actions: Mark handed over, Track, Redeliver, View. The parcel drawer shows tracking events, address, parcel items, weight and COD; actions depend on status (Cancel label, Print label, Return to sender, Redeliver tomorrow, Track on courier, Open in marketplace). Courier settings opens Settings › Shipping.',
    summary: (c) => 'Paid orders without label ' + n0(c && c.toLabel) + ', To hand over ' + n0(c && c.handover) + ', In transit ' + n0(c && c.transit) + ', Delivery issues ' + n0(c && c.issues) + ', Delivered ' + n0(c && c.delivered) + '.',
  };

  G.tags = {
    title: 'Order tags', noun: 'tags', ask: 'How do order tags work?',
    intro: (c) => 'Tags tell your team how to handle an order, like Frozen or Gift. Automatic tags are added for you when a new order matches a rule; manual tags your team adds on the order.' + (c && c.total ? '\n\nYou have **' + pl(n0(c.total), 'tag') + '**, ' + n0(c.auto) + ' of them automatic.' : ''),
    sections: [
      { kind: 'list', title: 'Two kinds of tags', items: [
        ['Automatic', 'Added when a rule matches, e.g. Frozen when the cart has frozen food.'],
        ['Manual', 'Your team adds it on the order page, e.g. VIP.'],
      ] },
      { kind: 'steps', title: 'Create a tag', items: [
        'Press Create tag and give it a short name and a colour.',
        'Add a note your team sees on the order and packing slip.',
        'Choose Automatically and pick a rule, or Manually.',
        'Check how many orders match, then save.',
      ] },
    ],
    todo: () => [],
    faqs: [
      ['Do automatic tags apply to old orders?', 'They are added when a new order comes in. The match count shows which current orders fit the rule, so you can check it before saving.'],
      ['Can customers see tags?', 'No. Tags and their notes are only for your team — they show on the order page and the packing slip, never to customers.'],
    ],
    extra: 'Table columns: Tag, How it\u2019s added, Note for your team, Orders. Rules: product category in the cart, sales channel, order total at least RM X, cash on delivery, ships to East Malaysia. Edit a tag from its row; Delete asks to confirm and the orders stay as they are.',
    summary: (c) => n0(c && c.total) + ' tags, ' + n0(c && c.auto) + ' automatic.',
  };

  G.fields = {
    title: 'Custom fields', noun: 'fields', ask: 'How do custom fields work?',
    intro: (c) => 'Custom fields collect extra details on orders, like a gift message or a delivery time. You choose who fills them in and where they print.' + (c && c.total ? '\n\n**' + n0(c.active) + ' of ' + pl(n0(c.total), 'field') + '** are on.' : ''),
    sections: [
      { kind: 'list', title: 'Who fills it in', items: [
        ['Customer', 'Asked at checkout on your website.'],
        ['Your team', 'Filled in on the order page.'],
        ['Shows on', 'Always the order page; also the packing slip or invoice if you tick them.'],
      ] },
      { kind: 'steps', title: 'Add a field', items: [
        'Press Add field and name it.',
        'Pick a type, e.g. Dropdown for set choices.',
        'Choose who fills it in and whether it\u2019s required.',
        'Use the arrows to set the order customers see.',
      ] },
    ],
    todo: () => [],
    faqs: [
      ['Why don\u2019t marketplace orders ask my fields?', 'Shopee, Lazada and TikTok Shop use their own checkout, so they can\u2019t show your fields. Your team can fill them in on those orders.'],
      ['What happens if I turn a field off?', 'New orders stop asking for it. Orders that already have an answer keep it.'],
    ],
    extra: 'Types: Short text, Long text, Number, Date, Dropdown (2+ options), Checkbox. Each field has help text, Required, Shows on (Order page always, Packing slip, Invoice) and an on/off switch. Rows can be moved up / down.',
    summary: (c) => n0(c && c.total) + ' fields, ' + n0(c && c.active) + ' on.',
  };

  /* Page tours: the Page guide button starts a walkthrough (Page Tour.dc.html). Kedai AI's mascot flies to each
     element and explains it. target = CSS selector (data-tour attributes on the screens); a step whose target isn't
     on screen is skipped. go = tab to open first (ctx.go). when = show the step only if true. {target} = the target's own label. */
  const END = { target: '[data-tour="page-guide"]', pad: 6, title: 'That\u2019s the tour', text: 'Press **Page guide** anytime to watch it again. Have a question? Ask me in Kedai AI.' };
  G.orders.tour = (c) => { const k = (c && c.counts) || {}, p = n0(k.pending); return [
    { title: 'Hi! Let me show you around', text: 'In about a minute you\u2019ll know how orders move here and what to press next.' },
    { target: '#order-nav', go: p ? 'pending' : 'all', title: 'Orders move left to right', text: 'Each tab is a step, and the number shows how many orders are in it. ' + (p ? 'Start with **Awaiting confirmation**: ' + pl(p, 'order is', 'orders are') + ' waiting now.' : 'Nothing is waiting for confirmation right now.') },
    { target: ['[data-tour="ord-status"]', '[data-tour="ord-status-x"]'], pad: 6, title: 'Where each order is', text: 'This tag shows the order\u2019s current step. Point at any tag to see what it means and who acts next.' },
    { target: ['[data-tour="ord-next"]', '[data-tour="ord-next-x"]'], pad: 6, title: 'One button, one next step', text: 'This button always shows what to do now for that order, like **{target}**. It opens the order so you can check it first.' },
    { target: '[data-tour="ord-select"]', pad: 4, title: 'Do many at once', text: 'Tick several orders, or this box for the whole page, to confirm them or print packing slips together.' },
    { target: '#order-tools', title: 'Find any order', text: 'Search by order, customer or tracking number. Use the tabs for status, the shop menu for a shop, and **Filters** for courier or payment.' },
    { target: '[data-tour="nav-sub"]', title: 'More order tools', text: 'Win back unpaid carts, follow parcels, and set up tags and extra fields from this menu.' },
    END]; };
  G.incomplete.tour = (c) => { c = c || {}; const R = n0(c.remind); return [
    { title: 'Win back unpaid carts', text: 'These shoppers filled in checkout on your website but didn\u2019t pay. A quick reminder brings many of them back.' },
    { target: '[data-tour="co-tabs"]', go: R ? 'remind' : 'all', title: 'To remind, Reminded, Recovered', text: 'Carts move from left to right. ' + (R ? 'Start with **To remind**: ' + pl(R, 'cart') + ' (' + (c.waiting || '') + ') ' + (R === 1 ? 'is' : 'are') + ' waiting.' : 'Everyone has been reminded.') },
    { target: '[data-tour="co-step"]', pad: 6, title: 'Where they stopped', text: 'The three bars show how far they got: contact, shipping, payment. Red means their payment failed.' },
    { target: '[data-tour="co-next"]', pad: 6, title: 'Send the cart back', text: '**{target}** opens a ready-made WhatsApp or email with their saved cart. You can add 5% off.' },
    { target: '[data-tour="co-auto"]', pad: 6, title: 'Let it run by itself', text: 'Turn on **Auto-remind** and every new cart gets one reminder 1, 4 or 24 hours after the shopper leaves.' },
    { target: '[data-tour="co-remind-all"]', when: R > 0, pad: 4, title: 'Remind everyone', text: 'Busy day? **Remind all** sends every waiting reminder at once.' },
    END]; };
  G.shipments.tour = (c) => { c = c || {}; const L = n0(c.toLabel), I = n0(c.issues); return [
    { title: 'Let me show you Shipments', text: 'Every parcel lands here once its label is printed. Here\u2019s how it gets to your customer.' },
    { target: '[data-tour="sh-banner"]', when: L > 0, title: 'Start with labels', text: pl(L, 'paid order still needs', 'paid orders still need') + ' a label. **Create labels** makes them and books the courier pickup in one go.' },
    { target: '[data-tour="sh-tabs"]', go: 'all', title: 'A parcel moves left to right', text: '**To hand over**, then **In transit**, then **Delivered**. Anything that goes wrong waits in **Delivery issues**' + (I ? ': ' + I + ' now.' : '.') },
    { target: '[data-tour="sh-status"]', pad: 4, title: 'Where the parcel is', text: 'Point at a status to see what it means. The line under it is the latest courier update.' },
    { target: '[data-tour="sh-next"]', pad: 6, title: 'One button per parcel', text: 'It always shows the next step for that parcel, like **{target}**.' },
    { target: '[data-tour="sh-select"]', pad: 4, title: 'Hand over in one go', text: 'Tick the parcels the courier takes, print the handover list for the rider to sign, then mark them handed over.' },
    END]; };
  G.tags.tour = () => [
    { title: 'Tags tell your team what to do', text: 'Like Frozen or Gift. Here\u2019s how they work.' },
    { target: '[data-tour="tg-how"]', pad: 6, title: 'Automatic or manual', text: 'Automatic tags are added when a new order matches a rule. Manual ones your team adds on the order.' },
    { target: '[data-tour="tg-note"]', pad: 6, title: 'A note for packing', text: 'This note shows next to the tag on the order and the packing slip. Customers never see it.' },
    { target: '[data-tour="tg-create"]', pad: 6, title: 'Make your own', text: 'Press **Create tag**, pick a colour and a rule, and check how many orders match before you save.' },
    END];
  G.fields.tour = () => [
    { title: 'Collect extra details', text: 'Like a gift message or a delivery time. Here\u2019s how fields work.' },
    { target: '[data-tour="fl-by"]', pad: 6, title: 'Who fills it in', text: 'Customers answer at checkout on your website. Fields for **Your team** are filled in on the order page.' },
    { target: '[data-tour="fl-shows"]', pad: 6, title: 'Where it shows', text: 'Every field shows on the order page. You can also print it on the packing slip or invoice.' },
    { target: '[data-tour="fl-switch"]', pad: 6, title: 'On or off', text: 'Turned-off fields aren\u2019t asked on new orders. Answers you already have stay.' },
    { target: '[data-tour="fl-order"]', pad: 6, title: 'Set the order', text: 'Use the arrows to choose the order customers see at checkout.' },
    { target: '[data-tour="fl-add"]', pad: 6, title: 'Add a field', text: 'Press **Add field**, pick a type and preview how it looks.' },
    END];

  /* Task tours: Kedai AI → Today → "Show me how" opens the screen and walks the merchant through the fix. */
  G['task:issue'] = { tour: (c) => { c = c || {}; const f = c.first || 'your customer'; return [
    { title: 'Let\u2019s sort out the failed delivery', text: 'I\u2019ll show you where it is and what to press. It takes under a minute.' },
    { target: '[data-tour="sh-tabs"]', title: 'Problem parcels wait here', text: '**Delivery issues** lists parcels the courier couldn\u2019t deliver.' + (c.cust ? ' ' + c.cust + '\u2019s order ' + c.id + ' is one of them.' : '') },
    { target: '[data-tour="sh-status"]', pad: 4, title: 'Why it failed', text: 'The line under the status is the courier\u2019s note: **' + (c.reason || 'delivery failed') + '**.' },
    { target: '[data-tour="sh-next"]', pad: 6, title: 'Book another try', text: 'Press **Resolve delivery**, then **Arrange redelivery** to book a new attempt. ' + f + ' gets a WhatsApp update. If ' + f + ' doesn\u2019t want it any more, open the parcel and choose **Return to sender**.' },
  ]; } };
  G['task:tiktok'] = { tour: () => [
    { title: 'Let\u2019s get TikTok Shop syncing again', text: 'Your TikTok Shop login expired, so new orders stopped coming in. Only you can sign in. Here\u2019s where.' },
    { target: '[data-tour="hm-ch-tiktok"]', pad: 6, title: 'Your channel connections', text: 'TikTok Shop shows **Expired**. Orders from the last few minutes sync once you\u2019re back in.' },
    { target: '[data-tour="hm-btn-tiktok"]', pad: 6, title: 'Sign in again', text: 'Press **Reconnect** and log in with your TikTok Shop seller account. I\u2019ll tell you when orders are syncing again.' },
  ] };

  G['pw-domains'] = {
    title: 'Domains', noun: 'domains', ask: 'How do domains work?',
    intro: (c) => { c = c || {}; return 'This page controls your website\u2019s address. Your free address' + (c.free ? ' **' + c.free + '**' : '') + ' always works. You can add a domain you own, choose the main address and take the website offline.' + (c.pending ? '\n\n**' + pl(n0(c.pending), 'domain is', 'domains are') + ' waiting for DNS setup.**' : c.live ? '\n\nYour website is **live**' + (c.host ? ' at **' + c.host + '**' : '') + '.' : c.maint ? '\n\nYour website is **offline**: visitors see a maintenance page.' : ''); },
    sections: [
      { kind: 'flow', title: 'How a custom domain goes live', items: [
        ['Add domain', 'You', 'Type a domain you already own, like kakaina.my.', '#FF5F00', 'Add Custom Domain \u2014 it waits for DNS setup'],
        ['Pending', 'You, at your domain provider', 'Copy the DNS records shown here into your domain provider\u2019s settings.', '#f59e0b', 'Verify DNS once the records are saved'],
        ['Verified', 'Automatic', 'We check the records and add a free SSL certificate.', '#3b82f6', 'Select primary domain'],
        ['Primary', 'Nobody', 'Visitors on any of your addresses land on this one.', '#10b981', 'Nothing'],
      ] },
      { kind: 'list', title: 'Words on this page', items: [
        ['Platform subdomain', 'The free address that comes with your store. It keeps working even after you add your own domain.'],
        ['Custom domain', 'A domain you bought from a provider such as Exabytes, Shinjiru or GoDaddy.'],
        ['Primary domain', 'The main address. Google and your shared links use it.'],
        ['DNS records', 'Settings at your domain provider that point the domain to your website.'],
        ['Unpublish', 'Takes the website offline. Visitors see a maintenance page until you publish again.'],
      ] },
      { kind: 'steps', title: 'Connect your own domain', items: ['Press Add Custom Domain and type your domain.', 'Copy the DNS records into your domain provider\u2019s DNS settings.', 'Come back and press Verify DNS. It can take up to 24 hours.', 'Press Select primary domain and pick your new domain.'] },
    ],
    todo: () => [],
    faqs: [
      ['How long does DNS take?', 'Usually a few minutes, but DNS changes can take up to **24 hours** to spread. Press **Verify DNS** again later if it isn\u2019t ready.'],
      ['Will my free address stop working?', 'No. Your platform subdomain keeps working. Once a custom domain is **primary**, visitors to the free address are sent there.'],
      ['What happens when I unpublish?', 'The website goes offline and visitors see a **maintenance page**. Your draft and settings are kept, and you can publish again anytime.'],
      ['Where do I buy a domain?', 'From any domain provider, such as Exabytes, Shinjiru or GoDaddy. Then add it here with **Add Custom Domain**.'],
    ],
    extra: 'Sections: Website status (Live / Under maintenance / Draft pill, address, Unpublish website or Open editor + Publish / Republish, See what visitors see), Add a Domain (Select primary domain, Add Custom Domain), Platform subdomain (Change subdomain), one card per custom domain (status, Remove Domain, DNS records with copy buttons, Verify DNS).',
    summary: (c) => { c = c || {}; return 'Website ' + (c.live ? 'live' : c.maint ? 'under maintenance' : 'not published') + (c.host ? ' at ' + c.host : '') + ', ' + n0(c.custom) + ' custom domains, ' + n0(c.pending) + ' waiting for DNS.'; },
    tour: (c) => { c = c || {}; return [
      { title: 'Let me show you Domains', text: 'This is where your website\u2019s address lives. Here\u2019s what each part does.' },
      { target: '[data-tour="dm-live"]', pad: 6, title: 'Is your website online?', text: c.live ? 'It\u2019s **live** at ' + (c.host || 'your address') + '. Click the address to open it.' : 'It\u2019s not online right now. **Publish** puts it back so customers can visit and buy.' },
      { target: '[data-tour="dm-unpublish"]', when: !!c.live, pad: 6, title: 'Taking it offline', text: 'If you ever need to, **Unpublish website** shows a maintenance page instead. It asks you to confirm first, and you can publish again anytime.' },
      { target: '[data-tour="dm-sub"]', title: 'Your free address', text: (c.free ? '**' + c.free + '**' : 'This address') + ' comes with your store and always works. **Change subdomain** picks a different name.' },
      { target: '[data-tour="dm-add"]', pad: 6, title: 'Use your own domain', text: 'Bought a domain like kakaina.my? Press **Add Custom Domain** and I\u2019ll show you the DNS records to copy.' },
      { target: '[data-tour="dm-verify"]', when: n0(c.pending) > 0, pad: 6, title: 'Finish the DNS setup', text: 'After you paste the records at your domain provider, press **Verify DNS**. It can take up to 24 hours.' },
      { target: '[data-tour="dm-primary"]', pad: 6, title: 'Pick the main address', text: '**Select primary domain** chooses the address Google and your links use. Only verified domains can be picked.' },
      END]; },
  };
  G['pw-seo'] = {
    title: 'SEO', noun: 'SEO fixes', ask: 'How does the SEO page work?',
    intro: (c) => { c = c || {}; if (c.first) return 'This page checks how Google and AI assistants see your shop.\n\nWe’re checking your shop for the **first time**. You can leave this page; results show up here when it’s done.'; return 'This page checks how Google and AI assistants see your shop and lists what holds it back.' + (c.down ? '\n\nWe couldn’t open ' + (c.host || 'your website') + ' just now, so you’re seeing the last results. Press **Try again** at the top.' : '') + (c.score != null ? '\n\nYour score is **' + c.score + ' out of 100**' + (c.left ? ' with **' + pl(n0(c.left), 'thing', 'things') + '** to fix' + (c.ai ? ' — I can fix ' + c.ai + ' of them for you.' : '.') : '. Nothing left to fix.') : ''); },
    sections: [
      { kind: 'list', title: 'How this page works', items: [
        ['Score', 'Out of 100. 80 or more means Google can read your shop well. Each fix adds points. The round arrow next to Last checked checks your website again.'],
        ['Visits from Google', 'Visits in the last 28 days. Details shows pages on Google, the searches people used and how your site is connected to Google.'],
        ['AI can fix', 'Changes I can make for you. Open a row to see what we found and the exact change before it’s saved to your draft.'],
        ['Needs your OK', 'Things that need your photos, words or Google token. Before anything happens you choose: Let AI do it, or Do it myself.'],
        ['Markers', 'The dots on the preview show where each problem is. Click one to open it in the list.'],
        ['Fixed in draft', 'Saved in your draft. It goes live when you publish. Undo is there until then.'],
      ] },
      { kind: 'steps', title: 'Get to a good score', items: ['Press Fix everything with AI and check each change.', 'For each Needs your OK item, choose Let AI do it or Do it myself.', 'Publish your changes.', 'Press the round arrow to check again a few days later.'] },
    ],
    todo: () => [],
    faqs: [
      ['What does the score mean?', 'It’s out of 100. **80 or more** means Google can read your shop well. Every fix adds points.'],
      ['Does Fix everything with AI publish anything?', 'No. It only changes your **draft** and shows you every change first. Nothing goes live until you publish, and you can **Undo**.'],
      ['Can I fix things myself?', 'Yes. For anything under **Needs your OK**, choose **Do it myself**: you can upload photos, write descriptions or open the blog editor yourself.'],
      ['How long until Google updates?', 'Usually a few days to two weeks after you **publish**. Then check again.'],
      ['Where are the detailed numbers?', 'Open **Details** under **Visits from Google**, then **View detailed SEO metrics**. It opens Google PageSpeed Insights in a new tab.'],
      ['What is In AI assistants?', 'Shoppers now ask AI assistants where to buy. This tab shows an example of what one says about your shop and what helps it recommend you. It’s a hint, not a score.'],
    ],
    extra: 'Layout: left = summary (score out of 100 with band, Last checked + Check again arrow, n of 7 fixed, AI can fix n right now), Visits from Google (Details: pages on Google, searches, Google connection auto or own account, View detailed SEO metrics), Fix with AI (Fix everything with AI; list grouped AI can fix and Needs your OK; each row opens to What we found, the change, Fix with AI or Do it myself, Publish, Undo; Needs your OK asks Let AI do it or Do it myself before acting). Right = tabs Your shop (website with markers), In Google (search results preview), In AI assistants (example answer). States: first check in progress, website unreachable (Try again), Google connecting or failed. On narrow screens the page switches between Fix list and Preview tabs.',
    summary: (c) => { c = c || {}; if (c.first) return 'First SEO check in progress.'; return 'SEO score ' + n0(c.score) + '/100, ' + n0(c.left) + ' to fix (' + n0(c.ai) + ' by AI, ' + n0(c.you) + ' need the merchant).' + (c.down ? ' Website unreachable at last check.' : ''); },
    tour: (c) => { c = c || {}; return [
      { title: 'Let me show you SEO', text: 'This page checks how Google and AI assistants see your shop and tells you what to fix first.' },
      { target: '[data-tour="seo-score"]', title: 'Your score', text: (c.score != null ? '**' + c.score + ' out of 100.** ' : '') + 'Every fix moves it up. The round arrow next to **Last checked** scans your website again.' },
      { target: '[data-tour="seo-visits"]', title: 'Visits from Google', text: 'Visits from Google in the last 28 days. Open **Details** for pages on Google, the searches people used and **View detailed SEO metrics**.' },
      { target: '[data-tour="seo-ai"]', title: 'Fixes I can do', text: c.ai ? 'Press **Fix everything with AI**. I work down the list and show you every change before I save it to your draft.' : 'All AI fixes are done and saved to your draft.' },
      { target: '[data-tour="seo-you"]', when: n0(c.you) > 0, title: 'Fixes that need your OK', text: 'These need your photos, words or Google token. Open one and choose **Let AI do it** or **Do it myself**.' },
      { target: '[data-tour="seo-preview"]', title: 'See where the problems are', text: 'Markers show each problem on your website. **In Google** and **In AI assistants** show how shoppers find you. When you’re happy, **Publish**.' },
      END]; },
  };
  const SEO_BACK = { title: 'Then check again', text: 'When you\u2019re done, go back to **My websites \u2192 SEO** and press **Check again**. Google picks up changes a few days after you publish.' };
  G['seo:describe'] = Object.assign({}, G['pw-seo'], { tour: () => [
    { title: 'Let\u2019s get your products on Google', text: '12 products have descriptions too short for Google to show them. I\u2019ll show you where to fix them.' },
    { target: '[data-tour="pr-list"]', title: 'Your products', text: 'This is your product list. Google skips products with one line or less in **Description**, so start with your best sellers.' },
    { target: '[data-tour="pr-row"]', pad: 4, title: 'Open a product', text: 'Click a product, then write 2\u20133 sentences in **Description**: what it is, the material and the size. Shoppers search for those words.' },
    SEO_BACK] });
  G['seo:photos'] = Object.assign({}, G['pw-seo'], { tour: () => [
    { title: 'Let\u2019s add the missing photos', text: '9 products have no photo, so Google Images and Shopping skip them.' },
    { target: '[data-tour="pr-list"]', title: 'Your products', text: 'This is your product list. Look for products without a picture.' },
    { target: '[data-tour="pr-row"]', pad: 4, title: 'Open a product', text: 'Click a product and add at least one clear photo, 1000 px or bigger. A plain background works best.' },
    SEO_BACK] });
  G['seo:blog'] = Object.assign({}, G['pw-seo'], { tour: () => [
    { title: 'Let\u2019s write a new post', text: 'Your last blog post is 3 months old. New posts bring Google back to your shop more often.' },
    { target: '[data-tour="bl-create"]', pad: 6, title: 'Start a post', text: 'Press **Create post**. Write about something customers ask, like a care guide or a new arrival. 300 words and one photo is enough.' },
    SEO_BACK] });

  /* Products: one guide for the whole flow (Categories → Brands → Products → editor → Needs fixes → shop view) */
  G.products = {
    title: 'Products', noun: 'products', ask: 'How does the Products flow work?',
    intro: (c) => { c = c || {}; const f = n0(c.fix), r = n0(c.pending); let t = 'Each product is one record: name, photos, price and stock. Each shop gets its own **listing** from it, so you edit once and every shop follows. Pick a shop above the table to see your products there.'; if (r) t += '\n\n' + pl(r, 'listing') + ' from your shops ' + (r === 1 ? 'is' : 'are') + ' waiting in **Review & link**.'; t += f ? '\n\n**' + pl(f, 'product needs', 'products need') + ' a fix** before going live everywhere. Open **Needs fixes**.' : '\n\nEvery product is ready to sell on its channels.'; return t; },
    sections: [
      { kind: 'flow', title: 'From setup to selling', items: [
        ['Set up categories', 'You, once', 'Group products in up to 3 levels. Each category sets the details every product needs and where it goes on Shopee, Lazada and TikTok Shop.', '#FF5F00', 'Categories'],
        ['Add brands', 'You, once', 'Turn a marketplace on once it has approved your brand.', '#f59e0b', 'Brands'],
        ['Add products', 'You', 'Add a product, or turn listings you already have on a marketplace into products with Review & link.', '#3b82f6', 'Add product or Review & link'],
        ['Complete and activate', 'You', 'Fill in photos, price, stock and the category details, then activate it.', '#8b5cf6', 'Activate'],
        ['List on channels', 'You', 'In Where it\u2019s sold, set up one listing per channel and publish it.', '#10b981', 'Publish listing'],
        ['Fix what\u2019s missing', 'You', 'Needs fixes lists what each marketplace still asks for, with a button to each fix.', '#ef4444', 'Needs fixes tab'],
      ] },
      { kind: 'list', title: 'Words in Products', items: [
        ['Product', 'The one main record of a product. Every shop listing comes from it.'],
        ['Shop view', 'The row of shops above the products table. Pick one to see each product\u2019s status, price and stock on that shop.'],
        ['Listing', 'How the product shows on one channel: title, marketplace category, price and stock source.'],
        ['Parent category', 'A group like Food. Products sit in the last level, like Food \u203a Snacks \u203a Kerepek.'],
        ['Required details', 'Facts a category needs from every product, like Net weight. Needed to activate.'],
        ['Mapped', 'Your category or brand is linked to the marketplace\u2019s own one, so listings can go live there.'],
      ] },
      { kind: 'steps', title: 'Get a new product selling', items: ['Pick or create its category in Categories.', 'Press Add product and fill in name, SKU, photos, price and the category details.', 'Press Activate.', 'In Where it\u2019s sold, set up and publish a listing for each channel.', 'Check Needs fixes for anything a marketplace still asks for.'] },
    ],
    todo: () => [],
    faqs: [
      ['Why can\u2019t my product go live on TikTok Shop?', 'Open **Products \u2192 Needs fixes**. It lists what TikTok Shop still needs, like a mapped category, a mapped brand or **Halal status**, with a button to each fix.'],
      ['Where do I add a subcategory?', 'In **Categories**, press **+** on the parent row. The new one starts with the parent\u2019s details and marketplace categories.'],
      ['Do I edit every marketplace separately?', 'No. Edit the product once. Listings set to **Same as product** follow its price and stock.'],
      ['What does Review & link do?', 'It takes listings you already have on Shopee, Lazada or TikTok Shop and connects each one to a product, or makes a new product from it. Nothing is retyped.'],
    ],
    extra: 'No sub-menu: Products opens straight to the catalog; when only the website is connected the page is simpler: no row of shops, no Review & link, the On shops column becomes On website with a Visible/Hidden switch per product, a View on website button sits in the header and the product page has no Shops tab; when the first marketplace is connected a blue tip explains the row of shops; a Table/Grid switch next to the filters shows products as a table or as photo cards; after setting a search or filters, Save view stores them as a named tab next to Archived (× removes it); Categories and Brands are in the Product settings menu at the top right, and each has a back link to Products. Products page (a row of shops above the table: All shops, Kedai Website, Shopee, Lazada, TikTok Shop with live counts and a red dot when a shop has a problem; picking a shop keeps the same table and columns (Product, Status, Price, Stock, Listing, Updated, Actions) but fills them with that shop\u2019s listing: status Live/Draft/Hidden, price Same as product or Own price, stock Synced or Custom; tabs All, Needs fixes, Live, Draft, Not on [shop] with Add to [shop]; Edit opens the listing drawer, which starts with a Ready to publish check (chips jump to what is missing), then Required by [shop] (title, shop category, the category details that shop needs, brand status), Price, Stock, Content, Shipping (package weight and size, shared with every shop; Shopee days to ship and couriers; Lazada warranty), Only on [shop] extras, Sync; Publish stays off until everything is filled, Save draft always works, Pause and Remove sit in the … menu; select rows to Publish, Hide, Use product price or Sync stock; Export for that shop; tabs All, Needs fixes, Active, Draft, Archived; no separate status dropdown; filters Source, Category, Stock, plus Columns and Export; Review & link banner; Add product; rows show name, SKU and category, status with a shop-fix note like 1 fix for TikTok Shop and a Fix button that opens Needs fixes for just that product, base price, stock with Low in 3 shops / Out in 2 shops when a shop\u2019s own warehouse runs low (hover for each shop), linked listings, short updated date (hover for the full time); bulk bar Validate, Assign Category, Put on channels, Remove from channels, Archive), Categories (folder tree up to 3 levels; Configure: Name and place, What every product here needs, Where it goes on each marketplace; Attribute library tab), Brands (Known on marketplaces switches). Product editor tabs: Overview, Pricing, Variants & inventory, Shops (every shop with its listing, Edit or Add to shop), Shipping, SEO, Up-sell, Activity; the Status card also lists Needed to sell on your shops (e.g. Choose category, Map brand, Add weight) with a button to each fix; for a saved single product, Inventory shows on hand per warehouse; Update stock (or tapping a number) opens a box right on the product to add, remove or set a count in any warehouse, variants included, logged with a reason, and Stock history lists recent changes (opening stock is typed only when creating the product); Where it\u2019s sold sets up the listings.',
    summary: (c) => { c = c || {}; return pl(n0(c.fix), 'product needs', 'products need') + ' a fix, ' + pl(n0(c.pending), 'shop listing') + ' waiting in Review & link.'; },
    tour: (c) => { c = c || {}; const f = n0(c.fix), r = n0(c.pending);
      const all = [
      { go: 'products', target: '[data-tour="pm-settings"]', pad: 4, title: '1 \u00b7 Categories', text: 'You set this up once. It\u2019s under **Product settings** at the top of Products. Product details (like Net weight) are the second tab.' },
      { go: 'categories', target: '[data-tour="cat-tree"]', title: 'Parents and categories', text: 'A **parent** like Food groups categories, and products sit in the last level. Each category says which details every product needs.' },
      { go: 'categories', target: '[data-tour="cat-add"]', pad: 4, title: 'Add a category inside another', text: 'Press **{target}** on a row to add a category inside it. It starts with the parent\u2019s details and marketplace categories.' },
      { go: 'categories', target: '[data-tour="cat-map"]', pad: 4, title: 'Map to marketplaces', text: 'Each category points to a Shopee, Lazada and TikTok Shop category. **Amber** means not mapped yet: products there can\u2019t go live on that marketplace.' },
      { go: 'products', target: '[data-tour="pm-settings"]', pad: 4, title: '2 \u00b7 Brands', text: 'In the same **Product settings** menu: **Brands**.' },
      { go: 'brands', target: '[data-tour="br-list"]', title: 'Brands marketplaces know', text: 'Marketplaces need each product\u2019s brand. Edit a brand and turn a marketplace on once it has approved it.' },
      { go: 'brands', target: '[data-tour="br-map"]', pad: 4, title: 'Known on marketplaces', text: '**Green** means that marketplace knows the brand. **Grey** means not yet: its products can\u2019t go live there.' },
      { go: 'products', target: '[data-tour="pm-title"]', pad: 4, title: '3 \u00b7 Products', text: 'Your catalog lives here. Press **Products** in the menu to come back any time.' },
      { go: 'products', target: '[data-tour="pr-review"]', when: r > 0, pad: 4, title: 'Bring products in', text: pl(r, 'listing') + ' from your shops ' + (r === 1 ? 'is' : 'are') + ' waiting. **Review & link** turns them into products, nothing retyped.' },
      { go: 'products', target: '[data-tour="pr-create"]', pad: 4, title: r > 0 ? 'Or add one yourself' : 'Add a product', text: '**Add product** opens an empty product: name, SKU, photos, price and the category details.' },
      { go: 'products', target: '[data-tour="pr-list"]', title: 'Your catalog', text: 'One row per product, with its price, stock and the channels it\u2019s on. Click a row to open it.' },
      { go: 'editor', target: '[data-tour="ed-where"]', title: '4 \u00b7 Sell it on channels', text: 'Inside a product, **Where it\u2019s sold** sets up one listing per channel. Publish a listing once the product is **Active**.' },
      { go: 'fix', target: '[data-tour="pr-fix"]', title: '5 \u00b7 Needs fixes', text: (f ? pl(f, 'product needs', 'products need') + ' something before going live everywhere. Each fix has a button that takes you straight there.' : 'Everything is ready. If a marketplace ever asks for more, it shows up here.') + ' It\u2019s a tab in **Products**.' },
      { go: 'products', target: '[data-tour="pm-shops"]', title: '6 \u00b7 One shop at a time', text: 'Pick a shop to see each product there: its status, price and stock on that shop. **Edit** changes only that shop\u2019s listing.' },
            Object.assign({}, END, { go: 'products' })];
      const pick = (keys) => all.filter((s0) => keys.some((k) => s0.target === '[data-tour="' + k + '"]'));
      const PAGES = { categories: ['Categories', ['cat-tree', 'cat-add', 'cat-map']], brands: ['Brands', ['br-list', 'br-map']], products: ['Products', ['pr-review', 'pr-create', 'pm-shops', 'pr-list', 'pr-fix']] };
      const pg = PAGES[c.from] || PAGES.products;
      const only = pick(pg[1]).map((s0) => (s0.go === 'fix' || c.from !== 'products' ? s0 : Object.assign({}, s0, { go: undefined }))).concat([Object.assign({}, END, { go: c.from === 'products' ? 'products' : undefined, title: 'That\u2019s ' + pg[0], text: 'Press **Page guide** to watch again, and pick **Whole Products flow** to see how every page fits together.' })]);
      return [{ title: 'What would you like to see?', text: 'A quick look at **' + pg[0] + '**, or the whole Products flow from setting up categories to selling on every channel (about two minutes).', choices: [{ label: 'Just this page', steps: only }, { label: 'Whole Products flow', steps: [{ title: 'Let me walk you through Products', text: 'From setting up categories to selling on every channel. I\u2019ll open each page and show you where it is in the menu.' }].concat(all) }] }]; },
  };

    G.warehouses = {
    title: 'Warehouses', noun: 'stock', ask: 'How does the Warehouses page work?',
    intro: (c) => { c = c || {}; const lo = n0(c.low), ou = n0(c.out); return 'This page shows where your stock is and keeps every change on record. **On hand** is on the shelf, **Reserved** is held for orders not shipped yet, and **Available** is what shops can still sell.' + (lo || ou ? '\n\n' + (ou ? pl(ou, 'product is', 'products are') + ' out of stock' : '') + (lo && ou ? ' and ' : '') + (lo ? pl(lo, 'product is', 'products are') + ' running low' : '') + '.' : '\n\nNothing is low or out of stock.'); },
    sections: [
      { kind: 'flow', title: 'How stock moves', items: [
        ['Opening stock', 'You, once per warehouse', 'Record what\u2019s on the shelf when you start using a warehouse.', '#FF5F00', 'Record opening stock'],
        ['Received / removed', 'You', 'New deliveries, damaged or expired goods, or a stock count.', '#10b981', 'Update \u2192 Add, Remove or Set count'],
        ['Reserved by an order', 'Automatic', 'A confirmed order holds its units, so Available goes down.', '#f59e0b', 'Ship the order'],
        ['Shipped', 'Automatic', 'On hand goes down and the change is logged.', '#3b82f6', 'Nothing'],
        ['Moved', 'You', 'Send stock to another warehouse or to Shopee / Lazada fulfilment.', '#8b5cf6', 'Transfer stock'],
      ] },
      { kind: 'list', title: 'Words on this page', items: [['On hand', 'Units physically on the shelf. Goes up when you receive stock, down when an order ships or you remove stock.'], ['Reserved', 'Units held for orders that are confirmed but not shipped yet. Still on the shelf, but already promised to a customer.'], ['Available', 'On hand minus Reserved: what shops can still sell. Marketplaces and your website show this number.'], ['Low stock alert', 'Products with fewer available units than this number count as low, everywhere in the store.'], ['Shop warehouse', 'The warehouse a shop sells from by default. A product listing can pick another one.'], ['Managed by Shopee / Lazada', 'Their fulfilment warehouses. Stock there is synced from the marketplace and can\u2019t be adjusted here.']] },
      { kind: 'list', title: 'How the three numbers change', items: [['You receive 20 units', 'On hand +20 · Available +20'], ['A customer\u2019s order is confirmed (2 units)', 'Reserved +2 · Available \u22122 · On hand stays the same'], ['That order ships', 'On hand \u22122 · Reserved \u22122 · Available stays the same'], ['That order is cancelled instead', 'Reserved \u22122 · Available +2']] },
      { kind: 'steps', title: 'Received new stock?', items: ['Open the warehouse from its card.', 'Find the product with Find a product or SKU.', 'Press Update, choose Add, type the quantity and pick a reason like Received from supplier.', 'Save. Every shop that sells from this warehouse updates, and the change is in Stock activity.'] },
      { kind: 'steps', title: 'Starting a new warehouse', items: ['On the main Warehouses page, press the Add warehouse tile after your warehouse cards.', 'Open its card and press Record opening stock.', 'Type what\u2019s on the shelf and press Record stock.', 'Open Shop warehouses to choose which shops sell from it.'] },
    ],
    todo: () => [],
    faqs: [
      ['Why is Available lower than On hand?', 'Some units are **reserved** for orders that are confirmed but not shipped yet. They become free again if the order is cancelled.'],
      ['How do I see what happened to one product?', 'Open **Stock activity** and click the product\u2019s name, or search its SKU. You can also filter by warehouse, type and date, and **Export** the list.'],
      ['How do I move stock to another warehouse?', 'Press **Transfer stock**, choose From, To, the product and how many. Both warehouses update and it shows in **Stock activity**.'],
      ['Which warehouse does Shopee sell from?', 'See **Shop warehouses** under the warehouse cards. A product\u2019s listing can override it under **Where it\u2019s sold \u2192 Stock source**.'],
      ['When is stock \u201clow\u201d?', 'When fewer units than the **Low stock alert** number are available. It\u2019s the same rule on Products and Home. Change it on the main Warehouses page, above the warehouse cards.'],
      ['Why can\u2019t I adjust Fulfilled by Shopee?', 'That stock is managed by Shopee and synced from there. Send stock in with **Transfer stock**.'],
    ],
    extra: 'Header: Page guide, Stock activity, Transfer stock. Main page shows warehouses only, no products and no KPI tiles: a summary line (locations, total units), an amber alert strip when something is low or out with one button per warehouse that opens it already filtered, Low stock alert, one card per warehouse drawn as a small warehouse building (roof colour: orange = own, violet = Managed by Shopee / Lazada, grey = partner warehouse or fulfilment company; more boxes inside = more stock; shutter closed = empty), tag (Default / Managed by / type), n out / n low, units and SKUs, Sells: shops, View stock; a dashed Add warehouse tile (the only Add warehouse button); Shop warehouses + Change. Clicking a card opens that warehouse: the title becomes a breadcrumb (Warehouses > warehouse name with a dropdown to switch, plus its tag) and the line under it shows code, type and address; KPIs for that warehouse only (Units on hand, Reserved for orders, Low stock, Out of stock; clicking Low stock or Out of stock filters the table, a chip shows the active filter and clears it), Products in this warehouse with Record opening stock (own warehouse), note for marketplace warehouses, Find a product or SKU, table On hand / Reserved / Available / Status / Update (locked to the warehouse you are in). A warehouse with no stock yet shows one empty state: Record opening stock for your own warehouse, Send stock here for Shopee / Lazada. Add warehouse asks for the type (Own warehouse, Partner warehouse, Fulfilment company), which sets the roof colour. Stock activity drawer: search, warehouse, date range, type chips, click a product for its history, Export CSV, grouped by day.',
    summary: (c) => { c = c || {}; return n0(c.out) + ' out of stock, ' + n0(c.low) + ' low.'; },
    tour: (c) => { c = c || {}; const lo = n0(c.low), ou = n0(c.out); return [
      { go: 'all', title: 'Let me show you Warehouses', text: 'Where your stock sits, what\u2019s held for orders, how to change it and where every change is recorded. About two minutes.' },
      { go: 'all', target: '[data-tour="wh-low"]', pad: 4, title: 'Low stock alert', text: 'A product turns **Low stock** when fewer than this many units are available. Products, Home and this page all use the same number.' },
      { go: 'all', target: '[data-tour="wh-list"]', title: 'Your warehouses', text: 'Each card is one warehouse. The roof colour shows who runs it, the boxes inside show how full it is, and red or amber counts show where something needs attention. Click a card to see its products.' },
      { go: 'all', target: '[data-tour="wh-shops"]', pad: 4, title: 'Which shop sells from where', text: 'Each shop takes stock from one warehouse. **Change** sets it. A product\u2019s listing can still pick another one under **Stock source**.' },
      { go: 'hq', target: '[data-tour="wh-find"]', pad: 4, title: 'Inside a warehouse', text: 'This is **Kak Aina HQ** opened from its card. Type a name or SKU to find a product here. Click **Warehouses** at the top to go back, or the warehouse name to switch to another one.' },
      { go: 'hq', target: '[data-tour="wh-kpis"]', title: 'This warehouse at a glance', text: 'These numbers are for the warehouse you opened. Click **Low stock** or **Out of stock** to list just those products; click again or the chip to clear it.' },
      { go: 'hq', target: '[data-tour="wh-table"]', title: 'Three numbers per product', text: '**On hand** = units on the shelf right now. **Reserved** = units held for orders that are confirmed but not shipped yet. **Available** = On hand \u2212 Reserved: what your shops can still sell.' },
      { go: 'hq', target: '[data-tour="wh-table"]', title: 'An example', text: 'Sambal Nyet at Kak Aina HQ: **30 on hand**, 4 waiting in confirmed orders = **4 reserved**, so **26 available**. When those orders ship, On hand drops to 26 and Reserved goes back to 0. If one is cancelled, its units become available again.' },
      { go: 'hq', target: '[data-tour="wh-adjust"]', pad: 4, title: 'Received or lost stock?', text: '**Update** adds, removes or sets a counted quantity, with a reason. You see the new number before you save.' },
      { go: 'hq', target: '[data-tour="wh-opening"]', pad: 4, title: 'Starting a warehouse', text: 'Inside your own warehouse, **Record opening stock** sets the first count for products that don\u2019t have one there yet.' },
      { go: 'ext', target: '[data-tour="wh-ext"]', pad: 4, title: 'Marketplace warehouses', text: '**Fulfilled by Shopee** and **Lazada Fulfilment** are run by the marketplace. Their stock is synced from there, so you can\u2019t adjust it here.' },
      { go: 'all', target: '[data-tour="wh-transfer"]', pad: 4, title: 'Move stock', text: '**Transfer stock** moves units between your warehouses, or sends them to Shopee or Lazada fulfilment. Both sides update.' },
      { go: 'activity', target: '[data-tour="wh-act-filters"]', title: 'Every change, on record', text: '**Stock activity** lists received, removed, counted, transferred and shipped stock by day. Search, filter by warehouse, type or date, click a product for its history and **Export** the list.' },
      Object.assign({}, END, { go: 'close' })]; },
  };
    G.customers = {
    title: 'Customers', noun: 'customers', ask: 'How does the Customers page work?',
    intro: (c) => { c = c || {}; return 'Everyone who bought from you is here, built from your orders on every channel. Open a customer to see their orders, contact, tags and notes.' + (n0(c.dups) ? '\n\n**' + pl(n0(c.dups), 'customer looks', 'customers look') + ' like the same person on two channels.** Review and merge them.' : ''); },
    sections: [
      { kind: 'list', title: 'Words on this page', items: [['Repeat buyer', '2 or more orders.'], ['New', 'First order in the last 30 days.'], ['Not back', 'No order in the last 60 days. A good list for a come-back offer.'], ['Hidden by Shopee', 'Marketplaces don\u2019t share buyer phone numbers or emails. Reply in that marketplace\u2019s chat.'], ['Merge', 'Joins the same person from two channels into one customer, with all orders, tags and notes.']] },
      { kind: 'steps', title: 'Find who to win back', items: ['Pick Not back · 60+ days.', 'Open a customer to see what they bought.', 'Add a tag like Raya regular so you can find them again.', 'Export CSV to use the list in your WhatsApp or email tool.'] },
    ],
    todo: () => [],
    faqs: [
      ['Why can\u2019t I see the phone number?', 'Shopee, Lazada and TikTok Shop hide buyer contact details. Website and WhatsApp orders keep them.'],
      ['How are duplicates found?', 'Same name and same city on different channels. Nothing merges by itself: you choose **Merge** or **Not the same**.'],
      ['Who sees tags and notes?', 'Only your team. Customers never see them.'],
    ],
    extra: 'Header: Page guide, Export CSV. Duplicate banner + Review dialog (Merge / Not the same). Search (name, phone, email, order, tag), channel filter, groups (All, Repeat buyers, New · 30 days, Not back · 60+ days, With notes or tags). Table: Customer (badge), Contact or Hidden by marketplace, Channels, Orders, Total spent, Last order (relative), Tags. Profile drawer: channels, stats, duplicate card, contact (copy) or hidden note, tags (add, suggestions, remove), note, orders.',
    summary: (c) => { c = c || {}; return n0(c.total) + ' customers, ' + n0(c.dups) + ' possible duplicates.'; },
    tour: (c) => { c = c || {}; const d = n0(c.dups); return [
      { go: 'list', title: 'Let me show you Customers', text: 'Everyone who bought from you, from every channel, in one list.' },
      { go: 'list', target: '[data-tour="cu-segs"]', pad: 4, title: 'Quick groups', text: 'Pick a group here: **Repeat buyers**, **New** or **Not back · 60+ days**. Ready-made lists for a thank-you or a come-back offer.' },
      { go: 'list', target: '[data-tour="cu-table"]', title: 'One row per customer', text: 'Contact, channels, orders, **total spent** and **last order**. \u201cHidden by Shopee\u201d means the marketplace keeps their contact private.' },
      { go: 'profile', target: '[aria-label="Note about this customer"]', title: 'Tags and notes', text: 'Open a customer to add tags like **Wholesale** and a private note. Only your team sees them.' },
      { go: 'close', target: '[data-tour="cu-export"]', pad: 4, title: 'Take the list with you', text: '**Export CSV** downloads the customers you\u2019re looking at, with tags and notes.' },
      END]; },
  };
  window.SCREEN_GUIDES = G;
})();
