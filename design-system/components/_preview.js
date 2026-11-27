/* Card preview loader. Loads React + Babel, then every DS component source into one scope and exposes them on window,
   then runs the card's <script type="text/kd"> blocks (JSX). (The compiled _ds_bundle.js replaces this once the project is a Design System.) */
(function () {
  var base = document.currentScript.src.replace(/_preview\.js.*$/, ''), extra = (document.currentScript.getAttribute('data-extra') || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
  var SRC = ['display/Icon.jsx', 'actions/Button.jsx', 'actions/IconButton.jsx', 'actions/SegmentedControl.jsx', 'actions/Tabs.jsx', 'forms/TextField.jsx', 'forms/Select.jsx', 'forms/Switch.jsx', 'forms/Checkbox.jsx', 'display/Badge.jsx', 'display/DeltaChip.jsx', 'display/ChannelDot.jsx', 'display/Card.jsx', 'display/StatCard.jsx', 'display/ChannelBar.jsx', 'feedback/Toast.jsx', 'feedback/Modal.jsx', 'feedback/Drawer.jsx', 'agent/AgentButton.jsx', 'agent/AgentNudge.jsx', 'agent/TaskRow.jsx', 'agent/ApprovalCard.jsx'];
  function load(u) { return new Promise(function (r, j) { var s = document.createElement('script'); s.src = u; s.onload = r; s.onerror = j; document.head.appendChild(s); }); }
  window.KD = (async function () {
    var strip = function (t) { return t.replace(/^\s*import[^\n]*\n/gm, '').replace(/^export\s+/gm, '') + '\n'; };
    var srcs = Promise.all(SRC.map(function (p) { return fetch(base + p).then(function (r) { return r.text(); }); }).concat(extra.map(function (p) { return fetch(p).then(function (r) { return r.text(); }); })));
    await Promise.all([load('https://unpkg.com/react@18.3.1/umd/react.production.min.js').then(function () { return load('https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js'); }), load('https://unpkg.com/@babel/standalone@7.29.0/babel.min.js')]);
    var code = (await srcs).map(strip).join('');
    var names = Array.from(code.matchAll(/^function\s+([A-Z]\w*)/gm)).map(function (m) { return m[1]; });
    var out = Babel.transform(code, { presets: ['react'] }).code;
    var reg = new Function('React', out + '\nreturn {' + names.join(',') + '};')(React);
    Object.assign(window, reg);
    document.querySelectorAll('script[type="text/kd"]').forEach(function (s) { new Function('React', 'ReactDOM', Babel.transform(s.textContent, { presets: ['react'] }).code)(React, ReactDOM); });
    return reg;
  })();
})();
