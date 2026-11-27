/* One read-aloud voice for DisWeb: the Page guide (Page Tour) and ECH Agent's Daily briefing (Agent Today) both speak through this,
   so they always use the same voice and settings (en-GB, rate 1.02, pitch 1.1, UK female voice when the browser has one).
   Waits for the browser's voice list before the first sentence (otherwise the first read falls back to the default voice)
   and reads sentence by sentence (long single utterances get cut off in Chrome). */
(function () {
  if (window.DWVoice) return;
  const ss = window.speechSynthesis;
  const ok = !!ss && typeof SpeechSynthesisUtterance !== 'undefined';
  const RATE = 1.02, PITCH = 1.1, LANG = 'en-GB';
  let tok = 0, endCur = null;
  const supersede = () => { const f = endCur; endCur = null; if (f) { try { f(); } catch (e) {} } };
  const pick = () => {
    const vs = (ok && ss.getVoices()) || [];
    return vs.find((x) => /^en[-_]GB/i.test(x.lang) && /female|libby|sonia|serena|kate/i.test(x.name)) || vs.find((x) => /^en[-_]GB/i.test(x.lang)) || vs.find((x) => /^en/i.test(x.lang)) || null;
  };
  const ready = () => new Promise((res) => {
    if (!ok || (ss.getVoices() || []).length) return res();
    let done = false;
    const fin = () => { if (done) return; done = true; try { ss.removeEventListener('voiceschanged', fin); } catch (e) {} res(); };
    try { ss.addEventListener('voiceschanged', fin); } catch (e) {}
    setTimeout(fin, 900);
  });
  if (ok) { try { ss.getVoices(); } catch (e) {} }
  const chunks = (text) => {
    const flat = String(text || '').replace(/\s+/g, ' ').trim();
    const sents = flat ? flat.split(/(?<=[.!?…]["'’”)\]]*)\s+/) : [];
    const out = [];
    sents.map((s) => s.trim()).filter(Boolean).forEach((s) => {
      const parts = s.length > 220 ? s.split(/(?<=,)\s+/) : [s];
      parts.forEach((p) => { if (out.length && (out[out.length - 1] + ' ' + p).length <= 180) out[out.length - 1] += ' ' + p; else out.push(p); });
    });
    return out;
  };
  function speak(text, o) {
    o = o || {};
    if (!ok) { if (o.onend) o.onend(); return false; }
    supersede();
    const my = ++tok;
    let ended = false; const end = () => { if (ended) return; ended = true; if (endCur === end) endCur = null; if (o.onend) o.onend(); };
    endCur = end;
    try { ss.cancel(); } catch (e) {}
    ready().then(() => {
      if (my !== tok) return;
      const parts = chunks(text), v = pick();
      if (!parts.length) return end();
      parts.forEach((p, i) => {
        const u = new SpeechSynthesisUtterance(p), last = i === parts.length - 1;
        u.lang = LANG; u.rate = RATE; u.pitch = PITCH; if (v) u.voice = v;
        u.onend = () => { if (last && my === tok) end(); };
        u.onerror = () => { if (my !== tok) return; tok++; try { ss.cancel(); } catch (e) {} end(); };
        try { ss.speak(u); } catch (e) {}
      });
    });
    return true;
  }
  function cancel() { tok++; try { if (ok) ss.cancel(); } catch (e) {} supersede(); }
  window.DWVoice = { ok, speak, cancel, pause: () => { try { if (ok) ss.pause(); } catch (e) {} }, resume: () => { try { if (ok) ss.resume(); } catch (e) {} } };
})();
