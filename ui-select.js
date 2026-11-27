/* Kedai select menus: every single-choice <select> opens the design-system option list instead of the
   browser's own popup. The real <select> stays in place, so forms, React state and keyboard focus are unchanged.
   Touch devices keep the native picker. */
(function () {
  if (typeof window === 'undefined' || window.__kedaiSelect) return;
  window.__kedaiSelect = true;
  var coarse = false; try { coarse = window.matchMedia('(pointer: coarse)').matches; } catch (e) {}
  var CHEV = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748B' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")";
  var css = '' +
    'select:not([multiple]):not([size]):not([data-native]){-webkit-appearance:none!important;appearance:none!important;background-image:' + CHEV + '!important;background-repeat:no-repeat!important;background-position:right 10px center!important;background-size:16px 16px!important;padding-right:34px!important;cursor:pointer}' +
    'select:not([multiple]):not([size]):not([data-native]):disabled{cursor:not-allowed;opacity:.6}' +
    'select[data-ks-open]{border-color:#FF5F00!important;box-shadow:0 0 0 3px rgba(255,95,0,.14)!important}' +
    '.ks-pop{position:fixed;z-index:2147483000;box-sizing:border-box;min-width:180px;max-width:min(420px,calc(100vw - 16px));max-height:320px;overflow-y:auto;overscroll-behavior:contain;padding:6px;border:1px solid hsl(240 12% 92%);border-radius:10px;background:#fff;box-shadow:0 12px 32px hsl(223 40% 8% / .14);font-family:"Be Vietnam Pro",Inter,system-ui,sans-serif;color:hsl(0 0% 4%);outline:none}' +
    '.ks-pop[data-dark]{background:#1C2230;border-color:#2B3345;color:#E6E9EF}' +
    '.ks-grp{padding:8px 10px 4px;font-size:11.5px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#64748B}' +
    '.ks-opt{display:flex;align-items:center;gap:10px;min-height:36px;padding:7px 10px;border-radius:6px;font-size:14px;line-height:1.35;cursor:pointer;user-select:none}' +
    '.ks-opt span{flex:1;min-width:0;overflow-wrap:anywhere}' +
    '.ks-opt[data-active]{background:hsl(0 0% 96%)}' +
    '.ks-pop[data-dark] .ks-opt[data-active]{background:#262E3F}' +
    '.ks-opt[aria-selected="true"]{color:#C2410C;font-weight:600}' +
    '.ks-pop[data-dark] .ks-opt[aria-selected="true"]{color:#FF8A3D}' +
    '.ks-opt[aria-selected="true"]::after{content:"";flex:none;width:16px;height:16px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23000\' stroke-width=\'2.5\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M20 6 9 17l-5-5\'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23000\' stroke-width=\'2.5\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M20 6 9 17l-5-5\'/%3E%3C/svg%3E") center/contain no-repeat}' +
    '.ks-opt[aria-disabled="true"]{opacity:.45;cursor:not-allowed}' +
    '.ks-sep{height:1px;margin:4px 0;background:hsl(240 12% 92%)}';
  function addCss() { if (document.getElementById('ks-css')) return; var st = document.createElement('style'); st.id = 'ks-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st); }
  var pop = null, cur = null, opts = [], act = -1, typed = '', typedT = 0;
  var setVal = (function () { try { return Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set; } catch (e) { return null; } })();
  function eligible(el) { return el && el.tagName === 'SELECT' && !el.multiple && !(el.size > 1) && !el.hasAttribute('data-native') && !coarse; }
  function close(refocus) {
    if (!pop) return; var s = cur; pop.remove(); pop = null; cur = null; opts = []; act = -1;
    if (s) { s.removeAttribute('data-ks-open'); s.setAttribute('aria-expanded', 'false'); if (refocus) try { s.focus({ preventScroll: true }); } catch (e) {} }
    window.removeEventListener('scroll', onScroll, true); window.removeEventListener('resize', onResize);
  }
  function choose(i) {
    var o = opts[i]; if (!o || o.disabled) return; var s = cur;
    close(true);
    if (s.value === o.value) return;
    if (setVal) setVal.call(s, o.value); else s.value = o.value;
    s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function mark(i, scroll) {
    var items = pop ? pop.querySelectorAll('.ks-opt') : []; act = i;
    for (var k = 0; k < items.length; k++) { if (+items[k].getAttribute('data-i') === i) { items[k].setAttribute('data-active', ''); pop.setAttribute('aria-activedescendant', items[k].id); if (scroll) items[k].scrollIntoView({ block: 'nearest' }); } else items[k].removeAttribute('data-active'); }
  }
  function step(d) { if (!opts.length) return; var i = act; for (var n = 0; n < opts.length; n++) { i = (i + d + opts.length) % opts.length; if (!opts[i].disabled) break; } mark(i, true); }
  function place() {
    if (!pop || !cur) return; var r = cur.getBoundingClientRect(), vh = window.innerHeight, vw = window.innerWidth;
    pop.style.minWidth = Math.max(180, Math.round(r.width)) + 'px'; pop.style.maxHeight = '320px';
    var h = pop.offsetHeight, below = vh - r.bottom - 14, above = r.top - 14, down = below >= Math.min(h, 240) || below >= above;
    pop.style.maxHeight = Math.max(120, Math.min(320, down ? below : above)) + 'px'; h = pop.offsetHeight;
    var top = down ? r.bottom + 6 : r.top - 6 - h, w = pop.offsetWidth, left = Math.min(Math.max(8, r.left), vw - w - 8);
    pop.style.top = Math.round(top) + 'px'; pop.style.left = Math.round(left) + 'px';
  }
  function onScroll(e) { if (pop && e.target !== pop && !(pop.contains && pop.contains(e.target))) close(false); }
  function onResize() { close(false); }
  function open(s) {
    close(false); addCss(); cur = s; opts = [];
    pop = document.createElement('div'); pop.className = 'ks-pop'; pop.setAttribute('role', 'listbox'); pop.setAttribute('data-dd-keep', ''); pop.tabIndex = -1;
    var lbl = s.getAttribute('aria-label') || (s.labels && s.labels[0] && s.labels[0].textContent) || ''; if (lbl) pop.setAttribute('aria-label', lbl.trim());
    try { if (s.closest('[data-theme="dark"]')) pop.setAttribute('data-dark', ''); } catch (e) {}
    var uid = 'ks' + Math.random().toString(36).slice(2, 7), lastGroup = null;
    Array.prototype.forEach.call(s.options, function (o, i) {
      if (o.hidden) return;
      var g = o.parentElement && o.parentElement.tagName === 'OPTGROUP' ? o.parentElement : null;
      if (g && g !== lastGroup) { var gh = document.createElement('div'); gh.className = 'ks-grp'; gh.textContent = g.label; pop.appendChild(gh); }
      lastGroup = g;
      var idx = opts.length; opts.push({ value: o.value, disabled: o.disabled || (g && g.disabled) });
      var el = document.createElement('div'); el.className = 'ks-opt'; el.id = uid + '-' + idx; el.setAttribute('role', 'option'); el.setAttribute('data-i', idx);
      el.setAttribute('aria-selected', i === s.selectedIndex ? 'true' : 'false'); if (opts[idx].disabled) el.setAttribute('aria-disabled', 'true');
      var t = document.createElement('span'); t.textContent = o.textContent; el.appendChild(t);
      el.addEventListener('mousemove', function () { if (act !== idx) mark(idx, false); });
      el.addEventListener('mousedown', function (e) { e.preventDefault(); });
      el.addEventListener('click', function () { choose(idx); });
      pop.appendChild(el);
    });
    document.body.appendChild(pop);
    s.setAttribute('data-ks-open', ''); s.setAttribute('aria-expanded', 'true'); s.setAttribute('aria-haspopup', 'listbox');
    place();
    var sel = -1; Array.prototype.some.call(pop.querySelectorAll('.ks-opt'), function (el) { if (el.getAttribute('aria-selected') === 'true') { sel = +el.getAttribute('data-i'); return true; } return false; });
    mark(sel >= 0 ? sel : 0, true);
    window.addEventListener('scroll', onScroll, true); window.addEventListener('resize', onResize);
  }
  function typeAhead(ch) {
    var now = Date.now(); typed = now - typedT > 700 ? ch : typed + ch; typedT = now;
    var items = pop.querySelectorAll('.ks-opt'), q = typed.toLowerCase();
    for (var k = 0; k < items.length; k++) { var i = +items[k].getAttribute('data-i'); if (!opts[i].disabled && items[k].textContent.trim().toLowerCase().indexOf(q) === 0) { mark(i, true); return; } }
  }
  document.addEventListener('mousedown', function (e) {
    var s = e.target && e.target.closest ? e.target.closest('select') : null;
    if (pop && !(pop.contains(e.target)) && s !== cur) close(false);
    if (!eligible(s) || s.disabled || e.button !== 0) return;
    e.preventDefault();
    if (pop && cur === s) { close(true); return; }
    try { s.focus({ preventScroll: true }); } catch (x) {}
    open(s);
  }, true);
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (pop && cur) {
      if (e.key === 'ArrowDown') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); step(-1); }
      else if (e.key === 'Home') { e.preventDefault(); act = -1; step(1); }
      else if (e.key === 'End') { e.preventDefault(); act = 0; step(-1); }
      else if (e.key === 'Enter' || e.key === ' ') { if (e.key === ' ' && typed && Date.now() - typedT < 700) { e.preventDefault(); typeAhead(' '); return; } e.preventDefault(); choose(act); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
      else if (e.key === 'Tab') { close(false); }
      else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); typeAhead(e.key); }
      return;
    }
    if (eligible(t) && !t.disabled && (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'F4')) { e.preventDefault(); open(t); }
  }, true);
  document.addEventListener('focusout', function (e) { if (pop && e.target === cur) setTimeout(function () { if (pop && document.activeElement !== cur && !pop.contains(document.activeElement)) close(false); }, 0); }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addCss); else addCss();
})();
