# Kedai Hub DS — audit of what DisWeb runs today (2026-11-13)

Source of truth: DisWeb Prototype.dc.html (app shell, Home, Orders shell, Stock, Settings, header, drawer) — its :root / [data-theme] variables are the canonical palette. Counts = inline style declarations in each template.

## Canonical (DisWeb shell)
- Light: bg #F7F8FA · surface #FFFFFF · surface2 #F1F5F9 · line #DDE3EC · line2 #E9EDF3 · input #FFFFFF · text #002D62 · text2 #334155 · muted #64748B · faint #94A3B8 · track #CBD5E1 / #94A3B8 · acc #FF5F00 · acc-text #C2410C · cta #FF5F00 → hover #FF7726 · ok #027A48 · warn #B54708 · bad #B42318 · info #175CD3 · vip #6D28D9 · channels web #002D62, shopee #C2410C, lazada #175CD3, tiktok #BE185D, wa #027A48 · header rgba(255,255,255,.92) · bar rgba(255,255,255,.97) · prototype strip #0A0A0C / #2A2A33 / #17171D / #F4F4F5 / #A1A1AA.
- Dark: bg #0A1226 · side #0E1A36 · surface #13203F · surface2 #1A2A4F · line #24365E · line2 #1C2C50 · input #0C1730 · text #F7F8FA · text2 #C7D2E6 · muted #97A3BD · faint #6B7A99 · track #2F4470 / #4B5E88 · acc #FF8A3D · acc-text #FFA970 · cta #C94A0B → #DD5B17 · ok #34D399 · warn #FBBF24 · bad #F87171 · info #60A5FA · vip #C4B5FD · channels #8EA9DB / #FB923C / #60A5FA / #F472B6 / #4ADE80.
- Type: Be Vietnam Pro (400–800), Inter fallback, JetBrains Mono (codes / SKUs). Weights 600 ×151, 500 ×58, 700 ×37. Sizes 13 ×105, 12.5 ×76, 11 ×51, 12 ×48, 13.5 ×37, 14 ×17, 11.5 ×14, 15 ×12, 10.5 ×5, 16. Display: 700 24/1.25 (page title), 700 18/1.25–1.3 (section title), 700 16/1.2, 700 15/1.3 (card title ×14), stat value 700 26/1.1 tabular.
- Radius: 8 ×86 (buttons, inputs, tiles), 99 ×70 (pills, badges, chips), 10 ×67 (cards-in-cards, icon tiles), 14 ×35 (cards, popovers), 12 ×25, 16 ×16 (section cards), 50% avatars, 4 / 9 / 6 rare.
- Control heights: 32 ×40 (default button), 40 ×37 (large / inputs), 38 ×24, 30 ×21 (small), 28 ×18 (xs / icon), 36 ×10, 48 (hero CTA), 22 avatar, 18 badge.
- Padding: 0 12px buttons ×58, 18px 20px cards ×27, 0 14px / 0 16px, 10px 12px rows, 1px 8px badges, 14px 20px / 16px 20px headers.
- Gap: 6 ×74, 8 ×73, 12 ×72, 10 ×52, 16 ×17, 14 ×15, 2, 4. Page blocks 20 (Home grid), card grids 12–16.
- Shadows: popover 0 24px 48px -12px rgba(16,24,40,.2), 0 8px 16px -8px rgba(16,24,40,.1); nudge 0 18px 40px -12px rgba(16,24,40,.28), 0 4px 10px -4px rgba(16,24,40,.12); drawer -24px 0 48px -24px rgba(16,24,40,.25); CTA glow 0 12px 28px rgba(255,95,0,.28); dark modal 0 24px 60px rgba(0,0,0,.5). Scrim rgba(2,6,23,.72).
- Motion: drawer transform .26s cubic-bezier(.32,.72,0,1); fade-in "dw-in" .2s ease-out; spinner .9s linear.

## Drift found (to migrate)
1. PrimeOS Screens (Products, Stock, Orders detail; 3,995 styles) uses a separate neutral set: text hsl(0 0% 4%) ×161, muted hsl(0 0% 36%) ×388, surfaces hsl(0 0% 98%) ×149, borders #FFF1E8 ×180 (orange-tinted) + #e2e8f0 ×142 + hsl(240 12% 92%/88%) ×192, radius 6px ×349, shadow 0 1px 2px hsl(223 40% 8% / .06) ×170, body 14px ×532. → map to --text / --muted / --surface2 / --line, radius 8, text 13px.
2. Order Flows + Page Tour follow the PrimeOS set (hsl neutrals, #FFF1E8 borders, 6px radius).
3. Kedai Agent / Agent Today use their own --ech-ag-* tokens (accent called "indigo" but orange). → alias to DS tokens.
4. NotificationBell still carries Web Store dark colours (#1E293B, #3B82F6, #A78BFA).
5. Kedai Setup hard-codes Untitled-style hexes (#475467, #344054, #D0D5DD, #E4E7EC, #ECFDF3…), close to but not equal to the shell.
6. Discounts / Workspaces fall back to #0F172A / #101828 / #E4E7EC when vars are missing.
7. Old design-system/tokens.css (Commerce Hub DS) is unused and differs (#C94A0B primary, #101828 headings, #E4E7EC lines).
8. Orange text is #C2410C in light (contrast 5.2:1 on white); #FF5F00 is fills / icons only.

## Migration plan (proposed — not applied yet)
Order by how often each screen is seen in DisWeb:
1. **PrimeOS Screens** (Products, Warehouses, order detail): swap hsl(0 0% 4%) → var(--text), hsl(0 0% 36%) / hsl(0 0% 46%) → var(--muted), hsl(0 0% 98%) / 96% → var(--surface2), #FFF1E8 / #e2e8f0 / hsl(240 12% 88–92%) borders → var(--line) / var(--line2), radius 6 → 8, body 14px → 13px, card shadow → none. Largest file (3,995 styles) — do it page by page.
2. **Order Flows** + **Page Tour**: same mapping as PrimeOS.
3. **Kedai Agent / Agent Today**: point --ech-ag-* at DS tokens (ink → --text, surface → --surface, quiet → --surface2, divider → --line, indigo → --acc / --acc-text) so the agent matches the shell in both themes.
4. **NotificationBell**: replace Web Store colours (#1E293B, #3B82F6, #A78BFA) with DS surface / --info / --vip.
5. **Kedai Setup**, **Discounts**, **Workspaces**: replace hard-coded hexes / fallbacks with the DS vars (same values in most cases).
Each step = one screen at a time, screenshot before / after, no layout changes.
