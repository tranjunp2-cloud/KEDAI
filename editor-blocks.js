/* Sections the Editor's Components tab inserts into the demo website (assets/demo-site.html).
   Copy mirrors Build-WebStore- src/lib/ai/add-section.ts + add-section-content/en.ts; styling uses the
   demo site's own classes/tokens so new sections look native. Blocks with no code defaults use placeholders. */
(function () {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const P = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'
  };
  const ic = (n, s) => '<svg width="' + (s || 16) + '" height="' + (s || 16) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || '') + '</svg>';
  const WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  const MAP_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.8!2d101.69!3d3.14!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwMDgnMjQuMCJOIDEwMcKwNDEnMjQuMCJF!5e0!3m2!1sen!2smy!4v1';

  const CSS = `
#pw-drop-marker{position:fixed;z-index:9999;height:0;pointer-events:none;display:none}
#pw-drop-marker .pw-dm-bar{position:absolute;left:0;right:0;top:-2px;height:4px;border-radius:4px;background:#0ea5e9;box-shadow:0 0 8px rgba(14,165,233,.5)}
#pw-drop-marker .pw-dm-label{position:absolute;left:50%;top:-14px;transform:translateX(-50%);padding:4px 12px;border-radius:12px;background:#0ea5e9;color:#fff;font-size:12px;font-weight:600;line-height:20px;white-space:nowrap}
.pwb{position:relative}
.pwb p{margin:0}
.pwb figure{margin:0}
.pwb h2{margin:.25em 0 .35em;font:700 clamp(32px,4vw,48px)/1.12 VioraSerif,serif;letter-spacing:-.015em;color:var(--text)}
.pwb h3{margin:0;font:600 20px/1.3 VioraSans,system-ui,sans-serif;color:var(--text)}
.pwb .section-head{margin:0 auto 48px}
.pwb .section-head > p:not(.eyebrow):not(.section-label){color:var(--muted);font-size:17px;line-height:1.6}
.pwb-narrow{width:min(816px,100%)}
.pwb-center{text-align:center}
.pwb.pwb-narrow > p:not(.section-label){font-size:18px;line-height:1.75;color:var(--muted)}
.pwb.pwb-narrow > p + p{margin-top:16px}
.pwb-wrap{width:min(1232px,100%);margin:0 auto}
.pwb-band{padding:80px 24px;background:var(--surface)}
.pwb-grid{display:grid;gap:24px;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))}
.pwb-card{padding:32px;border:1px solid rgba(var(--brand-primary-rgb),.1);border-radius:var(--radius-lg);background:#fff}
.pwb .pwb-card > p:not([class]){margin-top:10px;color:var(--muted);font-size:15px;line-height:1.65}
.pwb-ico{display:grid;place-items:center;width:52px;height:52px;margin-bottom:20px;border-radius:14px;background:rgba(var(--brand-primary-rgb),.08);font-size:24px;line-height:1}
.pwb .pwb-price{margin-top:20px;padding-top:16px;border-top:1px solid rgba(var(--brand-primary-rgb),.1);font-weight:700;color:var(--brand-primary)}
.pwb-price small{font-size:14px;font-weight:500;color:var(--muted)}
.pwb-ph{display:block;background:var(--surface)}
.pwb.pwb-cta h2{color:#fff}
.pwb.pwb-cta > p{max-width:600px;margin:0 auto 28px;color:rgba(255,255,255,.8);font-size:17px}
.pwb .pwb-quote > p:not([class]){margin:0;color:var(--text);font-size:16px;line-height:1.7}
.pwb-avatar{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:50%;background:rgba(var(--brand-primary-rgb),.12);color:var(--brand-primary)}
.pwb-quote .author strong{display:block;font-size:14px}
.pwb-quote .author small{display:block;color:var(--muted);font-size:13px}
.pwb-faq details{border-bottom:1px solid rgba(var(--brand-primary-rgb),.15)}
.pwb-faq details:first-child{border-top:1px solid rgba(var(--brand-primary-rgb),.15)}
.pwb-faq summary{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:22px 0;list-style:none;cursor:pointer;font-size:18px;font-weight:600;line-height:1.4}
.pwb-faq summary::-webkit-details-marker{display:none}
.pwb-faq summary::after{content:'+';flex:none;font-size:26px;font-weight:400;line-height:1;color:var(--brand-primary);transition:transform .2s}
.pwb-faq details[open] summary::after{transform:rotate(45deg)}
.pwb .pwb-faq details p{padding:0 40px 22px 0;color:var(--muted);line-height:1.7}
.pwb-stats{display:grid;gap:32px;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));text-align:center}
.pwb-stats strong{display:block;font:700 clamp(40px,4.5vw,56px)/1 VioraSerif,serif;color:var(--brand-primary)}
.pwb-stats span{display:block;margin-top:10px;color:var(--muted);font-size:15px}
.pwb-tl{position:relative;display:grid;gap:36px;margin:0;padding:0 0 0 40px;list-style:none}
.pwb-tl::before{content:'';position:absolute;left:7px;top:8px;bottom:8px;width:2px;background:rgba(var(--brand-primary-rgb),.18)}
.pwb-tl li{position:relative}
.pwb-tl li::before{content:'';position:absolute;left:-40px;top:2px;width:16px;height:16px;box-sizing:border-box;border:3px solid var(--brand-primary);border-radius:50%;background:var(--background)}
.pwb-year{display:block;margin-bottom:6px;color:var(--brand-primary);font-size:12px;font-weight:700;letter-spacing:.14em}
.pwb .pwb-tl p{margin-top:6px;color:var(--muted);line-height:1.7}
.pwb .gallery-grid > *{display:block;width:calc(50% - 8px);aspect-ratio:1;margin:0;border-radius:16px;object-fit:cover}
@media (min-width:768px){.pwb .gallery-grid > *{width:calc(33.333% - 11px)}}
@media (min-width:1024px){.pwb .gallery-grid > *{width:calc(25% - 12px)}}
.pwb-frame{position:relative;max-width:960px;margin:0 auto;overflow:hidden;border-radius:20px;background:#1c1b19}
.pwb-video{aspect-ratio:16/9}
.pwb-map{max-width:none;height:400px;background:var(--surface)}
.pwb-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.pwb-shield{position:absolute;inset:0}
.pwb-logos{display:flex;flex-wrap:wrap;justify-content:center;gap:16px}
.pwb-logos span{display:grid;place-items:center;flex:1 1 180px;max-width:240px;height:88px;border:1px dashed rgba(var(--brand-primary-rgb),.28);border-radius:14px;color:var(--muted);font-size:14px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.pwb-member{text-align:center}
.pwb-avatar-lg{width:88px;height:88px;margin:0 auto 20px}
.pwb .pwb-role{margin-top:6px;color:var(--brand-primary);font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.pwb-plan{display:flex;flex-direction:column}
.pwb-plan.is-pop{border:2px solid var(--brand-primary);box-shadow:0 24px 48px -24px rgba(var(--brand-primary-rgb),.45)}
.pwb-badge{align-self:flex-start;margin-bottom:16px;padding:4px 12px;border-radius:999px;background:var(--brand-primary);color:#fff;font-size:12px;font-weight:700}
.pwb .pwb-amount{margin-top:20px;font:700 40px/1 VioraSerif,serif;color:var(--text)}
.pwb-amount small{font:500 15px VioraSans,system-ui,sans-serif;color:var(--muted)}
.pwb-plan ul{display:grid;flex:1;align-content:start;gap:12px;margin:24px 0 28px;padding:0;list-style:none}
.pwb-plan li{display:flex;align-items:center;gap:10px;font-size:15px}
.pwb-plan li svg{flex:none;color:var(--brand-primary)}
.pwb-plan li.off{color:var(--muted);opacity:.6}
.pwb-plan li.off svg{color:var(--muted)}
.pwb-plan .button{width:100%}
.pwb-loc{display:grid;gap:24px;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))}
.pwb-loc > img,.pwb-loc > .pwb-ph{width:100%;height:100%;min-height:280px;border-radius:var(--radius-lg);object-fit:cover}
.pwb-info{display:grid;gap:14px;margin:20px 0 24px;padding:0;list-style:none}
.pwb-info li{display:flex;align-items:flex-start;gap:12px;color:var(--muted);font-size:15px;line-height:1.6}
.pwb-info svg{flex:none;margin-top:3px;color:var(--brand-primary)}
.pwb-product{display:block}
.pwb-product img,.pwb-product .pwb-ph{display:block;width:100%;aspect-ratio:1;border-radius:16px;object-fit:cover}
.pwb .pwb-product h3{margin-top:16px;font-size:18px}
.pwb .pwb-product p{margin-top:4px;color:var(--brand-primary);font-weight:700}
.pwb-feature{display:grid;gap:48px;align-items:center;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))}
.pwb-feature > img,.pwb-feature > .pwb-ph{width:100%;aspect-ratio:1;border-radius:24px;object-fit:cover}
.pwb .pwb-feature h3{font:700 clamp(28px,3vw,40px)/1.15 VioraSerif,serif}
.pwb .pwb-feature .pwb-amount{margin:12px 0 28px;font-size:24px;color:var(--brand-primary)}
.pwb-cat{display:block;overflow:hidden;border:1px solid rgba(var(--brand-primary-rgb),.082);border-radius:16px;background:#fff}
.pwb-cat img,.pwb-cat .pwb-ph{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}
.pwb-cat > div{padding:24px}
.pwb .pwb-cat h3{font:500 26px/1.2 VioraSerif,serif}
.pwb .pwb-cat p{margin-top:6px;color:var(--muted)}
.pwb-promo{overflow:hidden;padding:104px 24px;text-align:center;color:#fff;background:#39322b}
.pwb-promo > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pwb-promo::after{content:'';position:absolute;inset:0;background:rgba(0,0,0,.45)}
.pwb-promo-in{position:relative;z-index:1;max-width:720px;margin:0 auto}
.pwb.pwb-promo h2{margin:0 0 28px;color:#fff}
.pwb-contact{display:grid;gap:48px;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))}
.pwb .pwb-contact h2{margin-top:0}
.pwb .pwb-contact h2 + p{color:var(--muted);font-size:17px;line-height:1.6}
.pwb .pwb-form{gap:18px}
.pwb-field{display:grid;gap:8px}
.pwb-field label{font-size:14px;font-weight:700}
.pwb-field input,.pwb-field textarea,.pwb-nl input{width:100%;min-height:48px;box-sizing:border-box;padding:12px;border:1px solid #b9b5aa;border-radius:8px;background:#fff;color:var(--text);font:inherit}
.pwb-field textarea{min-height:120px;resize:vertical}
.pwb-form .button,.pwb-book .button{justify-self:start}
.newsletter.pwb .section-head{margin:0}
.pwb-nl{display:flex;flex:1;width:100%;max-width:448px}
.pwb-nl input{flex:1;border-radius:8px 0 0 8px}
.pwb-nl .button{border-radius:0 8px 8px 0}
@media (max-width:639px){.pwb-nl{flex-direction:column;gap:10px}.pwb-nl input,.pwb-nl .button{border-radius:8px}}
.pwb-book{display:grid;gap:20px}
.pwb-svc{display:grid;gap:12px}
.pwb-svc label{display:flex;align-items:center;gap:14px;padding:16px;border:1px solid rgba(var(--brand-primary-rgb),.18);border-radius:12px;cursor:pointer}
.pwb-svc label:has(input:checked){border-color:var(--brand-primary);background:rgba(var(--brand-primary-rgb),.05)}
.pwb-svc input{width:18px;height:18px;margin:0;accent-color:var(--brand-primary)}
.pwb-svc span{display:grid;flex:1;gap:2px}
.pwb-svc small{color:var(--muted);font-size:13px}
.pwb-svc b{color:var(--brand-primary)}
.pwb-two{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))}
.pwb-count{padding:72px 24px;text-align:center;color:#f7f5ef;background:var(--text)}
.pwb.pwb-count h2{margin:0 0 32px;color:#f7f5ef}
.pwb-units{display:flex;flex-wrap:wrap;justify-content:center;gap:16px}
.pwb-units > div{min-width:104px;padding:20px 12px;border-radius:16px;background:rgba(255,255,255,.08)}
.pwb-units strong{display:block;font:700 44px/1 VioraSerif,serif}
.pwb-units span{display:block;margin-top:8px;color:rgba(247,245,239,.7);font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.pwb-spacer{height:40px}
.pwb-divider{padding:24px}
.pwb-divider > div{display:flex;align-items:center;height:40px}
.pwb-divider span{display:block;width:100%;max-width:896px;height:1px;margin:0 auto;background:rgba(var(--brand-primary-rgb),.125)}
#pw-float{position:fixed;right:24px;bottom:24px;z-index:50;display:flex;flex-direction:column;align-items:flex-end;gap:12px}
.pwb-wa{display:flex;align-items:center;border-radius:999px;background:#25D366;color:#fff;box-shadow:0 10px 15px -3px rgba(0,0,0,.1),0 4px 6px -4px rgba(0,0,0,.1);transition:all .3s}
.pwb-wa:hover{transform:scale(1.05);box-shadow:0 20px 25px -5px rgba(0,0,0,.1),0 8px 10px -6px rgba(0,0,0,.1)}
.pwb-wa > span{display:flex;align-items:center;padding:12px 20px}
.pwb-wa svg{width:24px;height:24px}
.pwb-exp{max-width:0;overflow:hidden;white-space:nowrap;font-size:14px;font-weight:600;transition:all .3s}
.pwb-wa:hover .pwb-exp,.pwb-sw a:hover .pwb-exp{max-width:320px;margin-left:12px}
.pwb-sw{display:flex;flex-direction:column;align-items:flex-end;gap:12px}
.pwb-sw-cap{margin-bottom:4px;color:#94a3b8;font-size:12px;font-weight:500}
.pwb-sw a{display:flex;align-items:center;min-height:44px;box-sizing:border-box;padding:8px 12px;border:1px solid;border-radius:16px;box-shadow:0 14px 32px rgba(15,23,42,.18);backdrop-filter:blur(4px);transition:transform .2s}
.pwb-sw a:hover{transform:translateY(-2px)}
.pwb-sw a .pwb-exp{font-weight:500}
.pwb-sw-badge{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border:1px solid;border-radius:50%;background:rgba(255,255,255,.9);box-shadow:0 10px 24px rgba(15,23,42,.12)}
.pwh{position:relative;display:flex;align-items:center;overflow:hidden;min-height:75vh;color:var(--text);text-align:left}
@media (min-width:768px){.pwh{min-height:92vh}}
.pwh.pwh-minimal{min-height:0;padding-block:128px}
.pwh-c{position:relative;z-index:10;max-width:1152px;margin-inline:auto;padding-inline:24px}
@media (min-width:768px){.pwh-c{padding-inline:32px}}
@media (min-width:1024px){.pwh-c{padding-inline:48px}}
.pwh-tc{text-align:center}
.pwh-abs,.pwh-shade,.pwh-cbg,.pwh-mbg,.pwh-dots,.pwh-grad,.pwh-par{position:absolute;inset:0}
.pwh-shade,.pwh-dots,.pwh-blob{pointer-events:none}
.pwh-sh5{background:rgba(0,0,0,.5)}
.pwh-sh4{background:rgba(0,0,0,.4)}
.pwh-shp{background:linear-gradient(to top,rgba(0,0,0,.7) 0%,rgba(0,0,0,.3) 40%,rgba(0,0,0,.15) 100%)}
.pwh img.pwh-cover{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;object-position:center}
.pwh-blob{position:absolute;filter:blur(64px);background:radial-gradient(circle,var(--brand-primary,#0ea5e9) 0%,transparent 70%)}
.pwh-dots{opacity:.04;background-image:radial-gradient(var(--brand-primary,#0ea5e9) 1px,transparent 1px);background-size:24px 24px}
.pwh-cbg{background:radial-gradient(ellipse 80% 50% at 50% -20%,rgba(var(--brand-primary-rgb),.094) 0%,transparent 60%),radial-gradient(ellipse 60% 40% at 80% 80%,rgba(var(--brand-primary-rgb),.063) 0%,transparent 50%)}
.pwh-mbg{background:radial-gradient(ellipse 60% 50% at 50% 50%,rgba(var(--brand-primary-rgb),.05) 0%,transparent 70%)}
.pwh-grad{background:linear-gradient(-45deg,var(--brand-primary),rgba(var(--brand-primary-rgb),.7),rgba(var(--brand-primary-rgb),.4),var(--brand-primary));background-size:400% 400%;animation:pwhGrad 8s ease infinite}
@keyframes pwhGrad{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.pwh-par{background-size:cover;background-position:center;background-attachment:fixed}
@media (max-width:768px){.pwh-par{background-attachment:scroll!important}}
@media (prefers-reduced-motion:reduce){.pwh-par{background-attachment:scroll!important}.pwh-grad{animation:none!important}}
.pwh-slide{transition:opacity 1s}
.pwh h1{margin:0 0 24px;font-family:VioraSerif,serif;font-weight:700;letter-spacing:normal;color:inherit}
.pwh h1.pwh-w{color:#fff}
.pwh h1.pwh-h1a,.pwh h1.pwh-h1e{font-size:48px;line-height:1.05}
.pwh h1.pwh-h1b,.pwh h1.pwh-h1d,.pwh h1.pwh-h1f{font-size:48px;line-height:1.1}
.pwh h1.pwh-h1c{font-size:48px;line-height:1.25}
.pwh h1.pwh-h1d,.pwh h1.pwh-h1f{font-size:36px}
.pwh h1.pwh-h1e{margin-bottom:32px;font-size:60px}
@media (min-width:768px){.pwh h1.pwh-h1a{font-size:72px}.pwh h1.pwh-h1c{font-size:60px}.pwh h1.pwh-h1e{font-size:96px}.pwh h1.pwh-h1f{font-size:48px}}
@media (min-width:1024px){.pwh h1.pwh-h1b{font-size:60px}.pwh h1.pwh-h1d{font-size:48px}}
.pwh p.pwh-sub{margin:0 0 40px;font-size:20px;line-height:1.625;opacity:.6}
.pwh p.pwh-mx2{max-width:672px;margin-inline:auto}
.pwh p.pwh-mx1{max-width:576px;margin-inline:auto}
.pwh p.pwh-lg{max-width:512px}
.pwh p.pwh-sm{font-size:18px}
.pwh p.pwh-mb8{margin-bottom:32px}
.pwh p.pwh-mb12{margin-bottom:48px}
.pwh p.pwh-o5{opacity:.5}
.pwh p.pwh-wt{opacity:1;color:rgba(255,255,255,.7)}
.pwh p.pwh-fsp{max-width:576px;margin:0 auto 32px;font-size:18px;line-height:28px}
.pwh-lab{display:inline-flex;align-items:center;gap:8px;margin-bottom:24px;padding:6px 16px;border-radius:999px;font-size:12px;line-height:16px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--brand-primary,#0ea5e9)}
.pwh-lab.pwh-glass{color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2)}
.pwh-dot{flex:none;width:6px;height:6px;border-radius:50%;background:currentColor}
.pwh .pwh-lab .section-label{margin:0;color:inherit;font:inherit;letter-spacing:inherit;text-transform:inherit}
.pwh-cta,.pwh-ctaw{display:flex;flex-wrap:wrap;gap:16px}
.pwh-ctaw{justify-content:center}
.pwh-mcta{display:flex;justify-content:center}
.pwh a.pwh-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:16px 32px;border:0;border-radius:12px;font:600 14px/20px VioraSans,system-ui,sans-serif;color:#fff;text-decoration:none;background:var(--b);box-shadow:var(--sh,none);transition:all .3s;cursor:pointer}
.pwh a.pwh-btn:hover,.pwh a.pwh-btn:focus-visible{background:var(--b);transform:translateY(-2px) scale(1.03)}
.pwh a.pwh-btn:active{transform:scale(.98)}
.pwh a.pwh-pri{--b:linear-gradient(135deg,var(--brand-primary),rgba(var(--brand-primary-rgb),.8));--sh:0 8px 30px rgba(var(--brand-primary-rgb),.208)}
.pwh a.pwh-out{--b:rgba(var(--brand-primary-rgb),.031);border:2px solid rgba(var(--brand-primary-rgb),.314);color:var(--brand-primary)}
.pwh a.pwh-gpri{--b:rgba(255,255,255,.15);--sh:0 8px 30px rgba(0,0,0,.2);border:1px solid rgba(255,255,255,.2);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.pwh a.pwh-gout{--b:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.3);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.pwh a.pwh-fs{padding:12px 24px;border-radius:8px}
.pwh a.pwh-fs:hover,.pwh a.pwh-fs:focus-visible{transform:scale(1.03)}
.pwh a.pwh-fspri{--b:var(--brand-primary);--sh:0 4px 20px rgba(var(--brand-primary-rgb),.188)}
.pwh a.pwh-fsout{--b:transparent;border:2px solid rgba(var(--brand-primary-rgb),.314);color:var(--brand-primary)}
.pwh a.pwh-mini{padding:16px 40px}
.pwh a.pwh-mini:hover,.pwh a.pwh-mini:focus-visible{transform:translateY(-2px) scale(1.04)}
.pwh a.pwh-mini:active{transform:scale(.97)}
.pwh-cin{max-width:896px;margin-inline:auto;text-align:center}
.pwh-cimg{position:relative;max-width:896px;margin:64px auto 0}
.pwh-cimg img{width:100%;border-radius:16px;object-fit:cover}
.pwh-cimg-ov{position:absolute;inset:0;border-radius:16px;pointer-events:none;background:linear-gradient(180deg,transparent 60%,rgba(var(--brand-primary-rgb),.082) 100%);box-shadow:0 25px 60px rgba(var(--brand-primary-rgb),.125),0 8px 24px rgba(0,0,0,.3)}
.pwh-split,.pwh-sv,.pwh-mag{display:grid;grid-template-columns:repeat(1,minmax(0,1fr));gap:64px;align-items:center}
.pwh-mag{gap:48px}
@media (min-width:768px){.pwh-sv{grid-template-columns:repeat(2,minmax(0,1fr))}.pwh-mag{grid-template-columns:repeat(5,minmax(0,1fr))}.pwh-mm{grid-column:span 3/span 3}.pwh-mc{grid-column:span 2/span 2}}
@media (min-width:1024px){.pwh-split{grid-template-columns:repeat(2,minmax(0,1fr))}}
.pwh-r > :first-child{order:9999}
.pwh-r > :last-child{order:-9999}
.pwh img.pwh-simg{width:100%;height:auto;max-height:500px;border-radius:24px;object-fit:cover;box-shadow:0 25px 50px rgba(var(--brand-primary-rgb),.082),0 10px 20px rgba(0,0,0,.2)}
.pwh-mm,.pwh-mm > div{position:relative;overflow:hidden;border-radius:16px}
.pwh img.pwh-mimg{width:100%;height:auto;aspect-ratio:4/3;max-height:600px;object-fit:cover;border:2px solid rgba(var(--brand-primary-rgb),.2);box-shadow:0 25px 60px rgba(var(--brand-primary-rgb),.1),0 8px 24px rgba(0,0,0,.2)}
@media (max-width:767px){.pwh img.pwh-mimg{border-radius:16px}}
.pwh-novid{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:16/9;border-radius:16px;background:rgba(var(--brand-primary-rgb),.05);border:2px dashed rgba(var(--brand-primary-rgb),.2)}
.pwh .pwh-novid p{margin:0;opacity:.4;font-size:14px;line-height:20px}
.pwh img.pwh-vimg{width:100%;aspect-ratio:16/9;border-radius:16px;object-fit:cover;box-shadow:0 25px 50px rgba(var(--brand-primary-rgb),.082),0 10px 20px rgba(0,0,0,.2)}
.pwh-ph{display:block;width:100%;aspect-ratio:4/3;border-radius:16px;background:var(--surface)}
.pwh-cw{display:flex;align-items:center;justify-content:center}
.pwh-card{width:100%;max-width:672px;padding:40px;border-radius:24px;text-align:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);box-shadow:0 25px 50px rgba(0,0,0,.3);-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px)}
@media (min-width:768px){.pwh-card{padding:56px}}
.pwh-sdots{display:flex;justify-content:center;gap:8px;margin-top:40px}
.pwh-sdot{display:flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0;border:0;border-radius:999px;background:none;cursor:pointer}
.pwh-sdot span{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.4);transition:all .3s}
.pwh-sdot[aria-current="true"] span{background:#fff;transform:scale(1.3)}
.page-hero > p:has(+ [data-pw-ctas]:last-child){max-width:620px;margin:auto}
.page-hero > [data-pw-ctas]{margin-top:40px}
@keyframes pwhIn{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
@keyframes pwhY{from{opacity:0;transform:translateY(var(--y,30px))}to{opacity:1;transform:none}}
@keyframes pwhX{from{opacity:0;transform:translateX(var(--x,0px))}to{opacity:1;transform:none}}
@keyframes pwhS{from{opacity:0;transform:translateY(30px) scale(.96)}to{opacity:1;transform:none}}
.pwh-in{animation:pwhIn .6s cubic-bezier(.22,1,.36,1) both}
.pwh-ani [data-a]{animation:pwhY var(--t,.6s) var(--e,cubic-bezier(.22,1,.36,1)) var(--dl,0s) both}
.pwh-ani [data-a="x"]{animation-name:pwhX}
.pwh-ani [data-a="s"]{animation-name:pwhS}
#pw-ui{position:absolute;left:0;top:0;width:100%;height:0;z-index:2147483000;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
#pw-ui *{box-sizing:border-box}
#pw-ui .pwu-box{position:absolute;display:none;pointer-events:none;transition:all .1s}
#pw-ui .pwu-hov{z-index:30;border:2px dashed #60a5fa}
#pw-ui .pwu-sel{z-index:31;box-shadow:inset 0 0 0 2px #3b82f6}
#pw-ui .pwu-gsel{z-index:31;border:2px solid #3b82f6;background:rgba(59,130,246,.1)}
#pw-ui .pwu-lab{position:absolute;left:0;top:0;transform:translateY(-100%);margin:0;padding:2px 6px;border-radius:2px 2px 0 0;background:#3b82f6;color:#fff;font-size:10px;font-weight:600;line-height:16px;letter-spacing:normal;text-transform:none;white-space:nowrap}
#pw-ui .pwu-hov .pwu-lab{max-width:160px;overflow:hidden;text-overflow:ellipsis;background:#60a5fa}
#pw-ui .pwu-gsel .pwu-lab{text-transform:capitalize}
#pw-ui .pwu-slab{z-index:31}
#pw-ui .pwu-bar{position:absolute;z-index:55;display:none;align-items:center;gap:2px;padding:4px 6px;border:1px solid rgba(255,255,255,.3);border-radius:12px;background:rgba(51,65,85,.98);box-shadow:0 10px 34px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.14);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);transform:translateX(-50%);user-select:none;-webkit-user-select:none}
#pw-ui .pwu-bar.on{display:flex;animation:pwuFade .15s ease both}
#pw-ui.dragging .pwu-bar{visibility:hidden}
@keyframes pwuFade{from{opacity:0}to{opacity:1}}
#pw-ui .pwu-btn{display:inline-flex;flex:none;align-items:center;justify-content:center;width:32px;height:32px;min-height:0;margin:0;padding:0;border:0;border-radius:8px;background:transparent;box-shadow:none;color:#94a3b8;font:inherit;line-height:0;cursor:pointer;transition:color .15s,background-color .15s}
#pw-ui .pwu-btn:hover{background:rgba(255,255,255,.1)}
#pw-ui .pwu-btn:disabled{opacity:.3;cursor:not-allowed}
#pw-ui .pwu-btn svg{display:block;flex:none}
#pw-ui .pwu-grip{cursor:grab}
#pw-ui .pwu-grip:active{cursor:grabbing}
#pw-ui .pwu-ai{color:#fcd34d}
#pw-ui .pwu-del{color:#f87171}
#pw-ui .pwu-del:hover{background:rgba(239,68,68,.15)}
#pw-ui .pwu-tipw{display:inline-flex}
#pw-ui .pwu-sep{flex:none;width:1px;height:20px;background:rgba(255,255,255,.1)}
#pw-ui .pwu-tip{position:absolute;z-index:60;display:none;max-width:240px;padding:8px 12px;border:1px solid #2a3645;border-radius:8px;background:#161e2e;color:rgba(255,255,255,.85);font-size:12px;font-weight:400;line-height:1.625;white-space:nowrap;box-shadow:0 20px 25px -5px rgba(0,0,0,.1),0 8px 10px -6px rgba(0,0,0,.1);pointer-events:none;transform:translateX(-50%)}
#pw-ui .pwu-tip.on{display:block;animation:pwuTip .15s ease both}
@keyframes pwuTip{from{opacity:0;transform:translateX(-50%) translateY(8px) scale(.95)}to{opacity:1;transform:translateX(-50%)}}
#pw-ui .pwu-ghost{position:fixed;z-index:60;display:none;pointer-events:none;border:2px solid rgba(59,130,246,.6);border-radius:12px;background:rgba(59,130,246,.1);box-shadow:0 24px 64px rgba(59,130,246,.25)}
#pw-ui .pwu-ghost.on{display:block;animation:pwuGhost .12s ease both}
@keyframes pwuGhost{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}
#pw-ui .pwu-ghost-in{position:absolute;inset:0;border:1px dashed rgba(96,165,250,.4);border-radius:12px}
#pw-ui .pwu-pill{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:8px;padding:6px 12px;border-radius:8px;background:rgba(37,99,235,.9);box-shadow:0 10px 15px -3px rgba(0,0,0,.1),0 4px 6px -4px rgba(0,0,0,.1);color:#f8fafc;white-space:nowrap}
#pw-ui .pwu-pill span{color:#fff;font-size:12px;font-weight:600;line-height:16px;text-transform:capitalize}
#pw-ui .pwu-line{position:fixed;z-index:50;display:none;height:4px;border-radius:999px;background:linear-gradient(to right,#3b82f6,#2dd4bf);box-shadow:0 0 0 4px rgba(45,212,191,.12);pointer-events:none;transform-origin:left center;transition:top .2s cubic-bezier(.34,1.3,.64,1)}
#pw-ui .pwu-line.on{display:block;animation:pwuLine .2s ease both}
@keyframes pwuLine{from{opacity:0;transform:scaleX(.5)}to{opacity:1;transform:none}}
#pw-ui .pwu-thov{z-index:100;border:2px solid #3b82f6;background:rgba(59,130,246,.1);border-radius:4px;transition:opacity .2s}
[contenteditable="true"] a{cursor:text}
#pw-ui .pwu-rt{position:fixed;z-index:200;display:none;flex-wrap:wrap;align-items:center;gap:4px;padding:6px;border:1px solid #374151;border-radius:8px;background:#0b1120;box-shadow:0 25px 50px -12px rgba(0,0,0,.25);color:#f8fafc;font-size:14px;line-height:20px;text-align:left;pointer-events:auto}
#pw-ui .pwu-rt.on{display:flex}
#pw-ui .pwu-rt button,#pw-ui .pwu-aip button{margin:0;min-height:0;min-width:0;box-shadow:none;letter-spacing:normal;text-transform:none;font-family:inherit}
#pw-ui .pwr-rel{position:relative;display:flex;align-items:center}
#pw-ui .pwr-sel{box-sizing:border-box;height:28px;width:95px;margin:0;padding:0 8px;border:1px solid #374151;border-radius:4px;background:#0f172a;color:#f8fafc;font:500 11px/26px Inter,ui-sans-serif,system-ui,sans-serif;outline:none;cursor:pointer;transition:background-color .15s}
#pw-ui .pwr-sel:hover{background:#1e293b}
#pw-ui .pwr-sep{flex:none;width:1px;height:24px;margin:0 4px;background:#374151}
#pw-ui .pwr-fs{display:flex;align-items:center;overflow:hidden;border:1px solid #374151;border-radius:4px}
#pw-ui .pwr-fsb{display:flex;width:24px;height:28px;padding:0;align-items:center;justify-content:center;border:0;border-radius:0;background:transparent;color:#94a3b8;font-size:14px;line-height:1;cursor:pointer;transition:color .15s,background-color .15s}
#pw-ui .pwr-fsb:hover{background:#1f2937;color:#f8fafc}
#pw-ui .pwr-fsi{box-sizing:border-box;width:36px;height:28px;margin:0;padding:0;border:0;border-left:1px solid #374151;border-right:1px solid #374151;border-radius:0;background:#0f172a;color:#f8fafc;font:12px/16px Inter,ui-sans-serif,system-ui,sans-serif;text-align:center;outline:none;box-shadow:none}
#pw-ui .pwr-b,#pw-ui .pwr-ai{display:inline-flex;align-items:center;justify-content:center;padding:6px;border:0;border-radius:4px;background:transparent;color:#94a3b8;line-height:0;cursor:pointer;transition:color .15s,background-color .15s}
#pw-ui .pwr-b:hover{background:#1f2937;color:#f8fafc}
#pw-ui .pwr-b.on,#pw-ui .pwr-b.on:hover{background:rgba(59,130,246,.2);color:#60a5fa}
#pw-ui .pwr-ai{color:#f59e0b}
#pw-ui .pwr-ai:hover{background:rgba(245,158,11,.2)}
#pw-ui .pwr-pal{position:relative;display:inline-flex;width:16px;height:16px;align-items:center;justify-content:center}
#pw-ui .pwr-palbar{position:absolute;left:0;right:0;bottom:-2px;height:3px;border-radius:999px}
#pw-ui .pwr-pop{position:absolute;left:0;top:100%;margin-top:8px;display:none;border:1px solid #374151;background:#0b1120}
#pw-ui .pwr-linkp{z-index:10;align-items:center;gap:4px;padding:6px;border-radius:8px;box-shadow:0 10px 15px -3px rgba(0,0,0,.1),0 4px 6px -4px rgba(0,0,0,.1)}
#pw-ui .pwr-linkp.on,#pw-ui .pwr-listp.on{display:flex}
#pw-ui .pwr-linkin{box-sizing:border-box;width:180px;height:28px;margin:0;padding:0 8px;border:1px solid #374151;border-radius:4px;background:#0f172a;color:#f8fafc;font:12px/16px Inter,ui-sans-serif,system-ui,sans-serif;outline:none;box-shadow:none}
#pw-ui .pwr-linkin:focus{border-color:#60a5fa}
#pw-ui .pwr-linkin::placeholder{color:#6b7280}
#pw-ui .pwr-apply{height:28px;padding:0 8px;border:0;border-radius:4px;background:#3b82f6;color:#fff;font-size:10px;font-weight:600;line-height:1;cursor:pointer}
#pw-ui .pwr-apply:hover{background:#2563eb}
#pw-ui .pwr-cancel{height:28px;padding:0 8px;border:0;border-radius:4px;background:transparent;color:#94a3b8;font-size:10px;line-height:1;cursor:pointer}
#pw-ui .pwr-cancel:hover{background:#1f2937;color:#f8fafc}
#pw-ui .pwr-colp{z-index:20;box-sizing:border-box;width:196px;padding:10px;border-radius:12px;box-shadow:0 25px 50px -12px rgba(0,0,0,.25)}
#pw-ui .pwr-colp.on{display:block}
#pw-ui .pwr-sws{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:10px}
#pw-ui .pwr-sw{width:28px;height:28px;padding:0;border:0;border-radius:6px;cursor:pointer;transition:transform .15s}
#pw-ui .pwr-sw:hover{transform:scale(1.1)}
#pw-ui .pwr-div{height:1px;margin-bottom:8px;background:rgba(255,255,255,.06)}
#pw-ui .pwr-colrow{display:flex;align-items:center;gap:8px}
#pw-ui .pwr-colpick{position:relative;flex:none;display:block;box-sizing:border-box;width:28px;height:28px;margin:0;overflow:hidden;border:1px solid rgba(255,255,255,.06);border-radius:6px;box-shadow:0 1px 2px rgba(0,0,0,.5);cursor:pointer}
#pw-ui .pwr-colsw{display:block;width:100%;height:100%}
#pw-ui .pwr-colin{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
#pw-ui .pwr-hex{display:flex;flex:1;min-width:0;align-items:center;overflow:hidden;border:1px solid #374151;border-radius:6px;background:#0f172a;transition:border-color .15s}
#pw-ui .pwr-hex:focus-within{border-color:#60a5fa}
#pw-ui .pwr-hexl{display:flex;height:28px;align-items:center;padding:0 6px;border-right:1px solid #374151;background:#0f172a;color:#94a3b8;font-size:10px;font-weight:600;line-height:1;letter-spacing:.05em;text-transform:uppercase}
#pw-ui .pwr-hexin{box-sizing:border-box;flex:1;min-width:0;height:28px;margin:0;padding:0 6px;border:0;background:#0f172a;color:#f8fafc;font:12px/16px ui-monospace,SFMono-Regular,Menlo,monospace;outline:none;box-shadow:none}
#pw-ui .pwr-listp{z-index:10;flex-direction:column;padding:4px;border-radius:8px;box-shadow:0 10px 15px -3px rgba(0,0,0,.1),0 4px 6px -4px rgba(0,0,0,.1)}
#pw-ui .pwr-li{display:flex;align-items:center;gap:8px;padding:6px 12px;border:0;border-radius:4px;background:transparent;color:#94a3b8;font-size:12px;line-height:16px;white-space:nowrap;text-align:left;cursor:pointer}
#pw-ui .pwr-li:hover{background:#1f2937}
#pw-ui .pwr-li.on{background:rgba(59,130,246,.1);color:#60a5fa}
#pw-ui .pwu-aip{position:fixed;z-index:210;display:none;pointer-events:auto}
#pw-ui .pwu-aip.on{display:block}
#pw-ui .pwa-card{box-sizing:border-box;width:100%;padding:16px;border:1px solid rgba(6,182,212,.3);border-radius:16px;background:#0f172a;box-shadow:0 25px 50px -12px rgba(0,0,0,.4);color:#f8fafc;font-size:14px;line-height:20px;text-align:left}
#pw-ui .pwa-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
#pw-ui .pwa-k{font-size:10px;line-height:15px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#22d3ee}
#pw-ui .pwa-type{margin-top:4px;font-size:14px;line-height:20px;font-weight:600;color:#f8fafc}
#pw-ui .pwa-x{padding:4px;border:0;border-radius:8px;background:transparent;color:#94a3b8;line-height:0;cursor:pointer;transition:color .15s,background-color .15s}
#pw-ui .pwa-x:hover{background:rgba(255,255,255,.05);color:#f8fafc}
#pw-ui .pwa-cur{margin-top:16px;padding:12px;border:1px solid rgba(255,255,255,.1);border-radius:12px;background:rgba(255,255,255,.05)}
#pw-ui .pwa-lab{display:block;margin:0;font-size:11px;line-height:16px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:#94a3b8}
#pw-ui .pwa-txt{margin:8px 0 0;font-size:14px;line-height:24px;color:#f8fafc;overflow-wrap:anywhere}
#pw-ui .pwa-ins{margin-top:16px}
#pw-ui .pwa-ta{display:block;box-sizing:border-box;width:100%;min-height:100px;margin:8px 0 0;padding:12px;resize:none;border:1px solid rgba(255,255,255,.1);border-radius:12px;background:#1e293b;color:#f8fafc;font:14px/20px Inter,ui-sans-serif,system-ui,sans-serif;outline:none;box-shadow:none;transition:border-color .15s}
#pw-ui .pwa-ta:focus{border-color:rgba(6,182,212,.4)}
#pw-ui .pwa-ta::placeholder{color:#4b5563}
#pw-ui .pwa-cnt{margin-top:4px;text-align:right;font-size:11px;line-height:16px;color:#94a3b8}
#pw-ui .pwa-act{margin-top:16px;display:flex;align-items:center;justify-content:flex-end;gap:8px}
#pw-ui .pwa-cancel{height:32px;padding:0 12px;border:0;border-radius:8px;background:transparent;color:#f8fafc;font-size:13px;font-weight:500;line-height:1;cursor:pointer;transition:background-color .15s}
#pw-ui .pwa-cancel:hover{background:rgba(255,255,255,.06)}
#pw-ui .pwa-apply{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border:0;border-radius:8px;background:#2dd4bf;color:#0b1120;font-size:13px;font-weight:500;line-height:1;cursor:pointer;transition:opacity .15s}
#pw-ui .pwa-apply:hover{opacity:.9}
#pw-ui .pwa-apply:disabled{opacity:.5;cursor:not-allowed}
#pw-ui .pwa-spin{animation:pwaSpin 1s linear infinite}
@keyframes pwaSpin{to{transform:rotate(360deg)}}
`;

  const sec = (type, variant, inner, cls) => `<section class="section pwb${cls ? ' ' + cls : ''}" data-block-type="${type}" data-block-variant="${variant}">${inner}</section>`;
  const head = (h2, p, eyebrow) => `<div class="section-head">${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}<h2>${h2}</h2>${p ? `<p>${p}</p>` : ''}</div>`;
  const grid = (items) => `<div class="pwb-grid">${items.join('')}</div>`;
  const field = (id, label, type) => `<div class="pwb-field"><label for="${id}">${label}</label>${type === 'textarea' ? `<textarea id="${id}" rows="4"></textarea>` : `<input id="${id}" type="${type}">`}</div>`;
  const pad = (n) => String(n).padStart(2, '0');
  const parts = (ms) => [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60].map(pad);

  const TPL = {
    'Hero': (c) => '<section class="pwh pwh-centered pwh-ani pwh-in" data-block-type="hero" data-block-variant="centered">' + heroMarkup('centered', { badge: '', headline: 'Welcome to ' + c.B, sub: 'We deliver exceptional products and services that help you achieve your goals. Discover what makes us different.', buttons: [{ label: 'Get Started', href: '/contact', spa: '', outline: false }, { label: 'Learn More', href: '/about', spa: '', outline: true }], images: [] }, { editor: c.editor }).html + '</section>',
    'Features': (c) => sec('features', 'grid-3', head('Why customers choose ' + c.b, 'Three strong reasons to trust this offer.', 'Why Choose Us') + grid([['⚡', 'Fast to understand', 'Explain the offer clearly so visitors know the value right away.'], ['🛡️', 'Built on trust', 'Reassure visitors with consistency, proof, and confident positioning.'], ['🎯', 'Made to convert', 'Guide visitors toward the next step with simple, focused messaging.']].map(([i, t, d]) => `<div class="pwb-card"><span class="pwb-ico">${i}</span><h3>${t}</h3><p>${d}</p></div>`))),
    'About': (c) => sec('about', 'simple', `<p class="section-label">About Us</p><h2>Our Story</h2><p>${c.b} was founded with a simple mission: to deliver quality and value to every customer. With years of experience and a passionate team, we continue to grow and innovate.</p>`, 'pwb-narrow pwb-center'),
    'CTA': (c) => `<section class="cta-band pwb pwb-cta" data-block-type="cta" data-block-variant="banner"><h2>Ready to take the next step with ${c.b}?</h2><p>Use this section to highlight your strongest offer or campaign.</p><a class="button light" href="/contact">Get Started</a></section>`,
    'Service cards': (c) => sec('service-cards', 'grid', head('Our Services', 'What ' + c.b + ' can do for you.') + grid([['🎨', 'Web Design', 'Beautiful, responsive websites that convert visitors into customers.', 'From RM 1,500', '/project'], ['🔍', 'SEO Optimization', 'Get found on Google with data-driven SEO strategies.', 'From RM 500', '/month'], ['📱', 'Social Media', 'Grow your audience with engaging social content.', 'From RM 800', '/month']].map(([i, t, d, p, u]) => `<div class="pwb-card"><span class="pwb-ico">${i}</span><h3>${t}</h3><p>${d}</p><p class="pwb-price">${p} <small>${u}</small></p></div>`))),
    'Testimonials': (c) => sec('testimonials', 'cards', head('What customers say about ' + c.b) + grid([1, 2, 3].map((n) => `<figure class="pwb-card pwb-quote"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><p>Placeholder review ${n} for ${c.b}. Replace this with a real customer story.</p><figcaption class="author"><span class="pwb-avatar">${ic('user', 18)}</span><span><strong>Customer ${n}</strong><small>Happy Customer · ${c.b}</small></span></figcaption></figure>`))),
    'FAQ': (c) => sec('faq', 'accordion', head('Frequently asked questions about ' + c.b) + '<div class="pwb-faq">' + [['What makes ' + c.b + ' different?', c.b + ' focuses on clear value, polished delivery, and a better customer experience from the first interaction.'], ['How quickly can I get started?', 'Most customers can get started right away after a quick consultation or onboarding step.'], ['Do you offer support after purchase?', 'Yes. We continue to support customers with guidance, updates, and responsive communication.']].map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('') + '</div>', 'pwb-narrow'),
    'Stats': (c) => `<section class="pwb pwb-band" data-block-type="stats" data-block-variant="row"><div class="pwb-wrap">${head(c.b + ' by the Numbers')}<div class="pwb-stats">${[['10K+', 'Happy Customers'], ['50+', 'Countries Served'], ['99%', 'Satisfaction Rate'], ['24/7', 'Support Available']].map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join('')}</div></div></section>`,
    'Rich text': (c) => sec('rich-text', 'default', `<h2>A few words from ${c.b}</h2><p>Use this space to share more about ${c.b}: your story, what you care about, or anything visitors should know before they get in touch.</p><p>Keep paragraphs short and easy to scan. You can edit this text at any time.</p>`, 'pwb-narrow'),
    'Timeline': (c) => sec('timeline', 'default', head('Our journey') + '<ol class="pwb-tl">' + [['2019', 'Where it started', c.b + ' opens its doors with a small, carefully chosen range.'], ['2022', 'Growing with our customers', 'New products and a bigger team, shaped by customer feedback.'], ['2026', 'Today', 'Serving customers online and in store, with the same care as day one.']].map(([y, t, d]) => `<li><span class="pwb-year">${y}</span><h3>${t}</h3><p>${d}</p></li>`).join('') + '</ol>', 'pwb-narrow'),
    'Gallery': (c) => sec('gallery', 'grid', head(c.b + ' in action') + '<div class="gallery-grid">' + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => c.im(c.pool.all[i], 'Gallery image ' + (i + 1))).join('') + '</div>'),
    'Video': (c) => sec('video', 'embed', head('See Us in Action', 'Watch our story and learn what drives us forward.') + `<div class="pwb-frame pwb-video"><iframe src="https://www.youtube.com/embed/k2maqlyUuVw" title="See Us in Action" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>${c.editor ? '<span class="pwb-shield"></span>' : ''}</div>`),
    'Logo cloud': () => sec('logo-cloud', 'row', head('Trusted By Leading Brands') + '<div class="pwb-logos">' + [1, 2, 3, 4].map((n) => `<span>Partner ${n}</span>`).join('') + '</div>'),
    'Team': (c) => sec('team', 'grid', head('Meet the team behind ' + c.b) + grid([['Team Member 1', 'Founder', 'Add a short founder introduction here.'], ['Team Member 2', 'Operations Lead', 'Highlight day-to-day operational excellence.'], ['Team Member 3', 'Customer Success', 'Show the human side of your brand experience.']].map(([n, r, b]) => `<div class="pwb-card pwb-member"><span class="pwb-avatar pwb-avatar-lg">${ic('user', 32)}</span><h3>${n}</h3><p class="pwb-role">${r}</p><p>${b}</p></div>`))),
    'Pricing': () => sec('pricing', 'cards', head('Simple, Transparent Pricing', 'Choose the plan that works best for you.') + grid([
      ['Starter', '$9', 'Perfect for getting started', [['5 Projects', 1], ['Basic Support', 1], ['Advanced Features', 0]], 'Get Started'],
      ['Pro', '$29', 'Best for growing businesses', [['Unlimited Projects', 1], ['Priority Support', 1], ['Advanced Features', 1]], 'Get Started', 1],
      ['Enterprise', '$99', 'For large organizations', [['Everything in Pro', 1], ['Dedicated Manager', 1], ['Custom Integrations', 1]], 'Contact Us']
    ].map(([n, p, d, f, cta, pop]) => `<div class="pwb-card pwb-plan${pop ? ' is-pop' : ''}">${pop ? '<span class="pwb-badge">Most Popular</span>' : ''}<h3>${n}</h3><p>${d}</p><p class="pwb-amount">${p}<small>/mo</small></p><ul>${f.map(([t, on]) => `<li${on ? '' : ' class="off"'}>${ic(on ? 'check' : 'x', 16)}<span>${t}</span></li>`).join('')}</ul><a class="button${pop ? '' : ' outline'}" href="#">${cta}</a></div>`))),
    'Locations': (c) => sec('locations', 'default', head('Visit us', 'Find our store, opening hours and the best way to reach us.') + `<div class="pwb-loc"><div class="pwb-card"><h3>${c.b}</h3><ul class="pwb-info">${c.g.address ? `<li>${ic('map-pin')}<span>${esc(c.g.address)}</span></li>` : ''}${c.g.hours ? `<li>${ic('clock')}<span>${esc(c.g.hours).replace(/\n/g, '<br>')}</span></li>` : ''}${c.g.phone ? `<li>${ic('phone')}<span>${esc(c.g.phone)}</span></li>` : ''}</ul><a class="text-link" href="#">Get directions</a></div>${c.im(c.pool.about[0] || c.pool.all[0], 'Our store')}</div>`),
    'Product grid': (c) => sec('products-grid', 'grid-3', head('Our Products', 'Explore our curated collection.') + grid(c.products.slice(0, 3).map((p) => `<a class="pwb-product" href="#">${c.im(p.img, p.name)}<h3>${esc(p.name)}</h3><p>${esc(p.price)}</p></a>`))),
    'Featured product': (c) => { const p = c.products[0]; return sec('products-featured', 'hero-product', head('Featured Products', 'Hand-picked selections just for you.') + `<div class="pwb-feature">${c.im(p.img, p.name)}<div><h3>${esc(p.name)}</h3><p class="pwb-amount">${esc(p.price)}</p><a class="button" href="#">Shop Now</a></div></div>`); },
    'Categories': (c) => sec('categories', 'default', head('Shop by category') + grid((c.pool.cats.length ? c.pool.cats : [1, 2, 3].map((n) => ({ title: 'Category ' + n, text: '' }))).map((k) => `<a class="pwb-cat" href="#">${c.im(k.img, k.title)}<div><h3>${esc(k.title)}</h3>${k.text ? `<p>${esc(k.text)}</p>` : ''}</div></a>`))),
    'Promo banner': (c) => `<section class="pwb pwb-promo" data-block-type="promo-banner" data-block-variant="default">${c.pool.hero[1] || c.pool.all[0] ? c.im(c.pool.hero[1] || c.pool.all[0], '') : ''}<div class="pwb-promo-in"><h2>Free shipping on all orders this week!</h2><a class="button light" href="/products">Shop Now</a></div></section>`,
    'Contact form': (c) => sec('contact', 'form', `<div class="pwb-contact"><div><h2>Get in Touch</h2><p>Have a question or want to work together? We'd love to hear from you.</p><ul class="pwb-info"><li>${ic('mail')}<span>hello@example.com</span></li><li>${ic('phone')}<span>+1 (555) 123-4567</span></li><li>${ic('map-pin')}<span>123 Business Street, Suite 100<br>City, State 10001</span></li></ul></div><div class="demo-form pwb-form">${field(c.id + '-n', 'Your Name', 'text')}${field(c.id + '-e', 'Email Address', 'email')}${field(c.id + '-p', 'Phone', 'tel')}${field(c.id + '-m', 'Message', 'textarea')}<button type="button" class="button">Send Message</button></div></div>`),
    'Newsletter': (c) => `<section class="newsletter pwb" data-block-type="newsletter" data-block-variant="inline"><div class="newsletter-inner">${head('Stay in the loop with ' + c.b, 'Get updates, offers, and useful tips delivered straight to your inbox.')}<div class="pwb-nl"><input type="email" placeholder="Enter your email" aria-label="Email address"><button type="button" class="button">Subscribe</button></div></div></section>`,
    'Booking': (c) => sec('booking-widget', 'inline', head('Book a Session with ' + c.b, 'Choose a service and pick a time that suits you.') + `<div class="pwb-card pwb-book"><div class="pwb-svc">${[['Consultation', '60 min · One-on-one consultation session.', 'RM 150'], ['Follow-up', '30 min · Review and next steps.', 'RM 80']].map(([n, d, p], i) => `<label><input type="radio" name="${c.id}-svc"${i ? '' : ' checked'}><span><strong>${n}</strong><small>${d}</small></span><b>${p}</b></label>`).join('')}</div><div class="pwb-two">${field(c.id + '-d', 'Date', 'date')}${field(c.id + '-t', 'Time', 'time')}</div><button type="button" class="button">Book now</button></div>`, 'pwb-narrow'),
    'Map': (c) => sec('google-maps', 'card', head('Find Us', '123 Jalan Example, 50000 Kuala Lumpur, Malaysia') + `<div class="pwb-frame pwb-map"><iframe src="${MAP_EMBED}" title="Map" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>${c.editor ? '<span class="pwb-shield"></span>' : ''}</div>`),
    'Countdown': (c) => { const v = parts(Math.max(0, (c.rec.target || Date.now()) - Date.now())); return `<section class="pwb pwb-count" data-block-type="countdown-timer" data-block-variant="banner"><div class="pwb-wrap"><h2>Limited Time Offer!</h2><div class="pwb-units" data-pw-countdown="${c.rec.target || 0}">${['Days', 'Hours', 'Minutes', 'Seconds'].map((l, i) => `<div><strong data-u="${i}">${v[i]}</strong><span>${l}</span></div>`).join('')}</div></div></section>`; },
    'Spacer': () => '<div class="pwb pwb-spacer" data-block-type="divider" data-block-variant="spacer" aria-hidden="true"></div>',
    'Divider': () => '<section class="pwb pwb-divider" data-block-type="divider" data-block-variant="line"><div role="separator"><span></span></div></section>'
  };

  /* Hero variants — Build-WebStore- src/blocks/hero/index.tsx VARIANT_MAP + variants/*.tsx + shared.tsx (CTAButtons, HeroBadge,
     SlideshowDot) + shared/decorative.tsx (GradientBlob, DotGrid, SectionLabel). Tailwind classes translated to the demo theme tokens;
     data-a + --y/--x/--t/--dl/--e replay the framer-motion entrance animations. */
  const clean = (n) => ((n && n.textContent) || '').replace(/\s+/g, ' ').trim();
  const A_BADGE = ' data-a="y" style="--y:10px;--t:.4s;--e:ease-in-out"', A_H1 = ' data-a="y" style="--t:.7s"', A_SUB = ' data-a="y" style="--y:20px;--dl:.15s;--e:ease-in-out"';
  const A_CTA = ' data-a="y" style="--y:20px;--t:.5s;--dl:.25s;--e:ease-in-out"', A_IMG = ' data-a="y" style="--y:40px;--t:.8s;--dl:.3s;--e:ease-in-out"', A_FS = ' data-a="y" style="--y:20px;--e:ease-in-out"';
  const AX = (x, dl) => ' data-a="x" style="--x:' + x + 'px;--t:.7s' + (dl ? ';--dl:' + dl + 's' : '') + '"';
  /* Hero CTA buttons (block.ctaButtons): demo / template markup uses a.button(.outline) or a.btn-primary / a.btn-outline, pwh variants a.button.pwh-btn. */
  const BTN_SEL = 'a.button, a.btn-primary, a.btn-outline';
  const isOut = (a) => a.classList.contains('outline') || a.classList.contains('btn-outline');
  function heroButtons(el) { return el ? Array.from(el.querySelectorAll(BTN_SEL)).filter((a) => !a.closest('#pw-ui')) : []; }
  const readBtn = (a) => ({ label: clean(a), href: a.getAttribute('href') || '#', spa: a.getAttribute('data-spa-href') || '', outline: isOut(a) });

  function heroMarkup(v, c, o) {
    const imgs = [], pic = c.images[0] || (o.fallback ? { src: o.fallback, alt: '' } : null);
    const im = (x, cls) => { if (!x || !x.src) return '<span class="pwh-ph"></span>'; imgs.push(x.src); return '<img data-pwi="' + (imgs.length - 1) + '"' + (cls ? ' class="' + cls + '"' : '') + ' alt="' + esc(x.alt || c.headline || 'Hero image') + '">'; };
    const bg = (x, cls) => { if (x && x.src) imgs.push(x.src); return '<div class="' + cls + '"' + (x && x.src ? ' data-pwbg="' + (imgs.length - 1) + '"' : '') + '></div>'; };
    const lab = (glass) => c.badge ? '<span class="pwh-lab' + (glass ? ' pwh-glass' : '') + '"><span class="pwh-dot" aria-hidden="true"></span><span class="section-label">' + esc(c.badge) + '</span></span>' : '';
    const labIn = (glass) => c.badge ? '<div' + A_BADGE + '>' + lab(glass) + '</div>' : '';
    const hid = c.badge ? '<span class="section-label" hidden style="display:none">' + esc(c.badge) + '</span>' : '';
    const h1 = (cls, a) => '<h1 class="' + cls + '"' + (a || '') + '>' + esc(c.headline) + '</h1>';
    const sub = (cls, a) => c.sub ? '<p class="pwh-sub' + (cls ? ' ' + cls : '') + '"' + (a || '') + '>' + esc(c.sub) + '</p>' : '';
    const link = (b, cls, plain) => '<a class="button pwh-btn ' + cls + (b.outline && !plain ? ' outline' : '') + '" href="' + esc(b.href || '#') + '"' + (b.spa ? ' data-spa-href="' + esc(b.spa) + '"' : '') + '>' + esc(b.label) + '</a>';
    const ctas = (glass) => c.buttons.length ? '<div class="pwh-cta">' + c.buttons.map((b) => link(b, b.outline ? (glass ? 'pwh-gout' : 'pwh-out') : (glass ? 'pwh-gpri' : 'pwh-pri'))).join('') + '</div>' : '';
    const blob = (pos, s, op) => '<div class="pwh-blob" style="' + pos + ';width:' + s + 'px;height:' + s + 'px;opacity:' + op + '"></div>';
    const dots = '<div class="pwh-dots"></div>', blobs2 = blob('top:-10%;right:-5%', 600, 0.12) + blob('bottom:-15%;left:-8%', 500, 0.08) + dots;
    const dark = (extra) => '<div class="pwh-c pwh-tc">' + labIn(true) + h1('pwh-h1a pwh-w', A_H1) + sub('pwh-wt pwh-mx2', A_SUB) + '<div class="pwh-ctaw"' + A_CTA + '>' + ctas(true) + '</div>' + (extra || '') + '</div>';
    const copy = (attrs, h, s) => '<div' + attrs + '>' + lab(false) + h1(h) + sub(s) + ctas(false) + '</div>';
    let html;
    if (v === 'split-left' || v === 'split-right') { const r = v === 'split-right'; html = blobs2 + '<div class="pwh-c"><div class="pwh-split' + (r ? ' pwh-r' : '') + '">' + copy(AX(r ? 40 : -40), 'pwh-h1b', 'pwh-lg') + '<div><div' + AX(r ? -40 : 40, 0.2) + '>' + im(pic, 'pwh-simg') + '</div></div></div></div>'; }
    else if (v === 'fullscreen') html = blob('top:50%;left:50%;transform:translate(-50%,-50%)', 500, 0.06) + '<div class="pwh-c pwh-tc">' + hid + h1('pwh-h1c', A_FS) + sub('pwh-fsp') + (c.buttons.length ? '<div class="pwh-ctaw">' + c.buttons.map((b) => link(b, 'pwh-fs ' + (b.outline ? 'pwh-fsout' : 'pwh-fspri'))).join('') + '</div>' : '') + '</div>';
    else if (v === 'video') html = '<div class="pwh-abs">' + im(pic, 'pwh-cover') + '</div><div class="pwh-shade pwh-sh5"></div>' + dark();
    else if (v === 'magazine') html = blob('top:-10%;left:-5%', 500, 0.08) + dots + '<div class="pwh-c"><div class="pwh-mag"><div class="pwh-mm"><div' + AX(-30) + '>' + im(pic, 'pwh-mimg') + '</div></div>' + copy(' class="pwh-mc"' + AX(30, 0.15), 'pwh-h1d', 'pwh-sm pwh-mb8') + '</div></div>';
    else if (v === 'minimal') html = '<div class="pwh-mbg"></div><div class="pwh-c pwh-tc">' + hid + h1('pwh-h1e', A_H1) + sub('pwh-o5 pwh-mb12 pwh-mx2', A_SUB) + (c.buttons[0] ? '<div class="pwh-mcta"' + A_CTA + '>' + link(c.buttons[0], 'pwh-pri pwh-mini', true) + '</div>' : '') + '</div>';
    else if (v === 'cards-overlay') html = '<div class="pwh-abs">' + im(pic, 'pwh-cover') + '</div><div class="pwh-shade pwh-sh4"></div><div class="pwh-c pwh-cw"><div class="pwh-card" data-a="s" style="--t:.7s">' + lab(true) + h1('pwh-h1f pwh-w') + sub('pwh-sm pwh-wt pwh-mx1') + '<div class="pwh-ctaw">' + ctas(true) + '</div></div></div>';
    else if (v === 'gradient') html = '<div class="pwh-grad"></div>' + dark();
    else if (v === 'parallax') html = '<div class="pwh-abs">' + bg(pic, 'pwh-par') + '</div><div class="pwh-shade pwh-shp"></div>' + dark();
    else if (v === 'slideshow') { const sl = c.images.length ? c.images : pic ? [pic] : []; html = sl.map((x, i) => '<div class="pwh-abs pwh-slide" style="opacity:' + (i ? 0 : 1) + '">' + im(x, 'pwh-cover') + '</div>').join('') + '<div class="pwh-shade pwh-sh5"></div>' + dark(sl.length > 1 ? '<div class="pwh-sdots">' + sl.map((x, i) => '<button type="button" class="pwh-sdot" aria-label="Go to slide ' + (i + 1) + '" aria-current="' + (i === 0) + '"><span></span></button>').join('') + '</div>' : ''); }
    else if (v === 'split-video') html = blobs2 + '<div class="pwh-c"><div class="pwh-sv">' + copy(AX(-40), 'pwh-h1b', 'pwh-lg') + '<div><div' + AX(40, 0.2) + '>' + (o.editor ? '<div class="pwh-novid"><p>No video URL provided</p></div>' : im(pic, 'pwh-vimg')) + '</div></div></div></div>';
    else { const ci = c.images[0]; html = '<div class="pwh-cbg"></div>' + dots + blob('top:-20%;left:10%', 600, 0.1) + blob('bottom:-10%;right:5%', 400, 0.08) + '<div class="pwh-c"><div class="pwh-cin">' + labIn(false) + h1('pwh-h1a', A_H1) + sub('pwh-mx2', A_SUB) + (c.buttons.length ? '<div class="pwh-ctaw"' + A_CTA + '>' + ctas(false) + '</div>' : '') + (ci ? '<div class="pwh-cimg"' + A_IMG + '>' + im(ci, '') + '<span class="pwh-cimg-ov"></span></div>' : '') + '</div></div>'; }
    return { html, imgs };
  }

  function heroRead(el, prev) {
    const c = prev ? { badge: prev.badge, headline: prev.headline, sub: prev.sub, buttons: prev.buttons.map((b) => Object.assign({}, b)), images: prev.images } : { badge: '', headline: '', sub: '', buttons: [], images: [] };
    const lab = el.querySelector('.eyebrow, .section-label'), h = el.querySelector('h1, h2'), s = h && h.nextElementSibling;
    if (lab) c.badge = clean(lab);
    if (h) c.headline = clean(h);
    if (s && s.tagName === 'P') c.sub = clean(s);
    heroButtons(el).forEach((a, i) => { const p = c.buttons[i], b = readBtn(a); if (p) b.outline = p.outline; c.buttons[i] = b; });
    if (!prev) c.images = Array.from(el.querySelectorAll('img')).map((i) => ({ src: i.getAttribute('src') || '', alt: i.getAttribute('alt') || '' })).filter((x) => x.src);
    return c;
  }

  function heroWrite(el, c) {
    const lab = el.querySelector('.eyebrow, .section-label'), h = el.querySelector('h1, h2'), s = h && h.nextElementSibling;
    if (lab && clean(lab) !== c.badge) lab.textContent = c.badge;
    if (h && clean(h) !== c.headline) h.textContent = c.headline;
    if (s && s.tagName === 'P' && clean(s) !== c.sub) s.textContent = c.sub;
    heroButtons(el).forEach((a, i) => { const b = c.buttons[i]; if (!b) return; if (clean(a) !== b.label) a.textContent = b.label; if (a.getAttribute('href') !== b.href) a.setAttribute('href', b.href); if (b.spa) a.setAttribute('data-spa-href', b.spa); else a.removeAttribute('data-spa-href'); });
  }

  function heroSlides(w, el) {
    const s = Array.from(el.querySelectorAll('.pwh-slide')), dots = Array.from(el.querySelectorAll('.pwh-sdot'));
    if (s.length < 2) return;
    let i = 0;
    const show = (n) => { i = n; s.forEach((x, k) => { x.style.opacity = k === i ? '1' : '0'; }); dots.forEach((b, k) => b.setAttribute('aria-current', String(k === i))); };
    dots.forEach((b, k) => b.addEventListener('click', () => show(k)));
    show(0);
    el.__pwhT = w.setInterval(() => show((i + 1) % s.length), 5000);
  }

  function heroParallax(d) {
    const w = d.defaultView; if (!w) return;
    if (!w.__pwhPar) {
      w.__pwhPar = () => { const vh = w.innerHeight, on = w.innerWidth >= 768; d.querySelectorAll('img.pwh-mimg').forEach((img) => { const r = img.parentElement.getBoundingClientRect(), p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height || 1))); img.style.transform = on ? 'translateY(' + (-40 * p).toFixed(1) + 'px)' : ''; }); };
      w.addEventListener('scroll', w.__pwhPar, { passive: true }); w.addEventListener('resize', w.__pwhPar);
    }
    d.querySelectorAll('img.pwh-mimg').forEach((img) => img.addEventListener('load', w.__pwhPar, { once: true }));
    w.__pwhPar();
  }

  function heroBase(el) { return el.__pwHero ? el.__pwHero.v0 : (el.getAttribute('data-block-variant') || 'centered'); }

  /* Re-render a hero block in place (same element, so selection / order / caches stay valid). The demo site's own hero is kept and
     restored untouched when its original variant is picked again; text edits made in the Block tab carry across variants. */
  function heroInit(el) {
    let H = el.__pwHero;
    if (!H) {
      H = el.__pwHero = { v0: heroBase(el), orig: !el.classList.contains('pwh'), attrs: {}, nodes: Array.from(el.childNodes), c: null, st: el.getAttribute('style') };
      Array.from(el.attributes).forEach((a) => { if (a.name !== 'style' && a.name !== 'data-block-type' && a.name.indexOf('data-pw-') !== 0) H.attrs[a.name] = a.value; });
    }
    return H;
  }
  function heroPaint(d, el, v, H, ctx, anim) {
    const w = d.defaultView, m = heroMarkup(v, H.c, { editor: !!(ctx && ctx.editor), fallback: (ctx && ctx.pool && ctx.pool.hero && ctx.pool.hero[0]) || '' });
    if (el.__pwhT) { w.clearInterval(el.__pwhT); el.__pwhT = 0; }
    el.setAttribute('class', 'pwh pwh-' + v + (anim ? ' pwh-ani' : ''));
    el.setAttribute('data-block-variant', v);
    el.innerHTML = m.html;
    el.querySelectorAll('img[data-pwi]').forEach((img) => { img.src = m.imgs[+img.getAttribute('data-pwi')] || ''; img.removeAttribute('data-pwi'); });
    el.querySelectorAll('[data-pwbg]').forEach((x) => { x.style.backgroundImage = 'url("' + (m.imgs[+x.getAttribute('data-pwbg')] || '') + '")'; x.removeAttribute('data-pwbg'); });
    if (v === 'slideshow') heroSlides(w, el);
    if (v === 'magazine') heroParallax(d);
  }
  /* Block tab → CTA buttons, as { label, url, style } (pwh variants: the content model, so Minimal still lists both buttons). */
  function heroList(el) {
    const H = el && el.__pwHero, toL = (b) => ({ label: b.label, url: b.spa || (/^javascript:/i.test(b.href || '') ? '#' : (b.href || '#')), style: b.outline ? 'outline' : 'primary' });
    return (H && H.c && el.classList.contains('pwh') ? H.c.buttons : heroButtons(el).map(readBtn)).map(toL);
  }
  function btnModel(b) { const u = b.url, spa = /^\/(?!\/)/.test(u); return { label: b.label, href: spa ? 'javascript:void(0);' : u, spa: spa ? u : '', outline: b.style === 'outline' }; }
  /* Write the CTA list into a hero: pwh variants are re-rendered from the content model (no entrance animation); demo / template markup is
     rebuilt in place from its own primary / outline button, in its own button row (heroes without one get a .hero-actions row). */
  function setHeroButtons(d, el, list, ctx) {
    const cur = heroButtons(el); if (cur.some((a) => a.isContentEditable)) return false;
    const want = (list || []).slice(0, 2).map((b) => ({ label: String((b && b.label) || '').replace(/\s+/g, ' ').trim(), url: String((b && b.url) || '').trim() || '#', style: b && b.style === 'outline' ? 'outline' : 'primary' }));
    const pwh = el.classList.contains('pwh'), H = pwh ? heroInit(el) : el.__pwHero, M = want.map(btnModel);
    if (!pwh && H && H.c) H.c.buttons = M.map((b) => Object.assign({}, b));
    if (JSON.stringify(heroList(el)) === JSON.stringify(want)) return false;
    if (pwh) { H.c = heroRead(el, H.c); H.c.buttons = M; heroPaint(d, el, el.getAttribute('data-block-variant') || 'centered', H, ctx, false); return true; }
    const S = el.__pwBtn || (el.__pwBtn = {}), strip = (a) => { const c = a.cloneNode(false); ['data-pw-t', 'contenteditable', 'spellcheck', 'style'].forEach((n) => c.removeAttribute(n)); return c; };
    if (cur.length) { S.box = cur[0].parentElement; const p = cur.find((a) => !isOut(a)), o = cur.find(isOut); if (p && !S.pri) S.pri = strip(p); if (o && !S.out) S.out = strip(o); }
    cur.forEach((a) => a.remove());
    let box = S.box && el.contains(S.box) ? S.box : null;
    if (!box && M.length) { const h = el.querySelector('h1, h2'), host = (h && h.parentElement) || el; box = d.createElement('div'); box.className = 'hero-actions'; box.setAttribute('data-pw-ctas', ''); host.appendChild(box); S.box = box; }
    M.forEach((b) => {
      const t = b.outline ? (S.out || S.pri) : (S.pri || S.out), a = t ? t.cloneNode(false) : d.createElement('a');
      if (a.classList.contains('btn-primary') || a.classList.contains('btn-outline')) { a.classList.toggle('btn-primary', !b.outline); a.classList.toggle('btn-outline', b.outline); }
      else { a.classList.add('button'); a.classList.toggle('outline', b.outline); }
      a.textContent = b.label; a.setAttribute('href', b.href);
      if (b.spa) a.setAttribute('data-spa-href', b.spa); else a.removeAttribute('data-spa-href');
      box.appendChild(a);
    });
    if (box && !M.length && box.hasAttribute('data-pw-ctas')) { box.remove(); S.box = null; }
    return true;
  }
  function setHero(d, el, v, ctx) {
    const w = d.defaultView, H = heroInit(el);
    H.c = heroRead(el, H.c);
    if (el.__pwhT) { w.clearInterval(el.__pwhT); el.__pwhT = 0; }
    Object.keys(H.attrs).forEach((n) => el.removeAttribute(n));
    if (H.orig && v === H.v0) {
      Object.keys(H.attrs).forEach((n) => el.setAttribute(n, H.attrs[n]));
      if (H.st != null) el.setAttribute('style', H.st);
      el.replaceChildren.apply(el, H.nodes);
      heroWrite(el, H.c);
    } else {
      if (H.st != null) el.removeAttribute('style');
      heroPaint(d, el, v, H, ctx, true);
    }
    void el.offsetWidth;
    el.classList.add('pwh-in');
    w.clearTimeout(el.__pwhIn); el.__pwhIn = w.setTimeout(() => el.classList.remove('pwh-in'), 700);
  }

  /* Duplicate of a block (BlockActionBar "Duplicate block"): a copy of the block's current markup; ids / radio groups are suffixed and
     the demo carousels re-bound so the copy works on its own. */
  function demoCarousel(w, hero) {
    const slides = Array.from(hero.querySelectorAll('.hero-banner-slide')), dots = Array.from(hero.querySelectorAll('.hero-banner-dots button')), pause = hero.querySelector('.hero-banner-toggle');
    const rm = w.matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0, timer = 0, paused = rm.matches;
    const show = (n) => { if (!slides.length) return; index = (n + slides.length) % slides.length; slides.forEach((s, i) => { const a = i === index; s.classList.toggle('active', a); s.setAttribute('aria-hidden', String(!a)); }); dots.forEach((b, i) => { b.classList.toggle('active', i === index); if (i === index) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); };
    const stop = () => { if (timer) w.clearInterval(timer); timer = 0; };
    const start = () => { stop(); if (!paused && !rm.matches) timer = w.setInterval(() => show(index + 1), 5000); };
    const syncPause = () => { if (!pause) return; pause.setAttribute('aria-pressed', String(paused)); pause.setAttribute('aria-label', paused ? 'Play hero banners' : 'Pause hero banners'); const sp = pause.querySelector('span'); if (sp) sp.textContent = paused ? '\u25B6' : '\u275A\u275A'; };
    dots.forEach((b, i) => b.addEventListener('click', () => { show(i); start(); }));
    if (pause) pause.addEventListener('click', () => { paused = !paused; syncPause(); if (paused) stop(); else start(); });
    show(Math.max(0, slides.findIndex((s) => s.classList.contains('active')))); syncPause(); start();
  }
  function cloneBlock(d, src, id) {
    const el = src.cloneNode(true), w = d.defaultView;
    ['data-pw-key', 'data-pw-selected', 'data-pw-new'].forEach((a) => el.removeAttribute(a));
    el.classList.remove('pwh-in'); el.style.opacity = '';
    el.removeAttribute('contenteditable'); el.querySelectorAll('[contenteditable]').forEach((n) => n.removeAttribute('contenteditable'));
    el.setAttribute('data-pw-new', id);
    el.querySelectorAll('[id]').forEach((n) => { n.id = n.id + '-' + id; });
    el.querySelectorAll('label[for]').forEach((n) => n.setAttribute('for', n.getAttribute('for') + '-' + id));
    el.querySelectorAll('input[name]').forEach((n) => { n.name = n.name + '-' + id; });
    if (w && el.matches('[data-hero-carousel]')) demoCarousel(w, el);
    if (w && el.querySelectorAll('.pwh-slide').length > 1) heroSlides(w, el);
    return el;
  }

  /* Canvas block UI — Build-WebStore- src/components/editor/PreviewFrame.tsx (hover + selected block label, global-block frame, drag ghost,
     drop line, edge auto-scroll), BlockActionBar.tsx (floating toolbar), DeleteBlockConfirm trigger, ui/tooltip.tsx and globals.css
     GH-1367 (toolbar is the same dark pill in both themes). Drawn inside the site document; actions call back into the Editor. */
  const UI_ICON = {
    'grip-vertical': '<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    'trash-2': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    'chevron-up': '<path d="m18 15-6-6-6 6"/>', 'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    bold: '<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>',
    italic: '<line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/>',
    underline: '<path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" x2="20" y1="20" y2="20"/>',
    strikethrough: '<path d="M16 4H9a3 3 0 0 0-2.83 4"/><path d="M14 12a4 4 0 0 1 0 8H6"/><line x1="4" x2="20" y1="12" y2="12"/>',
    'align-left': '<line x1="21" x2="3" y1="6" y2="6"/><line x1="15" x2="3" y1="12" y2="12"/><line x1="17" x2="3" y1="18" y2="18"/>',
    'align-center': '<line x1="21" x2="3" y1="6" y2="6"/><line x1="17" x2="7" y1="12" y2="12"/><line x1="19" x2="5" y1="18" y2="18"/>',
    'align-right': '<line x1="21" x2="3" y1="6" y2="6"/><line x1="21" x2="9" y1="12" y2="12"/><line x1="21" x2="7" y1="18" y2="18"/>',
    'align-justify': '<line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/>',
    'link-2': '<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    list: '<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',
    'list-ordered': '<path d="M10 12h11"/><path d="M10 18h11"/><path d="M10 6h11"/><path d="M4 10h2"/><path d="M4 6h1v4"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', 'loader-circle': '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>'
  };
  const uiSvg = (n, s) => '<svg width="' + s + '" height="' + s + '" style="width:' + s + 'px;height:' + s + 'px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ((window.__pwIcons && window.__pwIcons[n]) || UI_ICON[n] || '') + '</svg>';
  const blockLabel = (t) => String(t || '').split('-').map((x) => x.charAt(0).toUpperCase() + x.slice(1)).join(' ');
  const GLOBAL_T = ['navigation', 'footer', 'breadcrumb'], FLOAT_T = ['socialWidget', 'whatsapp-button', 'cartWidget'];

  /* Inline text edits are stored per text element: every h1-h6/p/span/a/button/li/label of a block gets a stable data-pw-t index
     while the block is still pristine, so the same element can be found again in the Preview frame and after page switches. */
  const TEXT_SEL = 'h1,h2,h3,h4,h5,h6,p,span,a,button,li,label';
  function tagTexts(b) { if (!b || b.querySelector('[data-pw-t]')) return; b.querySelectorAll(TEXT_SEL).forEach((x, i) => x.setAttribute('data-pw-t', String(i))); }
  function serializeText(el) { const c = el.cloneNode(true); c.removeAttribute('contenteditable'); c.querySelectorAll('[contenteditable]').forEach((x) => x.removeAttribute('contenteditable')); c.removeAttribute('data-pw-t'); c.removeAttribute('spellcheck'); return c.outerHTML; }
  function replaceText(el, html, n) { const t = el.ownerDocument.createElement('template'); t.innerHTML = String(html || '').trim(); const nx = t.content.firstElementChild; if (!nx) return null; nx.setAttribute('data-pw-t', n); el.replaceWith(nx); return nx; }
  /* Prototype stand-in for /api/ai/rewrite-text (no model): a few simple rules read from the instruction. */
  function rewriteText(text, ins) {
    const s = String(ins || '').toLowerCase(), t = String(text || '').trim(), words = t.split(/\s+/).filter(Boolean), end = /[.!?]$/.test(t) ? t.slice(-1) : '', base = end ? t.slice(0, -1) : t;
    if (/upper|caps|in hoa|viết hoa/.test(s)) return t.toUpperCase();
    if (/lower|chữ thường/.test(s)) return t.toLowerCase();
    if (/short|concise|brief|ngắn|gọn/.test(s)) return words.slice(0, Math.max(2, Math.ceil(words.length * 0.6))).join(' ').replace(/[,;:\u2013\u2014-]+$/, '') + end;
    if (/premium|luxur|elegant|sang/.test(s)) return 'Beautifully crafted \u2014 ' + base.charAt(0).toLowerCase() + base.slice(1) + end;
    if (/friendl|warm|thân thiện/.test(s)) return base + ', made just for you' + (end || '.');
    if (/exclaim|excit|energ|sôi động/.test(s)) return base + '!';
    if (/question|câu hỏi/.test(s)) return base + '?';
    return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }
  function textUiHtml() {
    const b = (c, t, i) => '<button type="button" class="pwr-b" data-c="' + c + '" title="' + t + '">' + uiSvg(i, 16) + '</button>', SEP = '<div class="pwr-sep"></div>';
    const SW = ['#000000', '#FFFFFF', '#EF4444', '#F97316', '#EAB308', '#22C55E', '#3B82F6', '#8B5CF6', '#EC4899', '#6B7280'];
    return '<div class="pwu-box pwu-thov"></div><div class="pwu-rt" data-wysiwyg-toolbar>'
      + '<div class="pwr-rel"><select class="pwr-sel" title="Change formatting style">' + [['P', 'Paragraph'], ['H1', 'Heading 1'], ['H2', 'Heading 2'], ['H3', 'Heading 3'], ['H4', 'Heading 4'], ['H5', 'Heading 5'], ['H6', 'Heading 6']].map((o) => '<option value="' + o[0] + '">' + o[1] + '</option>').join('') + '</select></div>' + SEP
      + '<div class="pwr-fs"><button type="button" class="pwr-fsb" data-c="fs-" title="Decrease font size">\u2212</button><input class="pwr-fsi" type="text" inputmode="numeric" value="16" aria-label="Font size"><button type="button" class="pwr-fsb" data-c="fs+" title="Increase font size">+</button></div>' + SEP
      + b('bold', 'Bold', 'bold') + b('italic', 'Italic', 'italic') + b('underline', 'Underline', 'underline') + b('strikeThrough', 'Strikethrough', 'strikethrough') + SEP
      + b('justifyLeft', 'Align left', 'align-left') + b('justifyCenter', 'Align center', 'align-center') + b('justifyRight', 'Align right', 'align-right') + b('justifyFull', 'Justify', 'align-justify') + SEP
      + '<div class="pwr-rel">' + b('link', 'Insert link', 'link-2') + '<div class="pwr-pop pwr-linkp"><input class="pwr-linkin" type="url" placeholder="https://..."><button type="button" class="pwr-apply" data-c="link-apply">Apply</button><button type="button" class="pwr-cancel" data-c="link-cancel">Cancel</button></div></div>'
      + '<div class="pwr-rel"><button type="button" class="pwr-b" data-c="color" title="Text color"><span class="pwr-pal">' + uiSvg('palette', 16) + '<span class="pwr-palbar"></span></span></button><div class="pwr-pop pwr-colp"><div class="pwr-sws">' + SW.map((c) => '<button type="button" class="pwr-sw" data-c="swatch" data-v="' + c + '" title="' + c + '" style="background-color:' + c + '"></button>').join('') + '</div><div class="pwr-div"></div><div class="pwr-colrow"><label class="pwr-colpick" title="Pick custom color"><span class="pwr-colsw"></span><input class="pwr-colin" type="color" value="#000000"></label><div class="pwr-hex"><span class="pwr-hexl">HEX</span><input class="pwr-hexin" type="text" maxlength="7" placeholder="#000000" value="#000000"></div></div></div></div>'
      + '<div class="pwr-rel">' + b('list', 'List', 'list') + '<div class="pwr-pop pwr-listp"><button type="button" class="pwr-li" data-c="ul">' + uiSvg('list', 14) + ' Bullet</button><button type="button" class="pwr-li" data-c="ol">' + uiSvg('list-ordered', 14) + ' Numbered</button></div></div>'
      + '<button type="button" class="pwr-ai" data-c="ai" title="Edit with AI">' + uiSvg('sparkles', 16) + '</button></div>'
      + '<div class="pwu-aip" data-inline-edit-popover><div class="pwa-card"><div class="pwa-head"><div><div class="pwa-k">Inline AI edit</div><div class="pwa-type"></div></div><button type="button" class="pwa-x" aria-label="Close">' + uiSvg('x', 16) + '</button></div>'
      + '<div class="pwa-cur"><div class="pwa-lab">Current text</div><p class="pwa-txt"></p></div>'
      + '<div class="pwa-ins"><label class="pwa-lab" for="pwa-ta">How would you like to change this?</label><textarea id="pwa-ta" class="pwa-ta" maxlength="300" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="For example: make this shorter and more premium"></textarea><div class="pwa-cnt">0/300</div></div>'
      + '<div class="pwa-act"><button type="button" class="pwa-cancel">Cancel</button><button type="button" class="pwa-apply" disabled></button></div></div></div>';
  }

  function mountUI(d, api) {
    if (d.__pwUI && d.__pwUI.root.isConnected) return d.__pwUI;
    ensureCss(d);
    const w = d.defaultView, root = d.createElement('div');
    root.id = 'pw-ui';
    root.innerHTML = '<div class="pwu-box pwu-hov"><span class="pwu-lab"></span></div><div class="pwu-box pwu-sel"></div><span class="pwu-box pwu-lab pwu-slab"></span><div class="pwu-box pwu-gsel"><span class="pwu-lab"></span></div><div class="pwu-bar" role="toolbar" aria-label="Block actions"></div><div class="pwu-tip" role="tooltip"></div><div class="pwu-ghost"><div class="pwu-ghost-in"></div><div class="pwu-pill">' + uiSvg('grip-vertical', 14) + '<span></span></div></div><div class="pwu-line"></div>' + textUiHtml();
    d.body.appendChild(root);
    const q = (s) => root.querySelector(s);
    const hov = q('.pwu-hov'), hovLab = hov.firstChild, sel = q('.pwu-sel'), slab = q('.pwu-slab'), gsel = q('.pwu-gsel'), gLab = gsel.firstChild;
    const bar = q('.pwu-bar'), tip = q('.pwu-tip'), ghost = q('.pwu-ghost'), pill = q('.pwu-pill span'), line = q('.pwu-line');
    let hovered = null, hoverT = 0, tipT = 0, barKey = '', drag = null;
    let ed = null, edBlock = null, edOrig = null, savedRange = null, liveT = 0, tHov = null, tHovEl = null, tHovT = 0, tClrT = 0;
    let st = {}, fsVal = 16, lastFs = null, lastColor = null, activeColor = '#000000', pop = '', fsSkip = false, aiOpen = false, aiBusy = false, aiT = 0, aiTarget = null;
    const typeOf = (el) => el.getAttribute('data-block-type') || '';
    const fixedOf = (el) => !!el.closest('#pw-float');
    const live = (el) => !!el && el.isConnected && el.ownerDocument === d;
    const body = () => { const m = d.getElementById('main'); return m ? Array.from(m.children).filter((x) => x.hasAttribute('data-block-type')) : []; };
    const layout = (el) => { const r = el.getBoundingClientRect(), fc = el.firstElementChild, ct = fc ? fc.getBoundingClientRect().top : r.top, top = ct > r.top ? ct : r.top; return { top, left: r.left, width: r.width, height: r.height - (top - r.top) }; };
    const put = (n, r, fixed, size) => {
      const sy = fixed ? 0 : w.scrollY, sx = fixed ? 0 : w.scrollX;
      n.style.position = fixed ? 'fixed' : 'absolute'; n.style.top = r.top + sy + 'px'; n.style.left = r.left + sx + 'px';
      if (size !== false) { n.style.width = r.width + 'px'; n.style.height = r.height + 'px'; }
      n.style.display = 'block';
    };
    const hide = (n) => { n.style.display = 'none'; };
    const showHover = (el) => {
      if (drag || !live(el) || el === api.selected() || GLOBAL_T.includes(typeOf(el))) return hide(hov);
      hovLab.textContent = blockLabel(typeOf(el));
      put(hov, el.getBoundingClientRect(), fixedOf(el));
    };
    const clearHover = () => { w.clearTimeout(hoverT); hoverT = w.setTimeout(() => { hovered = null; hide(hov); }, 250); };
    d.addEventListener('mouseover', (e) => {
      const t = e.target && e.target.nodeType === 1 ? e.target : null;
      if (!t || drag || t.closest('#pw-ui')) return;
      const el = t.closest('[data-block-type]');
      if (!el) return clearHover();
      w.clearTimeout(hoverT);
      if (el !== hovered) { hovered = el; showHover(el); }
    });
    d.documentElement.addEventListener('mouseleave', clearHover);

    const btn = (cls, title, icon, size) => '<button type="button" class="pwu-btn ' + cls + '"' + (title ? ' title="' + title + '"' : '') + '>' + uiSvg(icon, size) + '</button>';
    const SEP = '<div class="pwu-sep"></div>';
    const renderBar = (idx, total, floating, mobile) => {
      let h = '';
      if (!mobile && !floating) h += btn('pwu-grip', 'Drag to reorder', 'grip-vertical', 16) + SEP;
      if (mobile && !floating) h += btn('pwu-up', 'Move up', 'chevron-up', 16) + btn('pwu-down', 'Move down', 'chevron-down', 16) + SEP;
      if (!floating) h += btn('pwu-dup', 'Duplicate block', 'copy', 14);
      h += btn('pwu-ai', 'Edit with AI', 'sparkles', 14) + SEP + '<span class="pwu-tipw">' + btn('pwu-del', '', 'trash-2', 14) + '</span>';
      bar.innerHTML = h;
      const up = bar.querySelector('.pwu-up'), dn = bar.querySelector('.pwu-down');
      if (up) up.disabled = idx <= 0;
      if (dn) dn.disabled = idx >= total - 1;
    };
    const hideTip = () => { w.clearTimeout(tipT); tip.classList.remove('on'); };
    const hideBar = () => { bar.classList.remove('on'); barKey = ''; hideTip(); };
    const showBar = (el, t, L, fixed) => {
      const list = body(), idx = list.indexOf(el), floating = FLOAT_T.includes(t), mobile = !!(api.mobile && api.mobile());
      const key = [idx, list.length, floating, mobile].join('|');
      if (key !== barKey) { barKey = key; hideTip(); renderBar(idx, list.length, floating, mobile); }
      const sy = fixed ? 0 : w.scrollY, sx = fixed ? 0 : w.scrollX;
      bar.style.position = fixed ? 'fixed' : 'absolute'; bar.style.top = L.top - 44 + sy + 'px'; bar.style.left = L.left + L.width / 2 + sx + 'px';
      bar.classList.add('on');
    };
    const syncBlock = () => {
      if (!root.isConnected && d.body) d.body.appendChild(root);
      if (drag) return;
      if (hovered && !live(hovered)) { hovered = null; hide(hov); } else if (hovered) showHover(hovered);
      const el = api.selected();
      if (!live(el)) { hide(sel); hide(slab); hide(gsel); return hideBar(); }
      const t = typeOf(el), fixed = fixedOf(el), L = layout(el);
      if (GLOBAL_T.includes(t)) { hide(sel); hide(slab); hideBar(); gLab.textContent = t.replace(/-/g, ' '); return put(gsel, L, fixed); }
      hide(gsel);
      put(sel, el.getBoundingClientRect(), fixed);
      slab.textContent = blockLabel(t); put(slab, L, fixed, false);
      if (ed) hideBar(); else showBar(el, t, L, fixed);
    };

    const showTip = (b) => {
      const el = api.selected(); if (!live(el) || !b.isConnected || !bar.classList.contains('on')) return;
      tip.textContent = 'Delete ' + typeOf(el);
      const r = b.getBoundingClientRect(), fixed = bar.style.position === 'fixed', sy = fixed ? 0 : w.scrollY, sx = fixed ? 0 : w.scrollX;
      tip.style.position = fixed ? 'fixed' : 'absolute'; tip.style.left = r.left + r.width / 2 + sx + 'px';
      tip.classList.add('on'); tip.style.top = r.top - 6 - tip.offsetHeight + sy + 'px';
    };
    bar.addEventListener('mousedown', (e) => e.stopPropagation());
    bar.addEventListener('click', (e) => {
      e.stopPropagation();
      const b = e.target.closest && e.target.closest('.pwu-btn'), el = api.selected();
      if (!b || b.disabled || !live(el)) return;
      const idx = body().indexOf(el);
      if (b.classList.contains('pwu-dup')) api.duplicate(el);
      else if (b.classList.contains('pwu-ai')) api.ai(el);
      else if (b.classList.contains('pwu-del')) { hideTip(); api.del(el); }
      else if (b.classList.contains('pwu-up')) api.move(el, idx - 1);
      else if (b.classList.contains('pwu-down')) api.move(el, idx + 1);
    });
    bar.addEventListener('pointerover', (e) => {
      const b = e.target.closest && e.target.closest('.pwu-tipw');
      if (!b || (e.relatedTarget && b.contains(e.relatedTarget)) || tip.classList.contains('on')) return;
      w.clearTimeout(tipT); tipT = w.setTimeout(() => showTip(b), 200);
    });
    bar.addEventListener('pointerout', (e) => { const b = e.target.closest && e.target.closest('.pwu-tipw'); if (b && !(e.relatedTarget && b.contains(e.relatedTarget))) hideTip(); });

    const move = (y) => {
      drag.y = y;
      ghost.style.top = y - drag.off + 'px';
      const list = body().filter((x) => !GLOBAL_T.includes(typeOf(x))).map((x) => ({ x, L: layout(x) })).sort((a, b) => a.L.top - b.L.top);
      const me = list.find((l) => l.x === drag.el), rest = list.filter((l) => l.x !== drag.el);
      if (!me || !rest.length) { drag.idx = null; line.classList.remove('on'); return; }
      const top = y - drag.off, hit = top < me.L.top ? top : top + me.L.height;
      let n = rest.length;
      for (let i = 0; i < rest.length; i++) { if (hit < rest[i].L.top + rest[i].L.height / 2) { n = i; break; } }
      drag.idx = n;
      const at = n >= rest.length ? rest[rest.length - 1].L.top + rest[rest.length - 1].L.height : rest[n].L.top;
      line.style.left = '20px'; line.style.width = Math.max(160, d.documentElement.clientWidth - 40) + 'px'; line.style.top = at - 2 + 'px';
      line.classList.add('on');
    };
    const onMove = (e) => { const now = Date.now(); if (now - drag.t < 16) return; drag.t = now; move(e.clientY); };
    const onScroll = () => { if (drag) move(drag.y); };
    const edge = () => {
      if (!drag) return;
      const top = drag.y, bottom = w.innerHeight - drag.y;
      let s = 0;
      if (top < 72) s = -Math.max(4, Math.min(24, ((72 - top) / 72) * 24));
      else if (bottom < 72) s = Math.max(4, Math.min(24, ((72 - bottom) / 72) * 24));
      if (s) { w.scrollBy(0, s); move(drag.y); }
      drag.raf = w.requestAnimationFrame(edge);
    };
    const end = () => {
      if (!drag) return;
      const dr = drag; drag = null;
      w.cancelAnimationFrame(dr.raf);
      w.removeEventListener('pointermove', onMove); w.removeEventListener('pointerup', end); w.removeEventListener('pointercancel', end); w.removeEventListener('blur', end); w.removeEventListener('scroll', onScroll);
      body().forEach((x) => { x.style.opacity = ''; });
      ghost.classList.remove('on'); line.classList.remove('on'); root.classList.remove('dragging');
      const from = body().indexOf(dr.el);
      if (dr.idx !== null && from >= 0 && dr.idx !== from) api.move(dr.el, dr.idx);
      sync();
    };
    bar.addEventListener('pointerdown', (e) => {
      const b = e.target.closest && e.target.closest('.pwu-grip'), el = api.selected();
      if (!b || e.button !== 0 || !live(el) || drag) return;
      e.preventDefault(); e.stopPropagation();
      try { b.setPointerCapture(e.pointerId); } catch (x) {}
      const L = layout(el);
      w.clearTimeout(hoverT); hovered = null; hide(hov); hideTip();
      drag = { el, off: e.clientY - L.top, y: e.clientY, t: 0, idx: null, raf: 0 };
      root.classList.add('dragging'); hide(sel); hide(slab);
      el.style.opacity = '0.3';
      pill.textContent = typeOf(el).replace(/-/g, ' ') || 'Block';
      ghost.style.left = L.left + 'px'; ghost.style.width = L.width + 'px'; ghost.style.height = Math.min(L.height, 120) + 'px';
      ghost.classList.add('on');
      move(e.clientY);
      w.addEventListener('pointermove', onMove); w.addEventListener('pointerup', end); w.addEventListener('pointercancel', end); w.addEventListener('blur', end); w.addEventListener('scroll', onScroll, { passive: true });
      drag.raf = w.requestAnimationFrame(edge);
    });


    // ---- Inline text editing: PreviewScripts onTextClick / BLOCK_HOVERED / EXEC_COMMAND / SELECTION_STATE, RichTextToolbar, InlineEditPopover ----
    const VALID = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'SPAN', 'A', 'BUTTON', 'LI', 'LABEL'];
    const thov = q('.pwu-thov'), rt = q('.pwu-rt'), aip = q('.pwu-aip'), $ = (x) => rt.querySelector(x);
    const fsel = $('.pwr-sel'), fsi = $('.pwr-fsi'), linkp = $('.pwr-linkp'), linkIn = $('.pwr-linkin'), colp = $('.pwr-colp'), hexIn = $('.pwr-hexin'), colIn = $('.pwr-colin'), colSw = $('.pwr-colsw'), palBar = $('.pwr-palbar'), listp = $('.pwr-listp');
    const aiTa = aip.querySelector('.pwa-ta'), aiApply = aip.querySelector('.pwa-apply'), aiCnt = aip.querySelector('.pwa-cnt');
    const inEd = (n) => !!(ed && n && (n === ed || ed.contains(n)));
    const saveRange = () => { const s = d.getSelection(); if (s && s.rangeCount && inEd(s.getRangeAt(0).commonAncestorContainer)) savedRange = s.getRangeAt(0).cloneRange(); };
    const restoreRange = () => { const s = d.getSelection(); if (!savedRange || !s) return; s.removeAllRanges(); s.addRange(savedRange); };
    const showTHov = () => { if (!tHov || !live(tHov) || drag) { hide(thov); return; } const r = tHov.getBoundingClientRect(); put(thov, { top: r.top - 4, left: r.left - 4, width: r.width + 8, height: r.height + 8 }, !!tHov.closest('#pw-float')); };
    d.addEventListener('mouseover', (e) => {
      const t = e.target && e.target.nodeType === 1 ? e.target : null;
      if (!t || drag || aiOpen || t.closest('#pw-ui')) return;
      const blk = t.closest('[data-block-type]'); if (!blk) return;
      if (['whatsapp-button', 'cartWidget'].includes(typeOf(blk)) || t.closest('[data-editor-control]')) return;
      if (!VALID.includes(t.tagName) || t.children.length > 1) return;
      const txt = (t.innerText || '').trim(); if (!txt || txt.length < 2 || tHovEl === t) return;
      w.clearTimeout(tHovT); tHovEl = t;
      tHovT = w.setTimeout(() => { w.clearTimeout(tClrT); tHov = t; showTHov(); }, 200);
    });
    d.addEventListener('mouseout', (e) => {
      if (!tHovEl || e.target !== tHovEl) return;
      w.clearTimeout(tHovT); tHovEl = null;
      if (aiOpen) return;
      w.clearTimeout(tClrT); tClrT = w.setTimeout(() => { if (!aiOpen) { tHov = null; hide(thov); } }, 250);
    });

    const rgbHex = (c) => { const m = String(c || '').match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)$/); return m ? '#' + [m[1], m[2], m[3]].map((x) => (+x).toString(16).padStart(2, '0')).join('') : c; };
    const readState = () => {
      const html = ed.innerHTML, cs = w.getComputedStyle(ed);
      const align = ed.style.textAlign || (ed.classList.contains('text-center') ? 'center' : ed.classList.contains('text-right') ? 'right' : ed.classList.contains('text-justify') ? 'justify' : 'left');
      const ifs = parseFloat(ed.style.fontSize), fs = ifs > 0 ? ifs : (parseFloat(cs.fontSize) || 16), rc = ed.style.color || cs.color;
      let linkHref = '', activeList = '';
      if (ed.tagName === 'A') linkHref = ed.getAttribute('href') || '';
      else { const s = d.getSelection(); if (s && s.rangeCount) { let n = s.getRangeAt(0).commonAncestorContainer; if (n.nodeType === 3) n = n.parentNode; while (n && n !== ed) { if (n.tagName === 'A') { linkHref = n.getAttribute('href') || ''; break; } n = n.parentNode; } } }
      if (ed.tagName === 'LI') { const pl = ed.closest('ul, ol'); if (pl) activeList = pl.tagName.toLowerCase(); }
      else { const f = ed.firstElementChild; if (f && (f.tagName === 'UL' || f.tagName === 'OL')) activeList = f.tagName.toLowerCase(); }
      return { bold: /<b\b|<strong\b/i.test(html), italic: /<i\b|<em\b/i.test(html), underline: /<u\b/i.test(html), strikeThrough: /<s\b|<del\b/i.test(html), formatBlock: ed.tagName || 'P', textAlign: align, fontSize: Math.round(fs), color: rc ? rgbHex(rc) : '#000000', linkHref, activeList };
    };
    const setColor = (hex) => {
      activeColor = hex; hexIn.value = hex; palBar.style.backgroundColor = hex; colSw.style.backgroundColor = hex;
      if (/^#[0-9a-fA-F]{6}$/.test(hex)) colIn.value = hex.toLowerCase();
      rt.querySelectorAll('.pwr-sw').forEach((x) => { const c = x.getAttribute('data-v'); x.style.boxShadow = activeColor === c ? '0 0 0 2px #111827, 0 0 0 4px #3b82f6' : c === '#000000' ? 'inset 0 0 0 1px #374151' : 'none'; });
    };
    const on = (b, v) => { if (b) b.classList.toggle('on', !!v); };
    const paintRT = () => {
      fsel.value = String(st.formatBlock || 'P').toUpperCase(); if (fsel.selectedIndex < 0) fsel.selectedIndex = 0;
      const fs = Number(st.fontSize); if (fs > 0 && fs !== lastFs) { lastFs = fs; fsVal = fs; fsi.value = String(fs); }
      const c = String(st.color || ''); if (/^#[0-9a-fA-F]{6}$/.test(c) && c !== lastColor) { lastColor = c; setColor(c); }
      ['bold', 'italic', 'underline', 'strikeThrough'].forEach((k) => on($('[data-c="' + k + '"]'), st[k]));
      const al = String(st.textAlign || 'left');
      [['justifyLeft', 'left'], ['justifyCenter', 'center'], ['justifyRight', 'right'], ['justifyFull', 'justify']].forEach((p) => on($('[data-c="' + p[0] + '"]'), al === p[1]));
      on($('[data-c="link"]'), pop === 'link'); on($('[data-c="color"]'), pop === 'color');
      on($('[data-c="list"]'), pop === 'list' || st.activeList === 'ul' || st.activeList === 'ol');
      on($('[data-c="ul"]'), st.activeList === 'ul'); on($('[data-c="ol"]'), st.activeList === 'ol');
      linkp.classList.toggle('on', pop === 'link'); colp.classList.toggle('on', pop === 'color'); listp.classList.toggle('on', pop === 'list');
    };
    const postState = () => { if (!ed) return; st = readState(); paintRT(); };
    const positionRT = () => {
      if (!ed) return;
      const r = ed.getBoundingClientRect(), vw = d.documentElement.clientWidth, mob = !!(api.mobile && api.mobile()), H = mob ? 96 : 48, W = Math.min(560, vw - 16);
      let top = r.top - H;
      const left = Math.max(8, Math.min(r.left + r.width / 2 - W / 2, vw - W - 8));
      if (top < 8) top = r.top + r.height + 8;
      rt.style.top = top + 'px'; rt.style.left = left + 'px'; rt.style.width = mob ? W + 'px' : '';
    };
    const positionAI = () => {
      const tg = ed || aiTarget; if (!aiOpen || !tg || !live(tg)) return;
      const r = tg.getBoundingClientRect(), vw = d.documentElement.clientWidth, vh = w.innerHeight, te = !!ed, flip = te && r.top - 12 < 48;
      const below = !(vh - (r.top + r.height) < 200 + 8 + (flip ? 48 : 0) && r.top - 12 >= 200 + (te ? 48 : 0));
      const pw = Math.min(360, vw - 16);
      aip.style.width = pw + 'px'; aip.style.left = Math.max(8, Math.min(r.left + r.width / 2 - pw / 2, vw - pw - 8)) + 'px';
      if (below) { aip.style.top = r.top + r.height + 8 + (flip ? 48 : 0) + 'px'; aip.style.transform = ''; }
      else { aip.style.top = r.top - 12 - (te ? 48 : 0) + 'px'; aip.style.transform = 'translateY(-100%)'; }
    };
    const commitLive = () => { if (ed && api.textCommit) api.textCommit(ed); };

    const SIZE_RE = /\b(md:)?text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)\b/g;
    const TAG_SIZES = { H1: 'text-4xl md:text-6xl', H2: 'text-3xl md:text-4xl', H3: 'text-2xl md:text-3xl', H4: 'text-xl md:text-2xl', H5: 'text-lg md:text-xl', H6: 'text-base md:text-lg', P: 'text-base' };
    const safeUrl = (u) => { try { return ['http:', 'https:', 'mailto:', 'tel:'].includes(new URL(u, 'https://example.com/').protocol); } catch (x) { return false; } };
    const exec = (cmd, val) => {
      if (!ed) return;
      ed.focus(); restoreRange();
      const s = d.getSelection(), hasSel = () => !!(s && s.rangeCount && !s.getRangeAt(0).collapsed), selectAll = (el) => { const r = d.createRange(); r.selectNodeContents(el); s.removeAllRanges(); s.addRange(r); };
      if (cmd === 'formatBlock' && val && ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P'].includes(val.toUpperCase())) {
        const tag = val.toUpperCase();
        if (ed.tagName !== tag) {
          const n = d.createElement(tag); n.innerHTML = ed.innerHTML;
          const cls = (ed.getAttribute('class') || '').replace(SIZE_RE, '').replace(/\s+/g, ' ').trim();
          n.setAttribute('class', (cls + ' ' + (TAG_SIZES[tag] || '')).trim());
          const os = ed.getAttribute('style');
          if (os) { const k = os.split(';').map((x) => x.trim()).filter((x) => x && !x.toLowerCase().startsWith('font-size')).join(';'); if (k) n.setAttribute('style', k); } const typo = ed.__pwTypo || (() => { const cs = w.getComputedStyle(ed); return { fontFamily: cs.fontFamily, fontStyle: cs.fontStyle, fontWeight: cs.fontWeight, letterSpacing: cs.letterSpacing, textTransform: cs.textTransform, color: cs.color }; })(); Object.keys(typo).forEach((p) => { if (!n.style[p]) n.style[p] = typo[p]; }); n.__pwTypo = typo;
          if (ed.hasAttribute('data-pw-t')) n.setAttribute('data-pw-t', ed.getAttribute('data-pw-t'));
          n.__pwStart = ed.__pwStart; n.setAttribute('contenteditable', 'true');
          if (tHov === ed) tHov = n;
          ed.replaceWith(n); ed = n; n.focus(); selectAll(n); saveRange();
        }
      } else if (['bold', 'italic', 'underline'].includes(cmd)) {
        if (hasSel()) d.execCommand(cmd, false);
        else {
          const raw = ed.innerHTML, text = (ed.innerText || '').trim();
          let b = /<b\b|<strong\b/i.test(raw), i = /<i\b|<em\b/i.test(raw), u = /<u\b/i.test(raw);
          if (cmd === 'bold') b = !b; if (cmd === 'italic') i = !i; if (cmd === 'underline') u = !u;
          let h = text; if (u) h = '<u>' + h + '</u>'; if (i) h = '<i>' + h + '</i>'; if (b) h = '<b>' + h + '</b>';
          ed.innerHTML = h; selectAll(ed);
        }
        saveRange();
      } else if (['justifyLeft', 'justifyCenter', 'justifyRight', 'justifyFull'].includes(cmd)) {
        ed.style.textAlign = { justifyLeft: 'left', justifyCenter: 'center', justifyRight: 'right', justifyFull: 'justify' }[cmd] || '';
        ed.classList.remove('text-left', 'text-center', 'text-right', 'text-justify');
      } else if ((cmd === 'fontSize' || cmd === 'fontName') && val) {
        if (hasSel()) {
          d.execCommand('styleWithCSS', false, 'true');
          if (cmd === 'fontName') d.execCommand('fontName', false, val);
          else { d.execCommand('fontSize', false, '7'); ed.querySelectorAll('font[size="7"], [style*="font-size: -webkit-xxx-large"], [style*="font-size: xxx-large"]').forEach((x) => { x.removeAttribute('size'); x.style.fontSize = parseFloat(val) + 'px'; }); }
          d.execCommand('styleWithCSS', false, 'false');
        } else if (cmd === 'fontName') ed.style.fontFamily = val;
        else { const px = parseFloat(val); if (!isNaN(px) && px > 0) ed.style.fontSize = px + 'px'; }
      } else if (cmd === 'foreColor' && val) {
        if (hasSel()) { d.execCommand('styleWithCSS', false, 'true'); d.execCommand('foreColor', false, val); d.execCommand('styleWithCSS', false, 'false'); }
        else ed.style.color = val;
      } else if (cmd === 'createLink' && val) {
        if (!safeUrl(val)) return;
        const a = d.createElement('a'); a.href = val; a.target = '_blank'; a.rel = 'noopener noreferrer';
        if (hasSel()) { const r = s.getRangeAt(0); try { r.surroundContents(a); } catch (x) { a.appendChild(r.extractContents()); r.insertNode(a); } s.removeAllRanges(); }
        else { a.innerHTML = ed.innerHTML; ed.innerHTML = ''; ed.appendChild(a); }
        saveRange();
      } else if (cmd === 'insertUnorderedList' || cmd === 'insertOrderedList') {
        const lt = cmd === 'insertUnorderedList' ? 'ul' : 'ol', ot = lt === 'ul' ? 'ol' : 'ul', ls = lt === 'ul' ? 'list-style-type:disc;padding-left:1.5em' : 'list-style-type:decimal;padding-left:1.5em';
        if (ed.tagName === 'LI') {
          const al = ed.closest('ul, ol'), ce = al && al.parentElement;
          if (al && ce) {
            ed.removeAttribute('contenteditable');
            if (al.tagName.toLowerCase() === lt) ce.innerHTML = Array.from(al.children).filter((x) => x.tagName === 'LI').map((x) => x.innerHTML).join('<br>');
            else { const nl = d.createElement(lt); nl.setAttribute('style', ls); nl.innerHTML = al.innerHTML; al.replaceWith(nl); }
            ed = ce; if (edOrig) edOrig.tag = ce.tagName; ed.setAttribute('contenteditable', 'true'); ed.focus();
          }
        } else {
          const h = ed.innerHTML, same = ed.querySelector(lt), other = ed.querySelector(ot), hl = h.trim().toLowerCase();
          if (same && hl.startsWith('<' + lt)) ed.innerHTML = Array.from(same.querySelectorAll('li')).map((x) => x.innerHTML).join('<br>');
          else if (other && hl.startsWith('<' + ot)) { const nl = d.createElement(lt); nl.setAttribute('style', ls); nl.innerHTML = other.innerHTML; other.replaceWith(nl); }
          else { const lines = h.split(/<br\s*\/?>/i).map((x) => x.trim()).filter(Boolean); ed.innerHTML = '<' + lt + ' style="' + ls + '">' + (lines.length ? lines : [h]).map((x) => '<li>' + x + '</li>').join('') + '</' + lt + '>'; }
        }
      } else d.execCommand(cmd, false, val);
      saveRange(); postState(); commitLive(); positionRT();
    };
    const applyColor = (hex) => { setColor(hex); exec('foreColor', hex); };
    const setFs = (v) => { v = Math.max(8, Math.min(96, v)); fsVal = v; fsi.value = String(v); exec('fontSize', String(v)); };

    const landed = (x, y) => {
      if (typeof d.caretRangeFromPoint === 'function') { const r = d.caretRangeFromPoint(x, y); return !!r && !!r.startContainer && r.startContainer.nodeType === 3; }
      if (typeof d.caretPositionFromPoint === 'function') { const p = d.caretPositionFromPoint(x, y); return !!p && !!p.offsetNode && p.offsetNode.nodeType === 3; }
      return true;
    };
    const closePops = () => { pop = ''; linkp.classList.remove('on'); colp.classList.remove('on'); listp.classList.remove('on'); };
    const aiPaint = () => { const v = aiTa.value; aiCnt.textContent = v.length + '/300'; aiApply.disabled = !v.trim() || aiBusy; aiApply.innerHTML = aiBusy ? uiSvg('loader-circle', 14).replace('<svg', '<svg class="pwa-spin"') + 'Applying\u2026' : uiSvg('sparkles', 14) + 'Apply'; };
    const aiClose = () => { if (!aiOpen && !aiBusy) return; aiOpen = false; aiBusy = false; w.clearTimeout(aiT); aip.classList.remove('on'); };
    const aiOpenFn = () => {
      if (!ed) return;
      aiTarget = ed; aiOpen = true; aiBusy = false;
      aip.querySelector('.pwa-type').textContent = typeOf(edBlock);
      aip.querySelector('.pwa-txt').textContent = edOrig ? edOrig.text : '';
      aiTa.value = ''; aiPaint(); aip.classList.add('on'); positionAI(); aiTa.focus();
    };
    const aiSubmit = () => {
      const ins = aiTa.value.trim(); if (!ins || aiBusy) return;
      const tg = tHov && live(tHov) ? tHov : (ed || aiTarget); if (!tg || !live(tg)) return;
      const text = (tg.innerText || '').trim();
      aiBusy = true; aiPaint();
      aiT = w.setTimeout(() => {
        aiBusy = false;
        const out = rewriteText(text, ins);
        if (live(tg) && out) {
          if (tg.__pwStart == null) tg.__pwStart = serializeText(tg);
          tg.textContent = out;
          if (api.textCommit) api.textCommit(tg);
          if (ed === tg) { savedRange = null; postState(); }
        }
        aiClose(); sync();
      }, 1200);
    };
    const startText = (t, blk) => {
      ed = t; edBlock = blk; t.__pwStart = serializeText(t);
      edOrig = { text: (t.innerText || '').trim(), html: (t.innerHTML || '').trim(), tag: t.tagName };
      t.setAttribute('contenteditable', 'true'); t.focus();
      savedRange = null; lastFs = null; lastColor = null; fsVal = 16; fsi.value = '16'; setColor('#000000'); closePops(); aiClose();
      hideBar(); rt.classList.add('on'); positionRT(); postState();
    };
    const dropText = () => { w.clearTimeout(liveT); liveT = 0; ed = null; edBlock = null; edOrig = null; rt.classList.remove('on'); closePops(); aiClose(); };
    const stopText = () => {
      if (!ed) return;
      const el = ed; w.clearTimeout(liveT); liveT = 0;
      ed = null; edBlock = null;
      el.removeAttribute('contenteditable');
      rt.classList.remove('on'); closePops(); aiClose();
      if (api.textCommit) api.textCommit(el);
      sync();
    };
    const stopAll = () => { aiClose(); stopText(); };
    const textClick = (e) => {
      let t = e.target && e.target.nodeType === 1 ? e.target : null;
      if (!t || drag || t.closest('[data-editor-control]') || t.closest('#pw-ui')) return;
      const blk = t.closest('[data-block-type]'); if (!blk) return;
      const bt = typeOf(blk); if (GLOBAL_T.includes(bt) || bt === 'cartWidget') return;
      if (!landed(e.clientX, e.clientY)) return;
      while (t && t !== blk && t.parentElement !== blk) { if (VALID.includes(t.tagName)) break; t = t.parentElement; }
      if (!t || t === blk || !VALID.includes(t.tagName)) return;
      if (t.hasAttribute('data-no-text-edit')) return;
      if (!t.hasAttribute('data-text-editable') && t.parentElement && t.parentElement.closest('[data-no-text-edit]')) return;
      if (t.getAttribute('data-image-index') !== null) return;
      const kids = Array.from(t.children);
      if (kids.some((c) => c.tagName === 'TABLE')) return;
      if (kids.filter((c) => ['DIV', 'SECTION', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'UL', 'OL'].includes(c.tagName)).length > 1) return;
      if (t.querySelector('[data-editor-control]')) return;
      const txt = (t.innerText || '').trim(); if (!txt || txt.length < 2) return;
      if (ed === t) return;
      if (ed) stopText();
      startText(t, blk);
    };

    rt.addEventListener('mousedown', (e) => { if (e.target.closest && e.target.closest('select, input, .pwr-pop')) return; e.preventDefault(); });
    rt.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('[data-c]'); if (!b || !ed) return;
      e.preventDefault(); e.stopPropagation();
      const c = b.getAttribute('data-c');
      if (c === 'fs-' || c === 'fs+') return setFs(fsVal + (c === 'fs+' ? 1 : -1));
      if (c === 'link' || c === 'color' || c === 'list') { if (c === 'link' && pop !== 'link') linkIn.value = String(st.linkHref || ''); pop = pop === c ? '' : c; return paintRT(); }
      if (c === 'link-apply') { if (linkIn.value) { const u = linkIn.value; linkIn.value = ''; pop = ''; exec('createLink', u); } return; }
      if (c === 'link-cancel') { pop = ''; linkIn.value = ''; return paintRT(); }
      if (c === 'swatch') return applyColor(b.getAttribute('data-v'));
      if (c === 'ul' || c === 'ol') { pop = ''; return exec(c === 'ul' ? 'insertUnorderedList' : 'insertOrderedList'); }
      if (c === 'ai') return aiOpenFn();
      exec(c);
    });
    fsel.addEventListener('change', () => exec('formatBlock', fsel.value));
    fsi.addEventListener('click', () => fsi.select());
    fsi.addEventListener('blur', () => { if (fsSkip) { fsSkip = false; return; } if (ed) setFs(parseInt(fsi.value, 10) || fsVal); });
    fsi.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); fsSkip = true; setFs(parseInt(fsi.value, 10) || fsVal); fsi.blur(); }
      else if (e.key === 'Escape') { fsSkip = true; fsi.value = String(fsVal); fsi.blur(); }
    });
    linkIn.addEventListener('keydown', (e) => { if (e.key === 'Enter' && linkIn.value) { e.preventDefault(); const u = linkIn.value; linkIn.value = ''; pop = ''; exec('createLink', u); } });
    hexIn.addEventListener('input', () => { const v = hexIn.value; if (/^#[0-9a-fA-F]{6}$/.test(v)) { applyColor(v); hexIn.focus(); } else hexIn.value = v; });
    hexIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (/^#[0-9a-fA-F]{6}$/.test(hexIn.value)) { applyColor(hexIn.value); pop = ''; paintRT(); } } });
    colIn.addEventListener('change', () => applyColor(colIn.value));
    aiTa.addEventListener('input', () => { if (aiTa.value.length > 300) aiTa.value = aiTa.value.slice(0, 300); aiPaint(); });
    aiTa.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); aiSubmit(); } });
    aip.querySelector('.pwa-x').addEventListener('click', () => aiClose());
    aip.querySelector('.pwa-cancel').addEventListener('click', () => aiClose());
    aiApply.addEventListener('click', () => aiSubmit());

    d.addEventListener('pointerdown', (e) => {
      const t = e.target;
      if (t && t.closest && t.closest('#pw-ui')) return;
      if (aiOpen) aiClose();
      if (ed && t !== ed && !(t && t.nodeType && ed.contains(t))) stopText();
    }, true);
    d.addEventListener('blur', (e) => { if (!ed || e.target !== ed) return; const r = e.relatedTarget; if (!r || (r.closest && r.closest('#pw-ui'))) return; stopText(); }, true);
    d.addEventListener('keydown', (e) => {
      const t = e.target;
      if (t && t.closest && t.closest('#pw-ui')) { if (e.key === 'Escape' && aiOpen) { e.preventDefault(); aiClose(); } return; }
      if ((e.metaKey || e.ctrlKey) && String(e.key || '').toLowerCase() === 's') { e.preventDefault(); w.clearTimeout(liveT); liveT = 0; commitLive(); return; }
      if (!ed) return;
      if (e.key === 'Escape') { e.preventDefault(); stopAll(); const s = d.getSelection(); if (s) s.removeAllRanges(); return; }
      if (e.key === 'Enter') {
        if (e.shiftKey) { e.preventDefault(); d.execCommand('insertLineBreak'); return; }
        const s = d.getSelection(), n = s && s.rangeCount ? s.getRangeAt(0).commonAncestorContainer : null, p = n && n.parentElement;
        if (!(p && p.closest('li'))) { e.preventDefault(); stopAll(); const s2 = d.getSelection(); if (s2) s2.removeAllRanges(); }
      }
    });
    d.addEventListener('input', (e) => { if (!ed || !inEd(e.target)) return; w.clearTimeout(liveT); liveT = w.setTimeout(() => { liveT = 0; commitLive(); }, 1000); positionRT(); });
    d.addEventListener('selectionchange', () => { if (!ed) return; saveRange(); postState(); });
    w.addEventListener('scroll', () => { if (ed) positionRT(); if (aiOpen) positionAI(); }, { passive: true });

    const syncText = () => {
      if (ed && !live(ed)) dropText();
      if (ed) positionRT();
      if (aiOpen) positionAI();
      if (tHov && !live(tHov)) { tHov = null; tHovEl = null; hide(thov); } else if (tHov) showTHov();
    };
    const sync = () => { syncBlock(); syncText(); };
    setColor('#000000'); aiPaint();

    w.addEventListener('resize', sync);
    if (w.ResizeObserver) { try { new w.ResizeObserver(() => sync()).observe(d.body); } catch (x) {} }
    const ui = { root, sync, textClick, stopText: stopAll, editing: () => ed };
    d.__pwUI = ui;
    sync();
    return ui;
  }

  function pool(d) {
    if (d.__pwPool) return d.__pwPool;
    const base = (t) => Array.from(d.querySelectorAll('#main > [data-block-type="' + t + '"]:not([data-pw-new])'));
    const src = (img) => (img && img.getAttribute('src')) || '';
    const txt = (el) => ((el && el.textContent) || '').replace(/\s+/g, ' ').trim();
    const imgs = (t) => base(t).flatMap((s) => Array.from(s.querySelectorAll('img')).map(src)).filter(Boolean);
    const p = {
      hero: imgs('hero'), about: imgs('about'), blog: imgs('blog-list'),
      cats: base('carousel').flatMap((s) => Array.from(s.querySelectorAll('.card'))).map((k) => ({ img: src(k.querySelector('img')), title: txt(k.querySelector('h3')), text: txt(k.querySelector('p')) })),
      products: base('products-featured').flatMap((s) => Array.from(s.querySelectorAll('.product-card'))).map((k) => ({ img: src(k.querySelector('img')), name: txt(k.querySelector('h3')), price: txt(k.querySelector('p')) }))
    };
    p.all = [].concat(p.products.map((x) => x.img), p.cats.map((x) => x.img), p.hero, p.about, p.blog).filter(Boolean);
    if (p.all.length) d.__pwPool = p;
    return p;
  }

  function ensureCss(d) {
    if (!d.head || d.getElementById('pw-blocks-css')) return;
    const st = d.createElement('style'); st.id = 'pw-blocks-css'; st.textContent = CSS + VCSS + CARCSS + XCSS + FCSS + NCSS + TWCSS; d.head.appendChild(st);
  }

  function build(d, html, imgs) {
    const w = d.createElement('div'); w.innerHTML = html.trim();
    const el = w.firstElementChild; if (!el) return null;
    el.querySelectorAll('img[data-pwi]').forEach((img) => { img.src = imgs[+img.getAttribute('data-pwi')] || ''; img.removeAttribute('data-pwi'); });
    return el;
  }

  function create(d, rec, ctx) {
    const t = TPL[rec.key]; if (!t) return null;
    const imgs = [], pl = ctx.pool || { hero: [], about: [], blog: [], cats: [], products: [], all: [] };
    const im = (src, alt) => { if (!src) return '<span class="pwb-ph"></span>'; imgs.push(src); return `<img data-pwi="${imgs.length - 1}" alt="${esc(alt)}" loading="lazy">`; };
    const products = pl.products.length ? pl.products : [1, 2, 3].map((n) => ({ img: '', name: 'Product ' + n, price: 'RM 0.00' }));
    const el = build(d, t({ b: esc(ctx.brand), B: ctx.brand || '', g: ctx.g || {}, pool: pl, products, editor: !!ctx.editor, rec, id: 'pw' + rec.id, im }), imgs);
    if (el) el.setAttribute('data-pw-new', rec.id);
    return el;
  }

  function createFloating(d, type, ctx) {
    const g = ctx.g || {}, brand = ctx.brand || '';
    let html = '';
    if (type === 'whatsapp-button') html = `<div data-block-type="whatsapp-button" data-block-variant="floating"><a class="pwb-wa" href="https://wa.me/60123456789?text=${encodeURIComponent('Hi ' + brand + ", I'd like to know more!")}" target="_blank" rel="noopener noreferrer" aria-label="Chat with us"><span>${WA}<span class="pwb-exp">Chat with us</span></span></a></div>`;
    if (type === 'socialWidget') {
      const links = [['Facebook', 'facebook', '#2563eb', g.fb || 'https://facebook.com/your-page'], ['WhatsApp', 'message-circle', '#16a34a', g.wa && g.wa.replace(/\D/g, '') ? 'https://wa.me/' + g.wa.replace(/\D/g, '') : 'https://wa.me/60123456789'], ['Instagram', 'instagram', '#db2777', g.ig || 'https://instagram.com/yourbrand']];
      html = `<section data-block-type="socialWidget" data-block-variant="floating"><div class="pwb-sw"><span class="pwb-sw-cap">Stay connected</span>${links.map(([l, i, a, u]) => `<a href="${esc(u)}" target="_blank" rel="noreferrer" aria-label="${l}" style="background:linear-gradient(135deg,${a}20,rgba(var(--brand-primary-rgb),.086));border-color:${a}40;color:${a}"><span class="pwb-sw-badge" style="color:${a};border-color:${a}22">${ic(i, 16)}</span><span class="pwb-exp">${l}</span></a>`).join('')}</div></section>`;
    }
    return html ? build(d, html, []) : null;
  }

  function tick(d) {
    d.querySelectorAll('[data-pw-countdown]').forEach((box) => {
      const ms = (+box.getAttribute('data-pw-countdown') || 0) - Date.now();
      if (ms <= 0) { if (!box.__pwDone) { box.__pwDone = true; box.innerHTML = '<p>This offer has ended.</p>'; } return; }
      const v = parts(ms);
      box.querySelectorAll('[data-u]').forEach((el) => { const n = v[+el.getAttribute('data-u')]; if (el.textContent !== n) el.textContent = n; });
    });
  }


  /* Block variants beyond Hero — Build-WebStore- src/blocks/<type>/index.tsx (+ shared SectionWrapper / Typography / design-tokens / decorative/*), re-rendered in place (same element, so
     selection / order / caches stay valid). The block's own markup is kept and restored when its original variant is picked again; text edits made in the Block tab carry across variants. */
  const VCSS = `
.pwv{position:relative;overflow:hidden;box-sizing:border-box;display:block}
.pwv *,.pwv *::before,.pwv *::after{box-sizing:border-box}
.pwv-in{animation:pwv-in .6s cubic-bezier(.22,1,.36,1) both}
@keyframes pwv-in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.pwv-in{animation:none}}
.pwv .pwv-wrap{max-width:1152px;margin:0 auto;padding:0 24px}
@media(min-width:768px){.pwv .pwv-wrap{padding:0 32px}}
@media(min-width:1024px){.pwv .pwv-wrap{padding:0 48px}}
.pwv .pwv-tc{text-align:center}
.pwv .pwv-z{position:relative;z-index:10}
.pwv .pwv-abs{position:absolute;inset:0;pointer-events:none}
.pwv .pwv-h1,.pwv .pwv-h2,.pwv .pwv-h3,.pwv .pwv-h4{margin:0;line-height:1.2;color:inherit;letter-spacing:normal;text-transform:none}
.pwv .pwv-h1{font-size:36px;font-weight:700;line-height:1.25}
.pwv .pwv-h2{font-size:24px;font-weight:700}
.pwv .pwv-h3{font-size:20px;font-weight:600}
.pwv .pwv-h4{font-size:18px;font-weight:600}
.pwv .pwv-lt{line-height:1.25}
.pwv .pwv-p{margin:0;font-size:16px;line-height:1.6;font-weight:400;color:inherit}
.pwv .pwv-lg{font-size:18px}
.pwv .pwv-cap{font-size:14px;line-height:1.4}
@media(min-width:768px){.pwv .pwv-h1{font-size:60px}.pwv .pwv-h2{font-size:30px}.pwv .pwv-h3{font-size:24px}.pwv .pwv-h4{font-size:20px}.pwv .pwv-lg{font-size:20px}}
@media(min-width:1024px){.pwv .pwv-h1{font-size:48px}}
.pwv .pwv-btns{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px}
.pwv .pwv-btns.pwv-g3{gap:12px}
.pwv .pwv-nos{flex-shrink:0}
.pwv a.pwv-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:14px 32px;font-family:inherit;font-size:14px;line-height:20px;font-weight:600;letter-spacing:normal;text-transform:none;text-decoration:none;border-radius:var(--radius-md,8px);transition:transform .2s cubic-bezier(.22,1,.36,1),opacity .2s;cursor:pointer}
.pwv a.pwv-btn:hover{transform:translateY(-2px) scale(1.03)}
.pwv a.pwv-btn:active{transform:scale(.97)}
.pwv a.pwv-pri{background:var(--brand-primary,#0ea5e9);color:#fff;border:0;box-shadow:0 4px 20px rgba(var(--brand-primary-rgb),.25)}
.pwv a.pwv-pri.pwv-inv{background:#fff;color:var(--brand-primary);box-shadow:none}
.pwv a.pwv-out{background:transparent;border:2px solid rgba(var(--brand-primary-rgb),.3);color:var(--brand-primary)}
.pwv a.pwv-out.pwv-inv{border-color:rgba(255,255,255,.7);color:#fff}
.pwv a.pwv-btn2{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:14px 24px;font-family:inherit;font-size:14px;line-height:20px;font-weight:500;letter-spacing:normal;text-transform:none;text-decoration:none;border-radius:6px;color:var(--brand-primary);background:none;border:0;transition:opacity .2s,transform .2s}
.pwv a.pwv-btn2.pwv-inv{color:#fff}
.pwv a.pwv-btn2:hover{opacity:.8;transform:translateX(3px)}
.pwv-cta-banner{padding:80px 0;background:linear-gradient(135deg,var(--brand-primary),var(--brand-secondary));color:#fff}
.pwv-cta-inline{padding:48px 0;background:var(--surface);color:var(--text)}
.pwv-cta-card,.pwv-cta-dark-card{padding:64px 0;background:var(--background);color:var(--text)}
.pwv-cta-image-bg{padding:96px 0;background:linear-gradient(135deg,var(--brand-primary),var(--brand-secondary));color:#fff}
.pwv-cta-split-testimonial{padding:64px 0;background:var(--surface);color:var(--text)}
.pwv-cta-mesh-gradient-hero{padding:112px 0;background:var(--background);color:var(--text)}
@media(min-width:768px){.pwv-cta-banner{padding:112px 0}.pwv-cta-inline{padding:64px 0}.pwv-cta-card,.pwv-cta-dark-card{padding:80px 0}.pwv-cta-image-bg{padding:144px 0}.pwv-cta-split-testimonial{padding:96px 0}.pwv-cta-mesh-gradient-hero{padding:160px 0}}
.pwv-cta-floating-sticky{position:fixed;right:24px;bottom:24px;z-index:51;overflow:visible;padding:0;background:none}
.pwv .pwv-inl{display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:24px;max-width:1024px;margin:0 auto}
.pwv .pwv-inl-t{flex:1;max-width:672px;text-align:center}
@media(min-width:768px){.pwv .pwv-inl{flex-direction:row}.pwv .pwv-inl-t{text-align:left}}
.pwv .pwv-card{position:relative;overflow:hidden;max-width:576px;margin:0 auto;padding:40px;text-align:center;background:var(--surface);border-radius:var(--radius-lg,16px);box-shadow:var(--shadow-lg,0 4px 16px rgba(0,0,0,.1));border:1px solid rgba(var(--brand-primary-rgb),.1)}
.pwv .pwv-dcard{position:relative;overflow:hidden;max-width:672px;margin:0 auto;padding:40px;text-align:center;background:linear-gradient(160deg,#0a0a0a,#1a1a1a);border-radius:var(--radius-lg,16px);box-shadow:0 20px 60px rgba(0,0,0,.4);border:1px solid rgba(var(--brand-primary-rgb),.25);color:#fff}
@media(min-width:768px){.pwv .pwv-card{padding:48px}.pwv .pwv-dcard{padding:56px}}
.pwv .pwv-float{position:relative;overflow:hidden;width:calc(100vw - 3rem);padding:20px 48px 20px 20px;border-radius:16px;background:var(--surface);border:1px solid rgba(var(--brand-primary-rgb),.15);box-shadow:0 25px 50px -12px rgba(0,0,0,.25);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:var(--text);text-align:left}
@media(min-width:768px){.pwv .pwv-float{width:auto;max-width:384px}}
.pwv .pwv-x{position:absolute;top:8px;right:8px;z-index:20;display:flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:8px;border:0;border-radius:9999px;background:none;color:inherit;opacity:.6;cursor:pointer;transition:opacity .2s}
.pwv .pwv-x:hover{opacity:1}
.pwv .pwv-split{display:grid;grid-template-columns:1fr;gap:40px;align-items:center;max-width:1024px;margin:0 auto}
.pwv .pwv-bq{margin:0;text-align:center}
.pwv .pwv-quote{margin:0 0 12px;font-size:20px;font-style:italic;line-height:1.625;color:var(--text)}
.pwv .pwv-st{text-align:center}
@media(min-width:768px){.pwv .pwv-split{grid-template-columns:1fr 1fr}.pwv .pwv-bq,.pwv .pwv-st{text-align:left}.pwv .pwv-quote{font-size:24px}.pwv .pwv-st .pwv-btns{justify-content:flex-start}}
.pwv .pwv-mark{display:flex;align-items:center;justify-content:center;overflow:hidden}
.pwv .pwv-mark span{font-weight:900;line-height:1;white-space:nowrap;user-select:none;font-size:clamp(8rem,28vw,16rem)}
`;
  const vClean = (el) => ((el && el.textContent) || '').replace(/\s+/g, ' ').trim();
  const vEsc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* CTA — src/blocks/cta/index.tsx (Banner / Inline / Card / FloatingSticky / ImageBg / SplitTestimonial / DarkCard / MeshGradientHero; 'floating' → card). */
  function ctaRead(el, prev) {
    const c = prev ? Object.assign({}, prev) : { headline: '', sub: '', cta: '', cta2: '', outline: false };
    const q = (k) => el.querySelector('[data-pwv="' + k + '"]');
    if (el.classList.contains('pwv')) {
      if (q('h')) c.headline = vClean(q('h'));
      c.sub = q('s') ? vClean(q('s')) : el.classList.contains('pwv-cta-split-testimonial') || el.classList.contains('pwv-cta-floating-sticky') ? c.sub : '';
      if (q('b1')) c.cta = vClean(q('b1'));
      if (q('b2')) c.cta2 = vClean(q('b2'));
      return c;
    }
    const h = el.querySelector('h1, h2, h3, h4');
    c.headline = vClean(h);
    const ps = Array.from(el.querySelectorAll('p')).filter((p) => !p.closest('a, button') && vClean(p));
    let s = null; for (let n = h && h.nextElementSibling; n; n = n.nextElementSibling) { if (n.tagName === 'P' && vClean(n)) { s = n; break; } if (n.querySelector && n.querySelector('a')) break; }
    if (!s && h) { const after = ps.find((p) => h.compareDocumentPosition(p) & 4); s = after || ps[0] || null; }
    c.sub = vClean(s || ps[0]);
    const bs = Array.from(el.querySelectorAll('a.button, a.pwv-btn, a[class*="btn"], a.pwb-btn, button')).filter((x) => vClean(x) && !x.closest('nav'));
    c.cta = vClean(bs[0]); c.cta2 = vClean(bs[1]);
    c.outline = !!(bs[0] && /outline|ghost/.test(bs[0].className));
    return c;
  }
  function ctaWrite(el, c) {
    const h = el.querySelector('h1, h2, h3, h4'); if (h && vClean(h) !== c.headline && c.headline) h.textContent = c.headline;
    const bs = Array.from(el.querySelectorAll('a.button, a[class*="btn"], a.pwb-btn')).filter((x) => vClean(x));
    if (bs[0] && c.cta && vClean(bs[0]) !== c.cta) bs[0].textContent = c.cta;
  }
  function ctaMarkup(v, c, o) {
    const inv = (x) => (x ? ' pwv-inv' : '');
    const btn1 = (onInv) => (c.cta ? '<a class="pwv-btn ' + (c.outline ? 'pwv-out' : 'pwv-pri') + inv(onInv) + '" data-pwv="b1" href="#">' + vEsc(c.cta) + '</a>' : '');
    const btn2 = (onInv) => (c.cta2 ? '<a class="pwv-btn2' + inv(onInv) + '" data-pwv="b2" href="#">' + vEsc(c.cta2) + '</a>' : '');
    const btns = (onInv, g3, extra) => '<div class="pwv-btns' + (g3 ? ' pwv-g3' : '') + (extra ? ' ' + extra : '') + '">' + btn1(onInv) + btn2(onInv) + '</div>';
    const H = (lvl, cls, st) => '<h' + lvl + ' class="pwv-h' + lvl + (cls ? ' ' + cls : '') + '" data-pwv="h"' + (st ? ' style="' + st + '"' : '') + '>' + vEsc(c.headline) + '</h' + lvl + '>';
    const S = (cls, st) => (c.sub ? '<p class="pwv-p' + (cls ? ' ' + cls : '') + '" data-pwv="s"' + (st ? ' style="' + st + '"' : '') + '>' + vEsc(c.sub) + '</p>' : '');
    const P1 = 'var(--brand-primary)', P2 = 'var(--brand-secondary)';
    const mesh = (op) => '<div class="pwv-abs" aria-hidden="true" style="opacity:' + op + ';background-image:radial-gradient(at 20% 30%, ' + P1 + ' 0px, transparent 50%),radial-gradient(at 80% 20%, ' + P2 + ' 0px, transparent 50%),radial-gradient(at 40% 80%, ' + P1 + ' 0px, transparent 50%),radial-gradient(at 90% 90%, ' + P2 + ' 0px, transparent 50%);filter:blur(40px)"></div>';
    const stripe = (op) => '<div class="pwv-abs" aria-hidden="true" style="overflow:hidden"><div style="position:absolute;top:30%;left:-20%;width:140%;height:40%;background:linear-gradient(90deg,transparent,' + P1 + ',transparent);opacity:' + op + ';transform:skewY(-6deg)"></div></div>';
    const noise = (op) => { const id = 'pwvn' + Math.random().toString(36).slice(2, 8); return '<svg class="pwv-abs" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><filter id="' + id + '"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"></feTurbulence><feColorMatrix type="saturate" values="0"></feColorMatrix></filter><rect width="100%" height="100%" filter="url(#' + id + ')" opacity="' + op + '"></rect></svg>'; };
    const layered = (col, op) => '<div class="pwv-abs" aria-hidden="true" style="overflow:hidden"><div style="position:absolute;top:10%;left:5%;width:180px;height:180px;border-radius:9999px;background:' + col + ';opacity:' + +(op * 1.2).toFixed(3) + ';filter:blur(20px)"></div><div style="position:absolute;top:60%;right:10%;width:240px;height:240px;border-radius:9999px;background:' + col + ';opacity:' + +(op * 0.8).toFixed(3) + ';filter:blur(30px)"></div><div style="position:absolute;top:30%;right:30%;width:100px;height:100px;background:' + col + ';opacity:' + +(op * 0.6).toFixed(3) + ';transform:rotate(45deg);border-radius:24px"></div></div>';
    const wrap = (inner, tc) => '<div class="pwv-wrap' + (tc ? ' pwv-tc' : '') + '">' + inner + '</div>';
    switch (v) {
      case 'inline': return wrap(stripe(0.06) + '<div class="pwv-z pwv-inl"><div class="pwv-inl-t">' + H(3, '', 'margin-bottom:8px') + S('', 'color:var(--muted)') + '</div>' + btns(false, true, 'pwv-nos') + '</div>');
      case 'card': return wrap('<div class="pwv-card">' + noise(0.06) + '<div class="pwv-z">' + H(3, '', 'margin-bottom:12px') + S('', 'margin-bottom:32px;color:var(--muted)') + btns(false, true) + '</div></div>');
      case 'floating-sticky': return '<div class="pwv-float" role="complementary">' + layered(P1, 0.08) + (o && o.editor ? '' : '<button type="button" class="pwv-x" aria-label="Dismiss" onclick="this.closest(\'[data-block-type]\').style.display=\'none\'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>') + '<div class="pwv-z">' + H(4, '', 'margin-bottom:8px;padding-right:8px') + btn1(false) + '</div></div>';
      case 'image-bg': return wrap(mesh(0.45) + layered('#ffffff', 0.06) + '<div class="pwv-z">' + H(2, 'pwv-lt', 'margin-bottom:16px') + S('pwv-lg', 'opacity:.85;margin:0 auto 32px;max-width:576px') + btns(true) + '</div>', true);
      case 'split-testimonial': return '<div class="pwv-abs pwv-mark" aria-hidden="true"><span style="color:' + P1 + ';opacity:.06">\u201C</span></div>' + wrap('<div class="pwv-z pwv-split"><blockquote class="pwv-bq"><p class="pwv-quote">\u201C' + (c.sub ? '<span data-pwv="s">' + vEsc(c.sub) + '</span>' : 'Trusted by teams who care about every detail.') + '\u201D</p><span class="pwv-cap" style="opacity:.7;color:var(--muted)">' + vEsc(o && o.brand ? '\u2014 Customer of ' + o.brand : '\u2014 A happy customer') + '</span></blockquote><div class="pwv-st">' + H(3, '', 'margin-bottom:16px') + btns(false, true) + '</div></div>');
      case 'dark-card': return wrap('<div class="pwv-dcard">' + noise(0.08) + '<div class="pwv-z">' + H(3, '', 'margin-bottom:12px;color:#fff') + S('', 'margin-bottom:32px;opacity:.8;color:#fff') + btns(true, true) + '</div></div>');
      case 'mesh-gradient-hero': return wrap(mesh(0.55) + '<div class="pwv-z">' + H(1, 'pwv-lt', 'margin-bottom:24px') + S('pwv-lg', 'opacity:.75;margin:0 auto 40px;max-width:672px') + btns(false) + '</div>', true);
      default: return wrap(mesh(0.35) + '<div class="pwv-z">' + H(2, 'pwv-lt', 'margin-bottom:16px') + S('pwv-lg', 'opacity:.85;margin:0 auto 32px;max-width:576px') + btns(true) + '</div>', true);
    }
  }

  /* Carousel — Build-WebStore- src/blocks/carousel/index.tsx (images / cards / testimonials; SectionWrapper padding default py-16 md:py-24, container wide max-w-7xl,
     arrows rgba(primary,.188) 44px→48px, dots 10px (active primary, scale 1.3), slide translateX, autoplay 5000ms). */
  const CARCSS = '\n.pwv-carousel{padding:64px 0;background:transparent;color:var(--text)}@media(min-width:768px){.pwv-carousel{padding:96px 0}}'
    + '.pwv .pwv-wide{max-width:1280px}.pwv .pwv-car-vp{position:relative;overflow:hidden}.pwv .pwv-car-vp.pwv-r16{border-radius:16px}.pwv .pwv-car-vp.pwv-tvp{max-width:768px;margin:0 auto}'
    + '.pwv .pwv-car-track{display:flex;transition:transform .5s ease-in-out}.pwv .pwv-slide{width:100%;flex-shrink:0}.pwv .pwv-slide.pwv-px{padding:0 16px}'
    + '.pwv .pwv-ar169{position:relative;aspect-ratio:16/9}.pwv .pwv-ar1610{position:relative;aspect-ratio:16/10;overflow:hidden}.pwv .pwv-img{display:block;width:100%;height:100%;object-fit:cover}.pwv .pwv-ar1610 .pwv-img{position:absolute;inset:0}'
    + '.pwv .pwv-carcap{position:absolute;left:0;right:0;bottom:0;padding:24px;background:linear-gradient(to top,rgba(0,0,0,.7),transparent)}@media(min-width:768px){.pwv .pwv-carcap{padding:40px}}.pwv .pwv-carcap .pwv-h3{color:#fff;margin-bottom:8px}.pwv .pwv-carcap .pwv-p{color:rgba(255,255,255,.8);font-size:14px;line-height:1.4}'
    + '.pwv a.pwv-ccard,.pwv div.pwv-ccard{display:block;border-radius:16px;overflow:hidden;border:1px solid rgba(var(--brand-primary-rgb),.082);transition:box-shadow .2s;color:inherit;text-decoration:none}.pwv .pwv-ccard:hover{box-shadow:0 10px 15px -3px rgba(0,0,0,.1),0 4px 6px -4px rgba(0,0,0,.1)}.pwv .pwv-ccard-b{padding:24px}.pwv .pwv-ccard-b .pwv-h4{font-size:18px;margin-bottom:8px}.pwv .pwv-ccard-b .pwv-p{font-size:14px;line-height:1.625;opacity:.5}'
    + '.pwv .pwv-tcard{padding:32px;border-radius:16px;text-align:center;background:rgba(var(--brand-primary-rgb),.024);border:1px solid rgba(var(--brand-primary-rgb),.071)}@media(min-width:768px){.pwv .pwv-tcard{padding:48px}}'
    + '.pwv .pwv-avatar{display:block;width:64px;height:64px;margin:0 auto 24px;border-radius:9999px;object-fit:cover;border:2px solid rgba(var(--brand-primary-rgb),.188)}.pwv .pwv-tq{margin:0 0 24px;font-size:18px;line-height:1.625;opacity:.8;font-style:italic}@media(min-width:768px){.pwv .pwv-tq{font-size:20px}}.pwv .pwv-tname{margin:0;font-weight:700;color:var(--brand-primary)}'
    + '.pwv .pwv-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:20;display:flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0;border:0;border-radius:9999px;background:rgba(var(--brand-primary-rgb),.188);color:#fff;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);cursor:pointer;transition:transform .2s}.pwv .pwv-arrow:hover{transform:translateY(-50%) scale(1.1)}@media(min-width:768px){.pwv .pwv-arrow{width:48px;height:48px}}.pwv .pwv-arrow svg{width:20px;height:20px}'
    + '.pwv .pwv-dots{display:flex;justify-content:center;gap:8px;margin-top:24px}.pwv .pwv-dots button{display:flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0;border:0;border-radius:9999px;background:none;cursor:pointer}.pwv .pwv-dots span{width:10px;height:10px;border-radius:9999px;transition:all .3s}\n';
  function carRead(el, prev) {
    const c = prev ? { headline: prev.headline, items: prev.items.map((x) => Object.assign({}, x)) } : { headline: '', items: [] };
    if (el.classList.contains('pwv')) {
      const h = el.querySelector('[data-pwv="h"]'); if (h) c.headline = vClean(h);
      el.querySelectorAll('[data-pwv-slide]').forEach((s, i) => { const it = c.items[i]; if (!it) return; const t = s.querySelector('[data-pwv="t"]'), dd = s.querySelector('[data-pwv="d"]'); if (t) it.title = vClean(t); if (dd) it.description = vClean(dd).replace(/^\u201C|\u201D$/g, ''); });
      return c;
    }
    const h = el.querySelector('h2, h1, h3'); c.headline = vClean(h);
    const seen = new Set(), items = [];
    el.querySelectorAll('img').forEach((im) => {
      const card = im.closest('article, li, figure, a, .card, [class*="slide"], [class*="item"], [class*="card"]') || im.parentElement;
      if (!card || card === el || !el.contains(card) || seen.has(card)) return; seen.add(card);
      const t = Array.from(card.querySelectorAll('h3, h4, h5, strong, figcaption, span, p')).find((x) => vClean(x) && x !== h && !x.querySelector('h3, h4, h5, strong, figcaption, span, p'));
      const ds = Array.from(card.querySelectorAll('p')).filter((x) => x !== t && vClean(x));
      items.push({ imageUrl: im.currentSrc || im.getAttribute('src') || '', title: vClean(t), description: vClean(ds[0]), linkUrl: '' });
    });
    c.items = items; return c;
  }
  function carWrite(el, c) { const h = el.querySelector('h2, h1, h3'); if (h && c.headline && vClean(h) !== c.headline) h.textContent = c.headline; }
  function carMarkup(v, c) {
    const items = c.items.slice(), n = items.length, fb = (items.find((x) => x.imageUrl) || {}).imageUrl || '';
    const head = c.headline ? '<div class="pwv-tc" style="margin-bottom:48px"><h2 class="pwv-h2" data-pwv="h">' + vEsc(c.headline) + '</h2></div>' : '';
    const arrow = (dir) => '<button type="button" class="pwv-arrow" data-pwv-nav="' + dir + '" aria-label="' + (dir === 'prev' ? 'Previous slide' : 'Next slide') + '" style="' + (dir === 'prev' ? 'left' : 'right') + ':12px"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="' + (dir === 'prev' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7') + '"></path></svg></button>';
    const dots = n > 1 ? '<div class="pwv-dots">' + items.map((_, i) => '<button type="button" data-pwv-dot="' + i + '" aria-label="Go to slide ' + (i + 1) + '"><span style="background:' + (i === 0 ? 'var(--brand-primary)' : 'rgba(var(--brand-primary-rgb),0.188)') + ';transform:scale(' + (i === 0 ? 1.3 : 1) + ')"></span></button>').join('') + '</div>' : '';
    const img = (it, i, cls) => '<img class="' + cls + '" src="' + vEsc(it.imageUrl || fb) + '" alt="' + vEsc(it.title || 'Slide ' + (i + 1)) + '">';
    const slide = (it, i) => {
      const T = (tag, cls) => (it.title ? '<' + tag + ' class="' + cls + '" data-pwv="t">' + vEsc(it.title) + '</' + tag + '>' : ''), D = (cls) => (it.description ? '<p class="' + cls + '" data-pwv="d">' + vEsc(it.description) + '</p>' : '');
      if (v === 'cards') { const tag = it.linkUrl ? 'a' : 'div', lk = it.linkUrl ? ' href="' + vEsc(it.linkUrl) + '" target="_blank" rel="noopener noreferrer"' : ''; return '<div class="pwv-slide pwv-px" data-pwv-slide><' + tag + ' class="pwv-ccard"' + lk + '><div class="pwv-ar1610">' + img(it, i, 'pwv-img') + '</div><div class="pwv-ccard-b">' + T('h4', 'pwv-h4') + D('pwv-p') + '</div></' + tag + '></div>'; }
      if (v === 'testimonials') return '<div class="pwv-slide pwv-px" data-pwv-slide><div class="pwv-tcard">' + (it.imageUrl || fb ? img(it, i, 'pwv-avatar') : '') + (it.description ? '<blockquote class="pwv-tq" data-pwv="d">\u201C' + vEsc(it.description) + '\u201D</blockquote>' : '') + T('p', 'pwv-tname') + '</div></div>';
      return '<div class="pwv-slide" data-pwv-slide><div class="pwv-ar169">' + img(it, i, 'pwv-img') + (it.title || it.description ? '<div class="pwv-carcap">' + T('h3', 'pwv-h3') + D('pwv-p') + '</div>' : '') + '</div></div>';
    };
    const vp = v === 'images' ? 'pwv-car-vp pwv-r16' : v === 'testimonials' ? 'pwv-car-vp pwv-tvp' : 'pwv-car-vp';
    return '<div class="pwv-wrap pwv-wide">' + head + '<div class="' + vp + '"><div class="pwv-car-track" data-pwv-track>' + items.map(slide).join('') + '</div>' + (n > 1 ? arrow('prev') + arrow('next') : '') + '</div>' + dots + '</div>';
  }
  function carMount(d) {
    if (d.__pwvCar) return; d.__pwvCar = true; const w = d.defaultView; if (!w) return;
    const go = (el, i) => { const sl = el.querySelectorAll('[data-pwv-slide]'), n = sl.length; if (!n) return; i = ((i % n) + n) % n; el.__pwvIdx = i; const tr = el.querySelector('[data-pwv-track]'); if (tr) tr.style.transform = 'translateX(-' + i * 100 + '%)'; el.querySelectorAll('[data-pwv-dot]').forEach((bt, k) => { const s = bt.firstElementChild; if (s) { s.style.background = k === i ? 'var(--brand-primary)' : 'rgba(var(--brand-primary-rgb),0.188)'; s.style.transform = k === i ? 'scale(1.3)' : 'scale(1)'; } }); };
    d.addEventListener('click', (e) => { const bt = e.target.closest && e.target.closest('[data-pwv-nav], [data-pwv-dot]'); const el = bt && bt.closest('.pwv-carousel'); if (!el) return; e.preventDefault(); const cur = el.__pwvIdx || 0; go(el, bt.hasAttribute('data-pwv-dot') ? +bt.getAttribute('data-pwv-dot') : cur + (bt.getAttribute('data-pwv-nav') === 'next' ? 1 : -1)); }, true);
    w.setInterval(() => { const now = Date.now(); d.querySelectorAll('.pwv-carousel').forEach((el) => { if (!el.__pwvT) { el.__pwvT = now; return; } if (now - el.__pwvT < 5000) return; el.__pwvT = now; go(el, (el.__pwvIdx || 0) + 1); }); }, 250);
  }

  /* Shared bits for the Products featured / Blog list / Footer variants — src/blocks/shared/decorative.tsx (GradientBlob blur-3xl radial, GradientLine,
     SectionLabel: in the code its background / border are 'color + 12' with a CSS var, which is invalid CSS, so only the dot + primary text render). */
  const XCSS = '\n.pwv .pwv-blob{position:absolute;pointer-events:none;filter:blur(64px)}.pwv .pwv-gline{position:absolute;top:0;left:0;width:100%;border-radius:999px}'
    + '.pwv .pwv-lbl{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:9999px;margin-bottom:24px;font-size:12px;line-height:16px;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:var(--brand-primary)}.pwv .pwv-lbl i{width:6px;height:6px;border-radius:9999px;background:var(--brand-primary)}'
    + '.pwv .pwv-sm{margin:0;font-size:14px;line-height:1.4}.pwv .pwv-rel{line-height:1.625}.pwv a{color:inherit;text-decoration:none}'
    + '.pwv .pwv-sechead{text-align:center;max-width:672px;margin:0 auto 64px}.pwv .pwv-h45{margin:0 0 16px;font-size:36px;line-height:1.2;font-weight:700}@media(min-width:768px){.pwv .pwv-h45{font-size:48px}}.pwv .pwv-sub60{margin:0;font-size:18px;line-height:1.75rem;opacity:.6}'
    + '.pwv-products-featured,.pwv-blog-list{padding:64px 0;color:var(--text)}@media(min-width:768px){.pwv-products-featured,.pwv-blog-list{padding:96px 0}}'
    + '.pwv .pwv-pfhero{display:grid;grid-template-columns:1fr;gap:64px;align-items:center}@media(min-width:1024px){.pwv .pwv-pfhero{grid-template-columns:1fr 1fr}}'
    + '.pwv .pwv-pfimgbox{position:relative;z-index:10;border-radius:16px;overflow:hidden;animation:pwv-float 6s ease-in-out infinite}@keyframes pwv-float{0%{transform:translateY(0)}50%{transform:translateY(-15px)}100%{transform:translateY(0)}}'
    + '.pwv .pwv-pfimg{display:block;width:100%;height:auto;object-fit:cover;transform:scale(1.1);filter:drop-shadow(0 25px 25px rgba(0,0,0,.15));mix-blend-mode:multiply}.pwv-dark .pwv-pfimg{mix-blend-mode:normal}'
    + '.pwv .pwv-pfname{margin:0 0 24px;font-size:48px;line-height:1.25;font-weight:700}@media(min-width:1024px){.pwv .pwv-pfname{font-size:72px}}.pwv .pwv-pfprice{margin:0 0 24px;font-size:36px;line-height:2.5rem;color:var(--brand-primary)}'
    + '.pwv .pwv-pfdesc{margin:0 0 40px;max-width:512px;opacity:.7}.pwv .pwv-pfbtns{display:flex;flex-direction:column;gap:16px}@media(min-width:640px){.pwv .pwv-pfbtns{flex-direction:row}}'
    + '.pwv a.pwv-pfbtn{display:inline-block;min-height:44px;padding:16px 32px;border-radius:9999px;font-weight:700;font-size:18px;line-height:1.75rem;text-align:center;border:2px solid rgba(var(--brand-primary-rgb),.314);color:#000;transition:color .15s,background-color .15s}.pwv-dark a.pwv-pfbtn{color:#fff}'
    + '.pwv .pwv-pftrack{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:24px;padding-bottom:32px;scrollbar-width:none}.pwv .pwv-pftrack::-webkit-scrollbar{display:none}'
    + '.pwv .pwv-pfslide{scroll-snap-align:center;width:85vw;flex-shrink:0;position:relative;border-radius:24px;overflow:hidden}@media(min-width:640px){.pwv .pwv-pfslide{width:500px}}'
    + '.pwv .pwv-pfshade{position:absolute;inset:0;z-index:10;background:linear-gradient(to top,rgba(0,0,0,.8),rgba(0,0,0,.2),transparent)}.pwv .pwv-pfslide img{display:block;width:100%;height:500px;object-fit:cover;mix-blend-mode:multiply;transition:transform .7s}.pwv-dark .pwv-pfslide img{mix-blend-mode:normal}.pwv .pwv-pfslide:hover img{transform:scale(1.05)}'
    + '.pwv .pwv-pfcap{position:absolute;bottom:0;left:0;z-index:20;width:100%;padding:32px;color:#fff}.pwv .pwv-pfcap .pwv-h3{margin-bottom:8px;color:#fff}.pwv .pwv-pfcap .pwv-p{font-weight:500;color:var(--brand-primary)}'
    + '.pwv .pwv-pfnav{display:flex;justify-content:center;gap:12px;margin-top:16px}.pwv .pwv-pfnav button{display:flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0;border:0;border-radius:9999px;background:rgba(var(--brand-primary-rgb),.12);color:var(--brand-primary);cursor:pointer;transition:opacity .15s}.pwv .pwv-pfnav button:hover{opacity:.8}.pwv .pwv-pfnav svg{width:20px;height:20px}'
    + '.pwv .pwv-blgrid{display:grid;grid-template-columns:1fr;gap:32px}@media(min-width:768px){.pwv .pwv-blgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1024px){.pwv .pwv-blgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}'
    + '.pwv a.pwv-blcard{display:flex;flex-direction:column;height:100%;border-radius:16px;overflow:hidden;border:1px solid rgba(var(--brand-primary-rgb),.082);background:linear-gradient(to bottom,#fff,transparent);transition:all .5s}.pwv-dark a.pwv-blcard{background:linear-gradient(to bottom,#111,transparent)}.pwv a.pwv-blcard:hover{box-shadow:0 25px 50px -12px rgba(0,0,0,.25);transform:translateY(-4px)}'
    + '.pwv .pwv-blimg{position:relative;overflow:hidden;aspect-ratio:4/3;background:rgba(0,0,0,.05)}.pwv-dark .pwv-blimg{background:rgba(255,255,255,.05)}.pwv .pwv-blimg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .7s}.pwv a:hover .pwv-blimg img{transform:scale(1.05)}.pwv .pwv-blempty{display:flex;width:100%;height:100%;align-items:center;justify-content:center;font-size:36px;opacity:.2}'
    + '.pwv .pwv-blchip{position:absolute;top:16px;left:16px;padding:4px 12px;border-radius:9999px;font-size:12px;line-height:16px;font-weight:700;background:rgba(0,0,0,.5);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#fff;border:1px solid rgba(255,255,255,.1)}'
    + '.pwv .pwv-blbody{padding:32px;display:flex;flex-direction:column;flex:1}.pwv .pwv-blbody .pwv-h3{margin-bottom:16px}.pwv .pwv-blread{margin-top:auto;display:flex;align-items:center;font-size:14px;line-height:20px;font-weight:600;letter-spacing:.025em;color:var(--brand-primary)}.pwv .pwv-blread span{margin-left:8px;transition:transform .15s}.pwv a:hover .pwv-blread span{transform:translateX(4px)}'
    + '.pwv .pwv-blbar{margin-top:24px;height:2px;width:0;border-radius:9999px;background:var(--brand-primary);transition:all .5s}.pwv a:hover .pwv-blbar{width:64px}'
    + '.pwv .pwv-bllist{max-width:896px;margin:0 auto;display:flex;flex-direction:column;gap:40px}.pwv a.pwv-blrow{display:grid;grid-template-columns:1fr;gap:32px;align-items:center;border-bottom:1px solid rgba(0,0,0,.1);padding-bottom:40px}.pwv-dark a.pwv-blrow{border-bottom-color:rgba(255,255,255,.1)}@media(min-width:768px){.pwv a.pwv-blrow{grid-template-columns:repeat(3,minmax(0,1fr))}}'
    + '.pwv .pwv-blrimg{position:relative;overflow:hidden;border-radius:12px;aspect-ratio:4/3;background:rgba(0,0,0,.05)}@media(min-width:768px){.pwv .pwv-blrimg{aspect-ratio:16/9}}.pwv .pwv-blrimg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .7s}.pwv a:hover .pwv-blrimg img{transform:scale(1.05)}'
    + '.pwv .pwv-blrtxt{transition:transform .3s}@media(min-width:768px){.pwv .pwv-blrtxt{grid-column:span 2/span 2}}.pwv a:hover .pwv-blrtxt{transform:translateX(8px)}.pwv .pwv-blmeta{display:flex;align-items:center;gap:12px;margin-bottom:12px;font-size:12px;line-height:16px}.pwv .pwv-blmeta b{font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--brand-primary)}.pwv .pwv-blmeta span{opacity:.4}'
    + 'footer.pwv-footer:not(#pwz),.pwv-footer:not(#pwz){margin:0;border:0;background:transparent;color:var(--text);box-shadow:none;padding-left:0;padding-right:0}'
    + '.pwv-footer-simple:not(#pwz){padding-top:20px;padding-bottom:20px}.pwv-footer-minimal:not(#pwz){padding-top:24px;padding-bottom:24px}.pwv-footer-centered-stack:not(#pwz),.pwv-footer-dark-gradient:not(#pwz){padding-top:48px;padding-bottom:48px}@media(min-width:768px){.pwv-footer-centered-stack:not(#pwz),.pwv-footer-dark-gradient:not(#pwz){padding-top:64px;padding-bottom:64px}}'
    + '.pwv-footer-dark-gradient:not(#pwz){background:linear-gradient(to bottom,transparent,color-mix(in srgb,var(--background,#000000) 92%,black))}'
    + '.pwv .pwv-ftrow{display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:16px}@media(min-width:640px){.pwv-footer-simple .pwv-ftrow{flex-direction:row}}@media(min-width:768px){.pwv-footer-minimal .pwv-ftrow{flex-direction:row}}'
    + '.pwv .pwv-brand{font-weight:700;line-height:1.2}.pwv .pwv-brand-sm{font-size:18px}.pwv .pwv-brand-lg{font-size:24px}.pwv .pwv-brand span{background:linear-gradient(135deg,var(--brand-primary),rgba(var(--brand-primary-rgb),.502));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}.pwv .pwv-brand img{display:block;width:auto;height:24px}.pwv .pwv-brand-lg img{height:32px}'
    + '.pwv .pwv-soc{display:flex;gap:12px}.pwv .pwv-soc a{flex-shrink:0;width:32px;height:32px;border-radius:9999px;display:flex;align-items:center;justify-content:center;background:rgba(var(--brand-primary-rgb),.063);border:1px solid rgba(var(--brand-primary-rgb),.082);color:var(--brand-primary);transition:all .2s}.pwv .pwv-soc.pwv-soc-sm a{width:28px;height:28px}.pwv .pwv-soc a:hover{transform:scale(1.1)}.pwv .pwv-soc svg{width:16px;height:16px}'
    + '.pwv .pwv-flink{opacity:.7;display:inline-flex;align-items:center;gap:4px;border-radius:4px;transition:all .2s}.pwv .pwv-flink:hover{opacity:1}.pwv .pwv-flinks{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;column-gap:20px;row-gap:4px}'
    + '.pwv .pwv-cs-cols{margin-bottom:32px;display:flex;flex-direction:column;gap:16px}.pwv .pwv-cs-title{margin:0 0 8px;font-size:12px;line-height:16px;font-weight:600;text-transform:uppercase;letter-spacing:.1em;opacity:.8}.pwv .pwv-cs-cols .pwv-flinks{column-gap:24px}'
    + '.pwv .pwv-dgrow{display:flex;flex-direction:column;gap:24px}@media(min-width:640px){.pwv .pwv-dgrow{gap:32px}}@media(min-width:768px){.pwv .pwv-dgrow{gap:40px}}@media(min-width:1024px){.pwv .pwv-dgrow{flex-direction:row;justify-content:space-between;align-items:flex-start}.pwv .pwv-dgbrand{max-width:320px}.pwv .pwv-dgrow .pwv-soc{flex-direction:column}}'
    + '.pwv .pwv-dgcols{display:flex;flex-wrap:wrap;gap:40px}.pwv .pwv-lcol .pwv-h4{margin-bottom:16px;opacity:.9}.pwv .pwv-lcol ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px}.pwv .pwv-lcol .pwv-flink:hover{transform:translateX(4px)}'
    + '.pwv .pwv-dgbot{margin-top:40px;padding-top:24px;text-align:center;border-top:1px solid rgba(var(--brand-primary-rgb),.063)}\n';
  const vDark = (el) => { const d = el.ownerDocument, w = d && d.defaultView; if (!w || !d.body) return false; const m = (w.getComputedStyle(d.body).backgroundColor || '').match(/\d+(\.\d+)?/g); if (!m || (m[3] !== undefined && +m[3] === 0)) return false; return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255 < 0.4; };
  const vLabelOf = (el) => { const x = el.querySelector('.eyebrow, [class*="eyebrow"], [class*="label"], [class*="badge"], .pwv-lbl'); return x ? vClean(x) : ''; };
  const vHeadOutside = (el, inside) => Array.from(el.querySelectorAll('h1, h2, h3')).find((h) => !inside.some((c) => c.contains(h)));
  const vCards = (el) => { const seen = new Set(), out = []; el.querySelectorAll('img').forEach((im) => { const card = im.closest('article, li, figure, .card, .product-card, [class*="card"], [class*="item"], a') || im.parentElement; if (!card || card === el || !el.contains(card) || seen.has(card) || out.some((c) => c.contains(card))) return; seen.add(card); out.push(card); }); return out; };
  const vLbl = (t) => (t ? '<div class="pwv-lbl" data-pwv="l"><i></i><span>' + vEsc(t) + '</span></div>' : '');
  const vBlob = (pos, size, op) => '<div class="pwv-blob" style="' + pos + ';width:' + size + 'px;height:' + size + 'px;background:radial-gradient(circle,var(--brand-primary) 0%,transparent 70%);opacity:' + op + '"></div>';
  function vEdits(el, c, map) { if (!el.classList.contains('pwv')) return false; Object.keys(map).forEach((k) => { const x = el.querySelector('[data-pwv="' + k + '"]'); if (x) c[map[k]] = vClean(x); }); return true; }

  /* Products featured — src/blocks/products-featured/index.tsx (hero-product = first product: image float 6s + blob, name / price / description / View Details;
     carousel = up to 6 products, 500px snap slides, prev / next scrollBy item + 24px). */
  function pfRead(el, prev) {
    const c = prev ? Object.assign({}, prev, { items: prev.items.map((x) => Object.assign({}, x)) }) : { label: '', headline: '', sub: '', items: [] };
    if (vEdits(el, c, { l: 'label', h: 'headline', s: 'sub' })) { el.querySelectorAll('[data-pwv-i]').forEach((x) => { const it = c.items[+x.getAttribute('data-pwv-i')]; if (!it) return; const n = x.querySelector('[data-pwv="n"]'), p = x.querySelector('[data-pwv="p"]'), ds = x.querySelector('[data-pwv="d"]'); if (n) it.name = vClean(n); if (p) it.price = vClean(p); if (ds) it.desc = vClean(ds); }); return c; }
    const cards = vCards(el), h = vHeadOutside(el, cards);
    c.label = vLabelOf(el); c.headline = vClean(h) || 'Featured Collection';
    const sp = h && Array.from(el.querySelectorAll('p')).find((p) => !cards.some((x) => x.contains(p)) && !/eyebrow|label|badge/.test(p.className) && (h.compareDocumentPosition(p) & 4)); c.sub = vClean(sp);
    c.items = cards.slice(0, 6).map((card) => { const im = card.querySelector('img'), n = card.querySelector('h3, h4, h5, h2, strong'), ts = Array.from(card.querySelectorAll('p, span')).map(vClean).filter(Boolean); const price = ts.find((t) => /(RM|\$|€|£|¥|₫|USD|SGD|MYR)\s?\d|\d[\d.,]*\s?(RM|USD|€|₫)/i.test(t)) || ''; const a = card.closest('a') || card.querySelector('a');
      return { name: vClean(n), price, desc: ts.find((t) => t !== price && t !== vClean(n) && t.length > 24) || '', image: im ? (im.currentSrc || im.getAttribute('src') || '') : '', alt: im ? im.getAttribute('alt') || '' : '', href: a ? a.getAttribute('href') || '#' : '#' }; });
    return c;
  }
  function pfWrite(el, c) { const cards = vCards(el), h = vHeadOutside(el, cards); if (h && c.headline && vClean(h) !== c.headline) h.textContent = c.headline; }
  function pfMarkup(v, c) {
    const items = c.items.length ? c.items : [{ name: c.headline, price: '', desc: c.sub, image: '', alt: '', href: '' }];
    if (v === 'carousel') {
      const arrow = (dir) => '<button type="button" data-pwv-pf="' + dir + '" aria-label="' + (dir === 'prev' ? 'Previous' : 'Next') + '"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="' + (dir === 'prev' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7') + '"></path></svg></button>';
      return vBlob('top:25%;right:0', 600, 0.05) + '<div class="pwv-wrap pwv-z"><div class="pwv-sechead">' + vLbl(c.label) + '<h2 class="pwv-h45" data-pwv="h">' + vEsc(c.headline) + '</h2>' + (c.sub ? '<p class="pwv-sub60" data-pwv="s">' + vEsc(c.sub) + '</p>' : '') + '</div>'
        + '<div class="pwv-pftrack" data-pwv-pftrack>' + items.slice(0, 6).map((p, i) => '<div class="pwv-pfslide" data-pwv-i="' + i + '"><div class="pwv-pfshade"></div>' + (p.image ? '<img src="' + vEsc(p.image) + '" alt="' + vEsc(p.alt || p.name) + '">' : '<div class="pwv-blempty" style="height:500px;font-size:60px">\uD83D\uDECD\uFE0F</div>') + '<div class="pwv-pfcap"><h3 class="pwv-h3" data-pwv="n">' + vEsc(p.name) + '</h3>' + (p.price ? '<p class="pwv-p pwv-lg" data-pwv="p">' + vEsc(p.price) + '</p>' : '') + '</div></div>').join('') + '</div>'
        + (items.length > 1 ? '<div class="pwv-pfnav">' + arrow('prev') + arrow('next') + '</div>' : '') + '</div>';
    }
    const p = items[0];
    return '<div class="pwv-wrap pwv-z"><div class="pwv-pfhero" data-pwv-i="0"><div style="position:relative">' + vBlob('top:50%;left:50%;transform:translate(-50%,-50%)', 500, 0.15)
      + '<div class="pwv-pfimgbox">' + (p.image ? '<img class="pwv-pfimg" src="' + vEsc(p.image) + '" alt="' + vEsc(p.alt || p.name) + '">' : '<div class="pwv-blempty" style="aspect-ratio:1;font-size:96px;background:rgba(0,0,0,.05)">\uD83D\uDECD\uFE0F</div>') + '</div></div>'
      + '<div style="display:flex;flex-direction:column;justify-content:center"><div>' + vLbl(c.label) + '</div><h2 class="pwv-pfname" data-pwv="n">' + vEsc(p.name) + '</h2>' + (p.price ? '<p class="pwv-pfprice" data-pwv="p">' + vEsc(p.price) + '</p>' : '')
      + (p.desc ? '<p class="pwv-p pwv-lg pwv-pfdesc" data-pwv="d">' + vEsc(p.desc) + '</p>' : '') + '<div class="pwv-pfbtns">' + (p.href ? '<a class="pwv-pfbtn" href="' + vEsc(p.href) + '">View Details</a>' : '') + '</div></div></div></div>';
  }
  function pfMount(d) {
    if (d.__pwvPf) return; d.__pwvPf = true;
    d.addEventListener('click', (e) => { const bt = e.target.closest && e.target.closest('[data-pwv-pf]'); const el = bt && bt.closest('.pwv-products-featured'); if (!el) return; e.preventDefault(); const tr = el.querySelector('[data-pwv-pftrack]'); if (!tr) return; const wd = (tr.firstElementChild && tr.firstElementChild.offsetWidth) || 500; tr.scrollBy({ left: bt.getAttribute('data-pwv-pf') === 'next' ? wd + 24 : -(wd + 24), behavior: 'smooth' }); }, true);
  }

  /* Blog list — src/blocks/blog-list/index.tsx (cards = 1 / 2 / 3-col grid of HoverCards; list = max-w-4xl rows, 1 + 2 cols). */
  function blRead(el, prev) {
    const c = prev ? Object.assign({}, prev, { items: prev.items.map((x) => Object.assign({}, x)) }) : { label: '', headline: '', sub: '', items: [] };
    if (vEdits(el, c, { l: 'label', h: 'headline', s: 'sub' })) { el.querySelectorAll('[data-pwv-i]').forEach((x) => { const it = c.items[+x.getAttribute('data-pwv-i')]; if (!it) return; const t = x.querySelector('[data-pwv="t"]'), ex = x.querySelector('[data-pwv="e"]'); if (t) it.title = vClean(t); if (ex) it.excerpt = vClean(ex); }); return c; }
    let cards = Array.from(el.querySelectorAll('article')); if (!cards.length) cards = vCards(el);
    const h = vHeadOutside(el, cards); c.headline = vClean(h);
    const lb = Array.from(el.querySelectorAll('.eyebrow, [class*="eyebrow"], [class*="label"]')).find((x) => !cards.some((k) => k.contains(x))); c.label = vClean(lb);
    const sp = h && Array.from(el.querySelectorAll('p')).find((p) => !cards.some((x) => x.contains(p)) && p !== lb && (h.compareDocumentPosition(p) & 4)); c.sub = vClean(sp);
    const DT = /\b(\d{1,2}\s)?(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s\d{1,2}?,?\s?\d{4}|\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{2,4}/i;
    c.items = cards.map((card) => { const im = card.querySelector('img'), t = card.querySelector('h2, h3, h4'), meta = Array.from(card.querySelectorAll('.eyebrow, [class*="eyebrow"], [class*="meta"], time, [class*="date"], [class*="category"]')).map(vClean).filter(Boolean).join(' \u00B7 ');
      const parts = meta.split(/\s*[\u00B7|\u2022\/]\s*/).filter(Boolean), date = parts.find((x) => DT.test(x)) || '', cat = parts.find((x) => x !== date) || 'Uncategorized';
      const ex = Array.from(card.querySelectorAll('p')).map(vClean).find((x) => x && meta.indexOf(x) < 0) || ''; const a = card.closest('a') || card.querySelector('a');
      return { title: vClean(t), excerpt: ex.length > 160 ? ex.slice(0, 157) + '...' : ex, date, category: cat, image: im ? (im.currentSrc || im.getAttribute('src') || '') : '', href: a ? a.getAttribute('href') || '#' : '#' }; });
    return c;
  }
  function blWrite(el, c) { let cards = Array.from(el.querySelectorAll('article')); if (!cards.length) cards = vCards(el); const h = vHeadOutside(el, cards); if (h && c.headline && vClean(h) !== c.headline) h.textContent = c.headline; }
  function blMarkup(v, c) {
    const head = '<div class="pwv-sechead">' + vLbl(c.label) + '<h2 class="pwv-h2" style="margin-bottom:16px"><span data-pwv="h">' + vEsc(c.headline) + '</span></h2>' + (c.sub ? '<p class="pwv-p pwv-lg" style="opacity:.6"><span data-pwv="s">' + vEsc(c.sub) + '</span></p>' : '') + '</div>';
    if (!c.items.length) return '<div class="pwv-wrap pwv-tc">' + vLbl(c.label) + '<h2 class="pwv-h45" data-pwv="h">' + vEsc(c.headline) + '</h2><p class="pwv-sub60">No published posts yet. Check back soon!</p></div>';
    const img = (p, box) => '<div class="' + box + '">' + (p.image ? '<img src="' + vEsc(p.image) + '" alt="' + vEsc(p.title) + '">' : '<div class="pwv-blempty">\uD83D\uDCDD</div>');
    const body = v === 'list'
      ? '<div class="pwv-bllist">' + c.items.map((p, i) => '<a class="pwv-blrow" data-pwv-i="' + i + '" href="' + vEsc(p.href) + '">' + img(p, 'pwv-blrimg') + '</div><div class="pwv-blrtxt"><div class="pwv-blmeta"><b>' + vEsc(p.category) + '</b><span>' + vEsc(p.date) + '</span></div><h2 class="pwv-h2" style="margin-bottom:12px" data-pwv="t">' + vEsc(p.title) + '</h2><p class="pwv-p pwv-rel" style="opacity:.6" data-pwv="e">' + vEsc(p.excerpt) + '</p></div></a>').join('') + '</div>'
      : '<div class="pwv-blgrid">' + c.items.map((p, i) => '<a class="pwv-blcard" data-pwv-i="' + i + '" href="' + vEsc(p.href) + '">' + img(p, 'pwv-blimg') + '<div class="pwv-blchip">' + vEsc(p.category) + '</div></div><div class="pwv-blbody"><p class="pwv-sm" style="opacity:.5;margin-bottom:12px">' + vEsc(p.date) + '</p><h3 class="pwv-h3" data-pwv="t">' + vEsc(p.title) + '</h3><p class="pwv-sm pwv-rel" style="opacity:.6;margin-bottom:24px;flex:1" data-pwv="e">' + vEsc(p.excerpt) + '</p><div class="pwv-blread">Read Article<span>\u2192</span></div><div class="pwv-blbar"></div></div></a>').join('') + '</div>';
    return vBlob('bottom:0;left:25%', 400, 0.05) + '<div class="pwv-wrap pwv-z">' + head + body + '</div>';
  }

  /* Footer — src/blocks/footer/index.tsx (simple / minimal / centered-stack / dark-gradient; BrandLogo gradient text or logo image, SocialIconList, LinkColumn). */
  const SOC = { facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>', instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>', twitter: '<path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>', youtube: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>', linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>', tiktok: '<circle cx="8" cy="18" r="4"/><path d="M12 18V2l7 4"/>', link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>' };
  const socPlat = (u) => { const m = String(u || '').match(/facebook|instagram|twitter|x\.com|youtube|linkedin|tiktok/i); return m ? (m[0].toLowerCase() === 'x.com' ? 'twitter' : m[0].toLowerCase()) : ''; };
  function ftRead(el, prev) {
    const c = prev ? Object.assign({}, prev) : { logoText: '', logo: '', tagline: '', columns: [], socials: [], copyright: '', nav: [] };
    if (vEdits(el, c, { t: 'tagline', c: 'copyright' })) return c;
    const brand = el.querySelector('a[class*="logo"], [class*="logo"]:not([class*="brand"])') || el.querySelector('[class*="brand"] a, a[class*="brand"]') || el.querySelector('[class*="brand"]'), bimg = brand && (brand.tagName === 'IMG' ? brand : brand.querySelector('img'));
    c.logo = bimg ? bimg.currentSrc || bimg.getAttribute('src') || '' : ''; c.logoText = (brand && vClean(brand)) || (bimg && bimg.getAttribute('alt')) || '';
    const ps = Array.from(el.querySelectorAll('p')); const cp = ps.find((p) => /\u00A9|copyright|all rights/i.test(vClean(p))); c.copyright = vClean(cp);
    const tg = el.querySelector('[class*="tagline"]') || ps.find((p) => p !== cp && vClean(p).length > 12); c.tagline = vClean(tg);
    c.socials = Array.from(el.querySelectorAll('a[href]')).filter((a) => socPlat(a.getAttribute('href'))).map((a) => ({ url: a.getAttribute('href'), platform: socPlat(a.getAttribute('href')) }));
    c.columns = Array.from(el.querySelectorAll('h2, h3, h4, h5')).map((hd) => { const box = hd.parentElement; const links = Array.from(box.querySelectorAll('a, span')).filter((a) => !a.querySelector('a, span') && vClean(a) && !socPlat(a.getAttribute && a.getAttribute('href'))).map((a) => ({ label: vClean(a), url: (a.getAttribute && a.getAttribute('href')) || '#' })); return { title: vClean(hd), links }; }).filter((col) => col.title && col.links.length);
    const nav = el.ownerDocument.querySelector('[data-block-type="navigation"]'); c.nav = nav ? Array.from(nav.querySelectorAll('nav a[href], .shell-nav a[href]')).map((a) => ({ label: vClean(a), url: a.getAttribute('href') })).filter((l) => l.label && l.url) : [];
    return c;
  }
  function ftWrite(el, c) { const tg = el.querySelector('[class*="tagline"]'); if (tg && c.tagline && vClean(tg) !== c.tagline) tg.textContent = c.tagline; }
  function ftMarkup(v, c) {
    const year = String(new Date().getFullYear()), copy = c.copyright ? c.copyright.replace(/\d{4}/, year) : '\u00A9 ' + year + ' ' + (c.logoText || 'All rights reserved');
    const brand = (sz, extra) => '<div class="pwv-brand pwv-brand-' + sz + '"' + (extra ? ' style="' + extra + '"' : '') + '>' + (c.logo ? '<img src="' + vEsc(c.logo) + '" alt="' + vEsc(c.logoText ? c.logoText + ' logo' : 'Company logo') + '">' : '<span>' + vEsc(c.logoText) + '</span>') + '</div>';
    const soc = (sm, extra) => (c.socials.length ? '<div class="pwv-soc' + (sm ? ' pwv-soc-sm' : '') + '"' + (extra ? ' style="' + extra + '"' : '') + '>' + c.socials.map((s) => '<a href="' + vEsc(s.url || '#') + '" aria-label="Visit ' + vEsc(s.platform) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (SOC[s.platform] || SOC.link) + '</svg></a>').join('') + '</div>' : '');
    const cap = (op, extra) => '<p class="pwv-cap" style="margin:0;opacity:' + op + (extra || '') + '" data-pwv="c">' + vEsc(copy) + '</p>';
    const link = (l) => '<a class="pwv-flink" href="' + vEsc(l.url || '#') + '"><span class="pwv-sm">' + vEsc(l.label) + '</span></a>';
    const gline = '<div class="pwv-gline" style="height:1px;background:linear-gradient(90deg,var(--brand-primary),rgba(var(--brand-primary-rgb),0),transparent)"></div>';
    if (v === 'centered-stack') return gline + '<div class="pwv-wrap"><div class="pwv-tc">' + brand('lg', 'margin-bottom:16px;display:flex;justify-content:center') + (c.tagline ? '<p class="pwv-sm" style="opacity:.7;margin:0 auto 32px;max-width:448px" data-pwv="t">' + vEsc(c.tagline) + '</p>' : '')
      + (c.columns.length ? '<div class="pwv-cs-cols">' + c.columns.map((col) => '<div><h4 class="pwv-cs-title">' + vEsc(col.title) + '</h4><div class="pwv-flinks">' + col.links.map(link).join('') + '</div></div>').join('') + '</div>' : '') + soc(false, 'justify-content:center;margin-bottom:32px') + cap(0.6) + '</div></div>';
    if (v === 'dark-gradient') return gline + '<div class="pwv-wrap"><div class="pwv-dgrow"><div class="pwv-dgbrand">' + brand('lg', 'margin-bottom:12px') + (c.tagline ? '<p class="pwv-sm pwv-rel" style="opacity:.4" data-pwv="t">' + vEsc(c.tagline) + '</p>' : '') + '</div>'
      + (c.columns.length ? '<div class="pwv-dgcols">' + c.columns.map((col) => '<div class="pwv-lcol"><h4 class="pwv-h4">' + vEsc(col.title) + '</h4><ul>' + col.links.map((l) => '<li>' + link(l) + '</li>').join('') + '</ul></div>').join('') + '</div>' : '') + soc(false) + '</div><div class="pwv-dgbot">' + cap(0.3) + '</div></div>';
    if (v === 'minimal') { const ls = (c.nav.length ? c.nav : (c.columns[0] || { links: [] }).links).slice(0, 6); return '<div class="pwv-wrap"><div class="pwv-ftrow"><div style="display:flex;align-items:center;gap:8px;flex-shrink:0">' + brand('sm') + '</div>' + (ls.length ? '<div class="pwv-flinks">' + ls.map(link).join('') + '</div>' : '') + cap(0.6, ';flex-shrink:0') + '</div></div>'; }
    return '<div class="pwv-wrap"><div class="pwv-ftrow">' + brand('sm') + soc(true) + cap(0.6, ';flex-shrink:0') + '</div></div>';
  }

  /* Features — src/blocks/features/index.tsx (grid-2 / grid-3 / grid-4 / list / icon-top / icon-left / zigzag / carousel; FeaturesHeader, IconContainer, GridLines,
     AsymmetricGrid, DuotoneOverlay). IconContainer / GlassCard colours are 'var(...)' + hex alpha in the code, which is invalid CSS, so they render without background / border. */
  const FCSS = '\n.pwv-features,.pwv-contact{padding:64px 0;color:var(--text)}@media(min-width:768px){.pwv-features,.pwv-contact{padding:96px 0}}.pwv-contact-minimal-inline:not(#pwz){padding:48px 0}@media(min-width:768px){.pwv-contact-minimal-inline:not(#pwz){padding:64px 0}}'
    + '.pwv .pwv-fhead{text-align:center;max-width:672px;margin:0 auto 64px}.pwv .pwv-fh2{margin:0 0 20px;font-size:36px;line-height:1.25;font-weight:700}@media(min-width:768px){.pwv .pwv-fh2{font-size:48px}}.pwv .pwv-fsub{margin:0;opacity:.5;line-height:1.625}'
    + '.pwv .pwv-fgrid{display:grid;grid-template-columns:1fr;gap:24px}@media(min-width:768px){.pwv .pwv-fgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1024px){.pwv-features-grid-3 .pwv-fgrid,.pwv .pwv-fgrid.pwv-c3{grid-template-columns:repeat(3,minmax(0,1fr))}.pwv-features-grid-4 .pwv-fgrid{grid-template-columns:repeat(4,minmax(0,1fr))}}.pwv .pwv-fgrid.pwv-g8{gap:32px}'
    + '.pwv .pwv-fcard{position:relative;height:100%;padding:32px;border-radius:16px;background:linear-gradient(135deg,rgba(var(--brand-primary-rgb),.024),transparent);border:1px solid rgba(var(--brand-primary-rgb),.071);box-shadow:0 2px 8px rgba(var(--brand-primary-rgb),.02);transition:all .3s}.pwv .pwv-fcard:hover{box-shadow:0 20px 25px -5px rgba(0,0,0,.1),0 8px 10px -6px rgba(0,0,0,.1);transform:translateY(-4px)}'
    + '.pwv .pwv-fcard.pwv-ftop{text-align:center;border-color:rgba(var(--brand-primary-rgb),.1);background:var(--surface-primary,var(--surface));box-shadow:none}.pwv .pwv-fcard.pwv-frow{display:flex;align-items:center;gap:24px;padding:24px}.pwv .pwv-fcard.pwv-fleft{display:flex;align-items:flex-start;gap:20px;padding:24px}.pwv .pwv-fcard.pwv-fleft:hover{box-shadow:0 10px 15px -3px rgba(0,0,0,.1),0 4px 6px -4px rgba(0,0,0,.1);transform:none}'
    + '.pwv .pwv-ftxt{min-width:0;overflow-wrap:break-word}.pwv .pwv-fcard .pwv-h3{margin-bottom:12px}.pwv .pwv-fcard .pwv-h4{margin-bottom:4px}.pwv .pwv-fdesc{margin:0;font-size:14px;line-height:1.625;opacity:.5}'
    + '.pwv .pwv-ficon{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:56px;height:56px;border-radius:16px;font-size:24px;line-height:32px;color:var(--brand-primary);transition:transform .3s}.pwv .pwv-ficon.pwv-lg{width:72px;height:72px;font-size:30px;line-height:36px}.pwv .pwv-fcard:hover .pwv-ficon{transform:scale(1.1)}.pwv .pwv-ficon svg{width:1em;height:1em}'
    + '.pwv .pwv-fbar{margin-top:24px;height:2px;width:0;border-radius:9999px;background:linear-gradient(90deg,var(--brand-primary),transparent);transition:all .5s}.pwv .pwv-fcard:hover .pwv-fbar{width:48px}'
    + '.pwv .pwv-fcol{display:flex;flex-direction:column;gap:20px;max-width:768px;margin:0 auto}.pwv .pwv-fcol.pwv-g6{gap:24px}.pwv .pwv-fdot{flex-shrink:0;width:48px;height:48px;border-radius:9999px;display:flex;align-items:center;justify-content:center;font-size:20px;background:rgba(var(--brand-primary-rgb),.1);color:var(--brand-primary)}'
    + '.pwv .pwv-zz{display:flex;flex-direction:column;gap:64px;max-width:1024px;margin:0 auto}.pwv .pwv-zrow{display:flex;flex-direction:column;align-items:center;gap:32px}@media(min-width:768px){.pwv .pwv-zrow{flex-direction:row}.pwv .pwv-zrow.pwv-rev{flex-direction:row-reverse}.pwv .pwv-zrow.pwv-rev .pwv-ftxt{text-align:right}}.pwv .pwv-zrow .pwv-ftxt{flex:1}'
    + '.pwv .pwv-zicon{flex-shrink:0;display:flex;align-items:center;justify-content:center;width:96px;height:96px;border-radius:24px;background:rgba(var(--brand-primary-rgb),.08);border:1px solid rgba(var(--brand-primary-rgb),.12);font-size:36px;color:var(--brand-primary)}.pwv .pwv-zrow .pwv-h3{margin-bottom:12px}'
    + '.pwv .pwv-fctrack{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:16px;scrollbar-width:none}.pwv .pwv-fctrack::-webkit-scrollbar{display:none}.pwv .pwv-fctrack .pwv-fcard{flex-shrink:0;width:280px;height:auto;padding:24px;scroll-snap-align:start;box-shadow:none}@media(min-width:640px){.pwv .pwv-fctrack .pwv-fcard{width:320px}}@media(min-width:768px){.pwv .pwv-fctrack .pwv-fcard{width:360px}}.pwv .pwv-fctrack .pwv-fcard:hover{transform:none}'
    + '.pwv .pwv-fcbtn{display:none;position:absolute;top:50%;transform:translateY(-50%);z-index:20;align-items:center;justify-content:center;border-radius:9999px;border:1px solid rgba(var(--brand-primary-rgb),.2);background:var(--surface-primary,var(--surface));color:var(--brand-primary);cursor:pointer;transition:opacity .2s;padding:0;font-size:16px}@media(min-width:768px){.pwv .pwv-fcbtn{display:flex;width:40px;height:40px}}.pwv .pwv-fcbtn.pwv-off{opacity:.3;pointer-events:none}'
    /* contact */
    + '.pwv .pwv-glass{border-radius:16px;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}.pwv .pwv-p8{padding:32px}.pwv .pwv-p5{padding:20px}.pwv .pwv-p6{padding:24px}'
    + '.pwv .pwv-cgrid{display:grid;grid-template-columns:1fr;gap:40px}@media(min-width:1024px){.pwv .pwv-cgrid.pwv-c3{grid-template-columns:repeat(3,minmax(0,1fr))}.pwv .pwv-cgrid.pwv-c3>.pwv-span2{grid-column:span 2/span 2}.pwv .pwv-cgrid.pwv-c2{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}}.pwv .pwv-cstack{display:flex;flex-direction:column;gap:24px}'
    + '.pwv .pwv-cinfo{display:flex;align-items:flex-start;gap:16px}.pwv .pwv-cibox{flex-shrink:0;width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(var(--brand-primary-rgb),.082);color:var(--brand-primary)}.pwv .pwv-cibox.pwv-lg{width:48px;height:48px;margin:0 auto 16px}.pwv .pwv-cibox svg{width:18px;height:18px}.pwv .pwv-cibox.pwv-lg svg{width:22px;height:22px}'
    + '.pwv .pwv-cilbl{display:block;margin:0 0 2px;font-size:14px;line-height:1.4;opacity:.4}.pwv .pwv-cilbl.pwv-up{text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px}.pwv .pwv-cival{margin:0;font-size:14px;line-height:1.4}.pwv .pwv-cival a,.pwv .pwv-cival span{font-weight:500;word-break:break-all;transition:opacity .15s}.pwv .pwv-cival a:hover{opacity:.8}'
    + '.pwv .pwv-c3info{display:grid;grid-template-columns:1fr;gap:24px;max-width:896px;margin:0 auto}@media(min-width:768px){.pwv .pwv-c3info{grid-template-columns:repeat(3,minmax(0,1fr))}}'
    + '.pwv .pwv-form{display:flex;flex-direction:column;gap:20px}.pwv .pwv-form.pwv-inl{flex-direction:row;flex-wrap:wrap;gap:16px;align-items:flex-end}.pwv .pwv-form.pwv-inl>.pwv-fld{flex:1;min-width:180px}'
    + '.pwv .pwv-flbl{display:block;margin-bottom:8px;font-size:14px;line-height:20px;font-weight:500;opacity:.7}.pwv .pwv-flbl b{font-weight:500;color:var(--brand-primary)}'
    + '.pwv .pwv-inp{display:block;width:100%;padding:12px 16px;border-radius:12px;font:inherit;font-size:14px;line-height:20px;outline:none;transition:color .15s,background-color .15s,border-color .15s;color:var(--text-primary,var(--text));background:rgba(var(--brand-primary-rgb),.03);border:1px solid rgba(var(--brand-primary-rgb),.12);resize:none}.pwv .pwv-inp::placeholder{color:var(--text-muted,var(--muted))}.pwv .pwv-inp:focus{border-color:rgba(var(--brand-primary-rgb),.5)}'
    + '.pwv .pwv-sub{width:100%;min-height:44px;padding:14px 0;border:0;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:8px;font:inherit;font-weight:600;font-size:14px;line-height:20px;color:#fff;cursor:pointer;background:linear-gradient(135deg,var(--brand-primary),rgba(var(--brand-primary-rgb),.8));box-shadow:0 6px 25px rgba(var(--brand-primary-rgb),.188);transition:all .3s}.pwv .pwv-sub:hover{transform:translateY(-1px) scale(1.02)}.pwv .pwv-sub:active{transform:scale(.98)}'
    + '.pwv .pwv-fok{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:32px 16px;border-radius:12px;background:rgba(var(--brand-primary-rgb),.04);border:1px solid rgba(var(--brand-primary-rgb),.15)}.pwv .pwv-fok>div{width:56px;height:56px;border-radius:9999px;display:flex;align-items:center;justify-content:center;margin-bottom:16px;background:rgba(var(--brand-primary-rgb),.12);color:var(--brand-primary)}'
    + '.pwv .pwv-cfloat{margin:0 auto;max-width:576px;padding:32px;border-radius:16px;box-shadow:0 20px 25px -5px rgba(0,0,0,.1),0 8px 10px -6px rgba(0,0,0,.1);background:color-mix(in srgb,var(--surface,#ffffff) 95%,transparent);border:1px solid rgba(var(--brand-primary-rgb),.12)}'
    + '.pwv .pwv-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:16px;margin:32px auto 0;max-width:576px}.pwv .pwv-chips a{display:flex;align-items:center;gap:8px;max-width:100%;padding:8px 16px;border-radius:9999px;font-size:14px;line-height:20px;background:rgba(var(--brand-primary-rgb),.063);color:var(--brand-primary);transition:opacity .15s}.pwv .pwv-chips a:hover{opacity:.8}.pwv .pwv-chips svg{width:14px;height:14px;flex-shrink:0}.pwv .pwv-chips span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n';
  const FEAT_FB = [['\u2B50', 'Quality Service', 'Exceptional quality in every interaction.'], ['\uD83D\uDE80', 'Fast Response', 'Quick turnaround on all requests.'], ['\uD83D\uDC8E', 'Premium Experience', 'Carefully crafted for discerning customers.'], ['\uD83D\uDEE1\uFE0F', 'Trusted & Reliable', 'Years of consistent service excellence.']].map(([icon, title, description]) => ({ icon, title, description }));
  function ftsRead(el, prev) {
    const c = prev ? Object.assign({}, prev, { items: prev.items.map((x) => Object.assign({}, x)) }) : { label: '', headline: '', sub: '', items: [] };
    if (vEdits(el, c, { l: 'label', h: 'headline', s: 'sub' })) { el.querySelectorAll('[data-pwv-i]').forEach((x) => { const it = c.items[+x.getAttribute('data-pwv-i')]; if (!it) return; const t = x.querySelector('[data-pwv="t"]'), ds = x.querySelector('[data-pwv="d"]'); if (t) it.title = vClean(t); if (ds) it.description = vClean(ds); }); return c; }
    const h = el.querySelector('h2') || el.querySelector('h1');
    const heads = Array.from(el.querySelectorAll('h3, h4, h5')).filter((x) => x !== h);
    const boxes = heads.map((x) => x.parentElement).filter((x, i, a) => x && x !== el && a.indexOf(x) === i);
    c.headline = vClean(h); c.label = vClean(Array.from(el.querySelectorAll('.eyebrow, [class*="eyebrow"], [class*="label"], [class*="badge"]')).find((x) => !boxes.some((k) => k.contains(x))));
    const sp = h && Array.from(el.querySelectorAll('p')).find((p) => !boxes.some((x) => x.contains(p)) && !/eyebrow|label|badge/.test(p.className) && (h.compareDocumentPosition(p) & 4)); c.sub = vClean(sp);
    c.items = boxes.map((box) => { const t = box.querySelector('h3, h4, h5'), ds = Array.from(box.querySelectorAll('p')).find((p) => vClean(p)); const ic = box.querySelector('[class*="icon"]'); let icon = ''; if (ic) { const tx = vClean(ic); icon = tx && /\p{Extended_Pictographic}/u.test(tx) ? tx : ic.querySelector('svg') ? ic.querySelector('svg').outerHTML : ''; } return { icon, title: vClean(t), description: vClean(ds) }; });
    return c;
  }
  function ftsWrite(el, c) { const h = el.querySelector('h2') || el.querySelector('h1'); if (h && c.headline && vClean(h) !== c.headline) h.textContent = c.headline; }
  function ftsMarkup(v, c) {
    const items = c.items.length ? c.items : FEAT_FB;
    const ico = (f, cls) => (f.icon ? '<div class="' + cls + '">' + (f.icon.charAt(0) === '<' ? f.icon : vEsc(f.icon)) + '</div>' : '');
    const txt = (f, hl, extra) => '<div class="pwv-ftxt"' + (extra || '') + '><h' + hl + ' class="pwv-h' + hl + '" data-pwv="t">' + vEsc(f.title) + '</h' + hl + '><p class="pwv-fdesc" data-pwv="d">' + vEsc(f.description) + '</p></div>';
    const head = '<div class="pwv-fhead">' + vLbl(c.label) + '<h2 class="pwv-fh2" data-pwv="h">' + vEsc(c.headline) + '</h2>' + (c.sub ? '<p class="pwv-p pwv-lg pwv-fsub" data-pwv="s">' + vEsc(c.sub) + '</p>' : '') + '</div>';
    let deco = vBlob('top:10%;right:-5%', 400, 0.06), body;
    if (v === 'icon-top') body = '<div class="pwv-fgrid pwv-c3 pwv-g8">' + items.map((f, i) => '<div class="pwv-fcard pwv-ftop" data-pwv-i="' + i + '">' + (f.icon ? '<div style="display:flex;justify-content:center;margin-bottom:24px">' + ico(f, 'pwv-ficon pwv-lg') + '</div>' : '') + txt(f, 3) + '</div>').join('') + '</div>';
    else if (v === 'icon-left') body = '<div class="pwv-fcol pwv-g6">' + items.map((f, i) => '<div class="pwv-fcard pwv-fleft" data-pwv-i="' + i + '">' + ico(f, 'pwv-fdot') + txt(f, 4, ' style="flex:1"') + '</div>').join('') + '</div>';
    else if (v === 'list') body = '<div class="pwv-fcol">' + items.map((f, i) => '<div class="pwv-fcard pwv-frow" data-pwv-i="' + i + '">' + ico(f, 'pwv-ficon') + txt(f, 4, ' style="flex:1"') + '</div>').join('') + '</div>';
    else if (v === 'zigzag') { deco = '<div class="pwv-abs" style="opacity:.05"><div style="display:grid;width:100%;height:100%;grid-template-columns:1fr 2fr 1fr 3fr;grid-template-rows:2fr 1fr 3fr;gap:1px;background:var(--brand-primary)">' + Array.from({ length: 12 }).map((_, i) => '<div style="background:var(--background,#ffffff);opacity:' + (i % 2 === 0 ? 0.95 : 0.85) + '"></div>').join('') + '</div></div>';
      body = '<div class="pwv-zz">' + items.map((f, i) => '<div class="pwv-zrow' + (i % 2 === 1 ? ' pwv-rev' : '') + '" data-pwv-i="' + i + '"><div class="pwv-zicon">' + (f.icon ? (f.icon.charAt(0) === '<' ? f.icon : vEsc(f.icon)) : '') + '</div><div class="pwv-ftxt"><h3 class="pwv-h3" data-pwv="t">' + vEsc(f.title) + '</h3><p class="pwv-p pwv-rel" style="opacity:.5" data-pwv="d">' + vEsc(f.description) + '</p></div></div>').join('') + '</div>'; }
    else if (v === 'carousel') { deco = '<div class="pwv-abs" style="opacity:.04;background:linear-gradient(135deg,var(--brand-primary),var(--brand-secondary,var(--brand-primary)));mix-blend-mode:soft-light"></div>';
      body = '<div style="position:relative"><button type="button" class="pwv-fcbtn pwv-off" data-pwv-fc="left" aria-label="Scroll left" style="left:-16px">\u2190</button><button type="button" class="pwv-fcbtn" data-pwv-fc="right" aria-label="Scroll right" style="right:-16px">\u2192</button><div class="pwv-fctrack" data-pwv-fctrack>' + items.map((f, i) => '<div class="pwv-fcard" data-pwv-i="' + i + '">' + ico(f, 'pwv-ficon').replace('class="pwv-ficon"', 'class="pwv-ficon" style="margin-bottom:20px"') + txt(f, 3) + '</div>').join('') + '</div></div>'; }
    else { if (v === 'grid-3') deco = '<div class="pwv-abs" style="opacity:.05;background-image:linear-gradient(to right,var(--brand-primary) 1px,transparent 1px),linear-gradient(to bottom,var(--brand-primary) 1px,transparent 1px);background-size:48px 48px"></div>';
      body = '<div class="pwv-fgrid">' + items.map((f, i) => '<div class="pwv-fcard" data-pwv-i="' + i + '">' + ico(f, 'pwv-ficon').replace('class="pwv-ficon"', 'class="pwv-ficon" style="margin-bottom:20px"') + txt(f, 3) + '<div class="pwv-fbar"></div></div>').join('') + '</div>'; }
    return deco + '<div class="pwv-wrap pwv-z">' + head + body + '</div>';
  }
  function ftsMount(d) {
    if (d.__pwvFc) return; d.__pwvFc = true; const w = d.defaultView;
    const sync = (el) => { const tr = el.querySelector('[data-pwv-fctrack]'); if (!tr) return; el.querySelectorAll('[data-pwv-fc]').forEach((bt) => bt.classList.toggle('pwv-off', bt.getAttribute('data-pwv-fc') === 'left' ? !(tr.scrollLeft > 0) : !(tr.scrollLeft < tr.scrollWidth - tr.clientWidth - 10))); };
    d.addEventListener('click', (e) => { const bt = e.target.closest && e.target.closest('[data-pwv-fc]'); const el = bt && bt.closest('.pwv-features'); if (!el) return; e.preventDefault(); const tr = el.querySelector('[data-pwv-fctrack]'); if (!tr) return; tr.scrollBy({ left: bt.getAttribute('data-pwv-fc') === 'left' ? -320 : 320, behavior: 'smooth' }); if (w) w.setTimeout(() => sync(el), 350); }, true);
    d.addEventListener('scroll', (e) => { const tr = e.target; if (tr && tr.hasAttribute && tr.hasAttribute('data-pwv-fctrack')) sync(tr.closest('.pwv-features')); }, true);
  }

  /* Contact — src/blocks/contact/index.tsx (form / split / info-only / card-float / minimal-inline; ContactHeader, ContactInfoCard, ContactForm, SubmitButton). */
  const CIC = { email: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>', phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>', address: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>' };
  const cSvg = (k) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + CIC[k] + '</svg>';
  const C_FIELDS = [{ name: 'name', label: 'Name', type: 'text', req: true }, { name: 'email', label: 'Email', type: 'email', req: true }, { name: 'phone', label: 'Phone', type: 'phone', req: false }, { name: 'message', label: 'Message', type: 'textarea', req: true }];
  function ctRead(el, prev) {
    const c = prev ? Object.assign({}, prev) : { label: '', headline: '', sub: '', email: '', phone: '', address: '', fields: [], submit: '' };
    if (vEdits(el, c, { l: 'label', h: 'headline', s: 'sub' })) return c;
    const h = el.querySelector('h2, h1, h3'); c.headline = vClean(h); c.label = vLabelOf(el);
    const form = el.querySelector('form'), lines = [];
    Array.from(el.querySelectorAll('p, address, li, a[href^="mailto:"], a[href^="tel:"]')).filter((x) => !(form && form.contains(x)) && !/eyebrow|label|badge/.test(x.className)).forEach((x) => { const html = x.innerHTML.split(/<br\s*\/?>/i); html.forEach((part) => { const t = part.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(); if (t) lines.push(t); }); });
    c.email = (lines.join(' ').match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/) || [''])[0];
    c.phone = (lines.find((t) => /^\+?[\d\s().-]{8,}$/.test(t)) || '').trim();
    c.address = lines.find((t) => t !== c.phone && t.indexOf('@') < 0 && /\d/.test(t) && /,/.test(t) && !/\d{1,2}:\d{2}/.test(t)) || '';
    const sp = h && Array.from(el.querySelectorAll('p')).find((p) => !(form && form.contains(p)) && !/eyebrow|label|badge/.test(p.className) && (h.compareDocumentPosition(p) & 4) && !/<br/i.test(p.innerHTML) && !/@|\+?\d{3}/.test(vClean(p))); c.sub = vClean(sp);
    c.fields = form ? Array.from(form.querySelectorAll('input, textarea, select')).filter((i) => i.type !== 'hidden' && i.type !== 'submit' && !i.closest('[aria-hidden="true"], .honeypot') && i.name !== 'website').map((i) => { const lb = (i.id && form.querySelector('label[for="' + i.id + '"]')) || i.closest('label'); const tp = i.tagName === 'TEXTAREA' ? 'textarea' : i.type === 'tel' ? 'phone' : i.type === 'email' ? 'email' : 'text'; return { name: i.name || tp, label: vClean(lb).replace(/\s*\*$/, '') || i.getAttribute('placeholder') || i.name, type: tp, req: i.required, ph: i.getAttribute('placeholder') || '' }; }) : [];
    const sb = form && form.querySelector('button[type="submit"], button'); c.submit = vClean(sb);
    return c;
  }
  function ctWrite(el, c) { const h = el.querySelector('h2, h1, h3'); if (h && c.headline && vClean(h) !== c.headline) h.textContent = c.headline; }
  function ctMarkup(v, c) {
    const fields = c.fields.length ? c.fields : C_FIELDS, submit = c.submit || 'Send Message \u2192';
    const form = (inline) => '<form class="pwv-form' + (inline ? ' pwv-inl' : '') + '" novalidate data-pwv-cform>' + fields.map((f) => '<div class="pwv-fld"><label class="pwv-flbl">' + vEsc(f.label) + (f.req ? '<b> *</b>' : '') + '</label>' + (f.type === 'textarea' ? '<textarea class="pwv-inp" name="' + vEsc(f.name) + '" rows="' + (inline ? 1 : 4) + '" placeholder="' + vEsc(f.ph || f.label) + '"' + (f.req ? ' required' : '') + '></textarea>' : '<input class="pwv-inp" name="' + vEsc(f.name) + '" type="' + (f.type === 'email' ? 'email' : f.type === 'phone' ? 'tel' : 'text') + '" placeholder="' + vEsc(f.ph || f.label) + '"' + (f.req ? ' required' : '') + '>') + '</div>').join('') + '<button type="submit" class="pwv-sub">' + vEsc(submit) + '</button></form>';
    const val = (k, x) => { const href = k === 'email' ? 'mailto:' + x : k === 'phone' ? 'tel:' + x.replace(/[^\d+]/g, '') : 'https://maps.google.com/?q=' + encodeURIComponent(x); return '<a href="' + vEsc(href) + '"' + (k === 'address' ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + vEsc(x) + '</a>'; };
    const L = { email: 'Email', phone: 'Phone', address: 'Address' }, keys = ['email', 'phone', 'address'].filter((k) => c[k]);
    const card = (k) => '<div class="pwv-glass pwv-p5"><div class="pwv-cinfo"><div class="pwv-cibox">' + cSvg(k) + '</div><div style="min-width:0;flex:1"><span class="pwv-cilbl">' + L[k] + '</span><p class="pwv-cival">' + val(k, c[k]) + '</p></div></div></div>';
    const ccard = (k) => '<div class="pwv-glass pwv-p6 pwv-tc"><div class="pwv-cibox pwv-lg">' + cSvg(k) + '</div><span class="pwv-cilbl pwv-up">' + L[k] + '</span><p class="pwv-cival">' + val(k, c[k]) + '</p></div>';
    const head = (mb) => '<div class="pwv-tc" style="max-width:672px;margin:0 auto ' + mb + 'px">' + vLbl(c.label || 'Contact') + '<h2 class="pwv-h2" style="margin-bottom:16px" data-pwv="h">' + vEsc(c.headline || 'Contact Us') + '</h2>' + (c.sub ? '<p class="pwv-p pwv-lg pwv-rel" style="opacity:.5" data-pwv="s">' + vEsc(c.sub) + '</p>' : '') + '</div>';
    const blob = vBlob('top:20%;left:-5%', 400, 0.06);
    if (v === 'card-float') return '<div class="pwv-abs" style="background:linear-gradient(180deg,rgba(var(--brand-primary-rgb),.05),transparent)"></div><div class="pwv-wrap pwv-z">' + head(40) + '<div class="pwv-cfloat">' + form(false) + '</div>' + (keys.length ? '<div class="pwv-chips">' + keys.map((k) => val(k, c[k]).replace('>', '>' + cSvg(k) + '<span>').replace('</a>', '</span></a>')).join('') + '</div>' : '') + '</div>';
    if (v === 'minimal-inline') return '<div class="pwv-wrap">' + (c.headline ? '<div style="margin-bottom:24px"><h3 class="pwv-h3"><span data-pwv="h">' + vEsc(c.headline) + '</span></h3>' + (c.sub ? '<p class="pwv-sm" style="opacity:.5;margin-top:4px" data-pwv="s">' + vEsc(c.sub) + '</p>' : '') + '</div>' : '') + form(true) + '</div>';
    if (v === 'info-only') return blob + '<div class="pwv-wrap pwv-z">' + head(64) + '<div class="pwv-c3info">' + keys.map(ccard).join('') + '</div></div>';
    if (v === 'split') return blob + '<div class="pwv-wrap pwv-z">' + head(64) + '<div class="pwv-cgrid pwv-c2"><div class="pwv-glass pwv-p8">' + form(false) + '</div><div class="pwv-cstack" style="padding-top:32px">' + keys.map(card).join('') + '</div></div></div>';
    return blob + '<div class="pwv-wrap pwv-z">' + head(64) + (keys.length ? '<div class="pwv-cgrid pwv-c3"><div class="pwv-cstack">' + keys.map(card).join('') + '</div><div class="pwv-span2"><div class="pwv-glass pwv-p8">' + form(false) + '</div></div></div>' : '<div style="max-width:576px;margin:0 auto"><div class="pwv-glass pwv-p8">' + form(false) + '</div></div>') + '</div>';
  }
  function ctMount(d) {
    if (d.__pwvCt) return; d.__pwvCt = true;
    d.addEventListener('submit', (e) => { const f = e.target; if (!f || !f.hasAttribute || !f.hasAttribute('data-pwv-cform')) return; e.preventDefault(); const ok = d.createElement('div'); ok.className = 'pwv-fok'; ok.innerHTML = '<div><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></div><h4 class="pwv-h4" style="margin-bottom:4px">Thanks for reaching out!</h4><p class="pwv-sm" style="opacity:.6">We will get back to you shortly.</p>'; f.replaceWith(ok); }, true);
  }

  /* Navigation — src/blocks/navigation/index.tsx (default / centered / transparent / sidebar / floating(pill); NavLogo gradient text or logo image, NavDesktopLinks,
     NavHamburgerButton + NavMobileMenuDrawer, SidebarNav drawer, PillNav). Links keep the demo's data-spa-href and sit in [data-pw-navlinks] so menu editing still works;
     the logo stays inside 'a.brand' so Global → Brand identity still swaps it. CTA is suppressed on every variant (GH-1279: default-only, and the demo has none). */
  const NCSS = '\nheader.pwv-navigation:not(#pwz),.pwv-navigation:not(#pwz){overflow:visible;margin:0;padding:0;height:auto;min-height:0;color:var(--text,#fafafa);box-shadow:none;border:0;background:transparent}'
    + '.pwv-navigation-default:not(#pwz),.pwv-navigation-centered:not(#pwz){position:sticky;top:0;z-index:50;border-bottom:1px solid rgba(var(--brand-primary-rgb),.12);background:color-mix(in srgb,var(--background,#09090b) 85%,transparent);backdrop-filter:blur(20px) saturate(1.8);-webkit-backdrop-filter:blur(20px) saturate(1.8);transition:box-shadow .3s}'
    + '.pwv-navigation-default.pwv-scr:not(#pwz),.pwv-navigation-centered.pwv-scr:not(#pwz){box-shadow:0 4px 20px rgba(0,0,0,.08)}'
    + '.pwv-navigation-transparent:not(#pwz){position:fixed;top:0;left:0;right:0;z-index:50;background:color-mix(in srgb,var(--background,#ffffff) 25%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1px solid transparent;transition:all .3s}'
    + '.pwv-navigation-transparent.pwv-scr:not(#pwz){background:color-mix(in srgb,var(--background,#ffffff) 95%,transparent);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-bottom:1px solid rgba(var(--brand-primary-rgb),.12)}'
    + '.pwv-navigation-floating:not(#pwz){position:fixed;top:16px;left:16px;z-index:50;width:calc(100% - 2rem);max-width:1024px}.pwv-navigation-sidebar:not(#pwz){position:fixed;top:16px;left:16px;z-index:50;width:auto}'
    + '.pwv .pwv-navc{max-width:1152px;margin:0 auto;padding:0 24px}@media(min-width:768px){.pwv .pwv-navc{padding:0 32px}}@media(min-width:1024px){.pwv .pwv-navc{padding:0 48px}}'
    + '.pwv .pwv-navrow{height:64px;display:flex;align-items:center;justify-content:space-between;transition:height .3s}.pwv-scr .pwv-navrow.pwv-shr{height:56px}'
    + '.pwv a.pwv-navlogo{display:flex;align-items:center;gap:8px;flex-shrink:0;font-weight:700;font-size:20px;line-height:28px;cursor:pointer;color:inherit;text-decoration:none;transition:font-size .3s}.pwv-scr a.pwv-navlogo.pwv-shr{font-size:18px}.pwv a.pwv-navlogo.pwv-sm{font-size:18px}'
    + '.pwv a.pwv-navlogo img:not(#pwz){display:block;height:24px;width:auto;max-width:none}@media(min-width:640px){.pwv a.pwv-navlogo:not(.pwv-sm) img:not(#pwz){height:32px}}.pwv a.pwv-navlogo span{background:linear-gradient(135deg,var(--brand-primary),rgba(var(--brand-primary-rgb),.565));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}'
    + '.pwv .pwv-navlinks{display:none;align-items:center;gap:4px;min-width:0}.pwv .pwv-navlinks.pwv-grow{flex:1}.pwv .pwv-navlinks.pwv-mid{justify-content:center}.pwv .pwv-navlinks.pwv-g05{gap:2px}@media(min-width:768px){.pwv .pwv-navlinks{display:flex}}'
    + '.pwv a.pwv-navlink{display:flex;align-items:center;gap:8px;padding:8px 12px;font-size:14px;line-height:20px;font-weight:400;border-radius:8px;opacity:.7;color:inherit;text-decoration:none;white-space:nowrap;transition:all .15s}.pwv a.pwv-navlink:hover{opacity:1;background:rgba(255,255,255,.1)}'
    + '.pwv .pwv-navham{display:flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:8px;border:0;border-radius:8px;background:transparent;color:inherit;cursor:pointer;transition:background-color .15s}.pwv .pwv-navham:hover{background:rgba(255,255,255,.1)}.pwv .pwv-navham.pwv-round{padding:6px;border-radius:9999px;opacity:.9}.pwv .pwv-navham svg{width:20px;height:20px}@media(min-width:768px){.pwv .pwv-navham{display:none}}'
    + '.pwv .pwv-navdrawer{display:none;overflow:hidden;background:color-mix(in srgb,var(--background,#09090b) 97%,transparent);border-top:1px solid rgba(var(--brand-primary-rgb),.12)}.pwv .pwv-navdrawer.pwv-open{display:block}@media(min-width:768px){.pwv .pwv-navdrawer.pwv-open{display:none}}.pwv .pwv-navdrawer .pwv-navc{padding-top:16px;padding-bottom:16px;display:flex;flex-direction:column;gap:4px}'
    + '.pwv a.pwv-mlink{display:flex;align-items:center;gap:4px;padding:12px 16px;border-radius:8px;font-size:14px;line-height:20px;font-weight:500;opacity:.7;color:inherit;text-decoration:none;transition:all .2s}.pwv a.pwv-mlink.pwv-tt{min-height:44px}.pwv a.pwv-mlink:hover{opacity:1;background:rgba(255,255,255,.06)}'
    + '.pwv .pwv-navcd{position:relative;display:none;align-items:center;height:100%}@media(min-width:768px){.pwv .pwv-navcd{display:flex}}.pwv .pwv-navcd .pwv-navlogo{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap}.pwv .pwv-navcm{display:flex;align-items:center;justify-content:space-between;height:100%}@media(min-width:768px){.pwv .pwv-navcm{display:none}}.pwv .pwv-navc.pwv-crow{height:64px;position:relative;transition:height .3s}.pwv-scr .pwv-navc.pwv-crow{height:56px}'
    + '.pwv .pwv-pill{border-radius:9999px;padding:12px 24px;display:flex;align-items:center;justify-content:space-between;min-height:56px;background:color-mix(in srgb,var(--background,#ffffff) 96%,transparent);color:var(--text,#fafafa);backdrop-filter:blur(20px) saturate(1.8);-webkit-backdrop-filter:blur(20px) saturate(1.8);box-shadow:0 4px 24px rgba(0,0,0,.18),0 1px 4px rgba(0,0,0,.08);border:1px solid rgba(var(--brand-primary-rgb),.12)}'
    + '.pwv .pwv-pillmenu{display:none;margin-top:8px;border-radius:16px;overflow:hidden;background:color-mix(in srgb,var(--background,#ffffff) 95%,transparent);color:var(--text,#fafafa);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);box-shadow:0 8px 32px rgba(0,0,0,.12);border:1px solid rgba(var(--brand-primary-rgb),.12)}.pwv .pwv-pillmenu.pwv-open{display:block}@media(min-width:768px){.pwv .pwv-pillmenu.pwv-open{display:none}}.pwv .pwv-pillmenu>div{padding:12px;display:flex;flex-direction:column;gap:2px}'
    + '.pwv .pwv-sbbtn{display:flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:10px;border-radius:12px;background:color-mix(in srgb,var(--background,#09090b) 85%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(var(--brand-primary-rgb),.12);color:var(--text,#fafafa);cursor:pointer;transition:all .2s}.pwv .pwv-sbbtn svg,.pwv .pwv-sbx svg{width:20px;height:20px}'
    + '.pwv .pwv-sbback{position:fixed;inset:0;z-index:52;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .3s}.pwv .pwv-sbdrawer{position:fixed;top:0;left:0;bottom:0;width:288px;z-index:53;display:flex;flex-direction:column;background:color-mix(in srgb,var(--background,#09090b) 97%,transparent);color:var(--text,#fafafa);transform:translateX(-100%);transition:transform .3s cubic-bezier(.22,1,.36,1)}'
    + '.pwv.pwv-sbopen .pwv-sbback{opacity:1;pointer-events:auto}.pwv.pwv-sbopen .pwv-sbdrawer{transform:none}.pwv .pwv-sbhead{display:flex;align-items:center;justify-content:space-between;padding:24px}.pwv .pwv-sbx{display:flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:6px;border:0;border-radius:8px;background:transparent;color:inherit;cursor:pointer}.pwv .pwv-sbx:hover{background:rgba(255,255,255,.1)}'
    + '.pwv .pwv-sbnav{flex:1;padding:0 16px;display:flex;flex-direction:column;gap:4px;overflow-y:auto}\n';
  const NAV_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';
  const NAV_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  function navRead(el, prev) {
    const c = prev ? Object.assign({}, prev, { links: prev.links.map((x) => Object.assign({}, x)) }) : { logoText: '', logo: '', logoAttrs: {}, links: [] };
    const seen = new Set(), links = [];
    Array.from(el.querySelectorAll('[data-pw-navlinks] > a, .shell-nav > a, nav a')).forEach((a) => { if (seen.has(a) || a.closest('.pwv-navdrawer, .pwv-pillmenu')) return; seen.add(a); const at = {}; ['href', 'data-spa-href', 'aria-current', 'target', 'rel'].forEach((n) => { if (a.hasAttribute(n)) at[n] = a.getAttribute(n); }); links.push({ label: vClean(a), attrs: at }); });
    if (links.length) c.links = links.filter((l) => l.label);
    const brand = el.querySelector('a.brand, [class*="logo"], [class*="brand"]'), img = brand && (brand.tagName === 'IMG' ? brand : brand.querySelector('img'));
    if (brand) { c.logo = img ? img.getAttribute('src') || '' : ''; c.logoText = (img && img.getAttribute('alt')) || vClean(brand) || c.logoText; const at = {}; ['href', 'data-spa-href'].forEach((n) => { if (brand.hasAttribute && brand.hasAttribute(n)) at[n] = brand.getAttribute(n); }); if (Object.keys(at).length) c.logoAttrs = at; }
    return c;
  }
  function navWrite(el, c) { Array.from(el.querySelectorAll('.shell-nav > a, [data-pw-navlinks] > a')).forEach((a, i) => { const l = c.links[i]; if (l && l.label && vClean(a) !== l.label) a.textContent = l.label; }); }
  function navMarkup(v, c) {
    const at = (o) => Object.keys(o || {}).map((n) => ' ' + n + '="' + vEsc(o[n]) + '"').join('');
    const logo = (cls, plain) => '<a class="' + (plain ? '' : 'brand ') + 'pwv-navlogo' + (cls ? ' ' + cls : '') + '"' + at(Object.assign({ href: '#' }, c.logoAttrs)) + '>' + (c.logo ? '<img src="' + vEsc(c.logo) + '" alt="' + vEsc(c.logoText || 'Logo') + '">' : '<span>' + vEsc(c.logoText) + '</span>') + '</a>';
    const links = (list, cls) => '<div class="pwv-navlinks' + (cls ? ' ' + cls : '') + '" data-pw-navlinks>' + list.map((l) => '<a class="pwv-navlink"' + at(l.attrs) + '>' + vEsc(l.label) + '</a>').join('') + '</div>';
    const mlinks = () => c.links.map((l) => '<a class="pwv-mlink pwv-tt"' + at(l.attrs) + '>' + vEsc(l.label) + '</a>').join('');
    const ham = (cls) => '<button type="button" class="pwv-navham' + (cls ? ' ' + cls : '') + '" data-pwv-nav-toggle aria-label="Toggle menu">' + NAV_MENU + '</button>';
    const drawer = '<div class="pwv-navdrawer" data-pwv-nav-menu><div class="pwv-navc">' + mlinks() + '</div></div>';
    if (v === 'sidebar') return '<button type="button" class="pwv-sbbtn" data-pwv-sb-open aria-label="Open navigation">' + NAV_MENU + '</button><div class="pwv-sbback" data-pwv-sb-close></div><div class="pwv-sbdrawer" role="dialog" aria-label="Navigation"><div class="pwv-sbhead">' + logo() + '<button type="button" class="pwv-sbx" data-pwv-sb-close aria-label="Close navigation">' + NAV_X + '</button></div><nav class="pwv-sbnav" data-pw-navlinks>' + c.links.map((l) => '<a class="pwv-mlink"' + at(l.attrs) + '>' + vEsc(l.label) + '</a>').join('') + '</nav></div>';
    if (v === 'floating') return '<div class="pwv-pill">' + logo('pwv-sm') + links(c.links, 'pwv-grow pwv-mid pwv-g05') + '<div style="display:flex;align-items:center;gap:8px">' + ham('pwv-round') + '</div></div><div class="pwv-pillmenu" data-pwv-nav-menu><div>' + mlinks() + '</div></div>';
    if (v === 'centered') { const h = Math.ceil(c.links.length / 2); return '<div class="pwv-navc pwv-crow"><div class="pwv-navcd">' + links(c.links.slice(0, h)) + logo() + '<div style="margin-left:auto;display:flex;align-items:center;gap:4px">' + links(c.links.slice(h)) + '</div></div><div class="pwv-navcm">' + logo('', true) + ham() + '</div></div>' + drawer; }
    if (v === 'transparent') return '<div class="pwv-navc pwv-navrow">' + logo() + links(c.links, 'pwv-grow pwv-mid') + '<div style="display:flex;align-items:center;gap:12px">' + ham() + '</div></div>' + drawer;
    return '<div class="pwv-navc pwv-navrow pwv-shr">' + logo('pwv-shr') + links(c.links, 'pwv-grow') + '<div style="display:flex;align-items:center;gap:12px">' + ham() + '</div></div>' + drawer;
  }
  function navMount(d) {
    const w = d.defaultView; if (!w) return;
    const sync = () => d.querySelectorAll('.pwv-navigation').forEach((n) => n.classList.toggle('pwv-scr', (w.scrollY || 0) > 50));
    if (!d.__pwvNav) {
      d.__pwvNav = true;
      w.addEventListener('scroll', sync, { passive: true });
      d.addEventListener('click', (e) => {
        const t = e.target.closest && e.target.closest('[data-pwv-nav-toggle], [data-pwv-sb-open], [data-pwv-sb-close]'), nav = t && t.closest('.pwv-navigation');
        if (!nav) { const a = e.target.closest && e.target.closest('.pwv-navigation a'), n2 = a && a.closest('.pwv-navigation'); if (n2) { n2.classList.remove('pwv-sbopen'); n2.querySelectorAll('[data-pwv-nav-menu]').forEach((m) => m.classList.remove('pwv-open')); } return; }
        e.preventDefault();
        if (t.hasAttribute('data-pwv-nav-toggle')) { const m = nav.querySelector('[data-pwv-nav-menu]'), open = !(m && m.classList.contains('pwv-open')); if (m) m.classList.toggle('pwv-open', open); nav.querySelectorAll('[data-pwv-nav-toggle]').forEach((bt) => { bt.innerHTML = open ? NAV_X : NAV_MENU; }); }
        else nav.classList.toggle('pwv-sbopen', t.hasAttribute('data-pwv-sb-open'));
      }, true);
    }
    sync();
  }
  const VARIANTS = { navigation: { read: navRead, write: navWrite, markup: navMarkup, mount: navMount }, features: { read: ftsRead, write: ftsWrite, markup: ftsMarkup, mount: ftsMount }, contact: { read: ctRead, write: ctWrite, markup: ctMarkup, mount: ctMount }, 'products-featured': { read: pfRead, write: pfWrite, markup: pfMarkup, mount: pfMount }, 'blog-list': { read: blRead, write: blWrite, markup: blMarkup }, footer: { read: ftRead, write: ftWrite, markup: ftMarkup }, carousel: { read: carRead, write: carWrite, markup: carMarkup, mount: carMount }, cta: { read: ctaRead, write: ctaWrite, markup: ctaMarkup, norm: (v) => (v === 'floating' ? 'card' : v) } };
  function hasVariants(type) { return !!VARIANTS[type]; }
  function baseVariant(el) { return el.__pwV ? el.__pwV.v0 : (el.getAttribute('data-block-variant') || ''); }
  function setBlock(d, el, v, ctx) {
    const type = el.getAttribute('data-block-type'), R = VARIANTS[type]; if (!R) return;
    let H = el.__pwV;
    if (!H) {
      H = el.__pwV = { v0: baseVariant(el), attrs: {}, nodes: Array.from(el.childNodes), c: null };
      Array.from(el.attributes).forEach((a) => { if (a.name !== 'data-block-type' && a.name.indexOf('data-pw-') !== 0) H.attrs[a.name] = a.value; });
    }
    H.c = R.read(el, H.c, ctx);
    Object.keys(H.attrs).forEach((n) => el.removeAttribute(n)); el.removeAttribute('style'); el.removeAttribute('class');
    if (v === H.v0) {
      Object.keys(H.attrs).forEach((n) => el.setAttribute(n, H.attrs[n]));
      el.replaceChildren.apply(el, H.nodes);
      if (R.write) R.write(el, H.c);
    } else {
      const nv = R.norm ? R.norm(v) : v;
      el.setAttribute('class', 'pwv pwv-' + type + ' pwv-' + type + '-' + nv + (vDark(el) ? ' pwv-dark' : ''));
      el.setAttribute('data-block-variant', v);
      el.innerHTML = R.markup(nv, H.c, ctx || {}); el.__pwvIdx = 0; el.__pwvT = 0;
      if (R.mount) R.mount(d);
      if (type === 'cta' && nv === 'floating-sticky') { const fb = d.getElementById('pw-float'), w = d.defaultView; if (fb && fb.children.length && w && w.innerWidth >= 768) el.style.right = (24 + fb.offsetWidth + 12) + 'px'; }
    }
    void el.offsetWidth;
    el.classList.add('pwv-in');
    const w = d.defaultView; if (w) { w.clearTimeout(el.__pwvIn); el.__pwvIn = w.setTimeout(() => el.classList.remove('pwv-in'), 700); }
  }

  /* RichTextToolbar 'Paragraph / Heading 1–6' (PreviewScripts EXEC_COMMAND formatBlock) swaps the tag and sets FORMAT_TAG_SIZES Tailwind classes
     (H1 text-4xl md:text-6xl … P text-base). The demo / template sites have no Tailwind, so those utilities are defined here with Tailwind's
     font-size / line-height values; :not(#pwz) lifts them over the sites' own contextual heading rules (inline font-size from the size tool still wins). */
  const TWS = [['xs', '.75rem', '1rem'], ['sm', '.875rem', '1.25rem'], ['base', '1rem', '1.5rem'], ['lg', '1.125rem', '1.75rem'], ['xl', '1.25rem', '1.75rem'], ['2xl', '1.5rem', '2rem'], ['3xl', '1.875rem', '2.25rem'], ['4xl', '2.25rem', '2.5rem'], ['5xl', '3rem', '1'], ['6xl', '3.75rem', '1'], ['7xl', '4.5rem', '1'], ['8xl', '6rem', '1'], ['9xl', '8rem', '1']];
  const TWCSS = '\n' + TWS.map(([k, f, l]) => '[data-block-type] .text-' + k + ':not(#pwz){font-size:' + f + ';line-height:' + l + '}').join('\n')
    + '\n@media (min-width:768px){' + TWS.map(([k, f, l]) => '[data-block-type] .md\\:text-' + k + ':not(#pwz){font-size:' + f + ';line-height:' + l + '}').join('') + '}\n';
  window.PWEditorBlocks = { css: CSS, ensureCss, pool, create, createFloating, tick, setHero, heroBase, heroButtons, heroList, setHeroButtons, hasVariants, baseVariant, setBlock, cloneBlock, mountUI, tagTexts, serializeText, replaceText };
})();
