# Kedai E-Commerce Hub (Dis+Web) — prototype

Claude Design export of the Kedai E-Commerce Hub prototype: the back office where a Malaysian small business runs its website, WhatsApp orders, Shopee, Lazada and TikTok Shop in one place, with the Kedai AI assistant.

## Open it

Serve the folder (the pages load scripts and assets by relative path), for example `python3 -m http.server`, then open `index.html`. It redirects to **`DisWeb Prototype.dc.html`**, a 14-step flow from the landing page to settings; the bar at the bottom switches steps.

| Path | What it is |
| --- | --- |
| `DisWeb Prototype.dc.html` | The main prototype and app shell |
| `Kedai Agent.dc.html`, `Agent Today.dc.html`, `Home Briefing.dc.html` | Kedai AI agent screens |
| `Kedai Setup.dc.html`, `Kedai Pay Activation.dc.html`, `Builder.dc.html`, `Kedai Builder.dc.html`, `Kedai Editor.dc.html` | Onboarding, payments and the AI website builder / editor |
| `PrimeOS Screens.dc.html`, `Order Flows.dc.html`, `Discounts.dc.html`, `Workspaces.dc.html` | Products, stock, orders, discounts, workspaces |
| `Design System.dc.html`, `design-system/` | Kedai Hub design system (described below) |
| `landing-v2/` | Landing page proposals |
| `CLAUDE.md`, `github.md` | Project rules and the code sources each screen follows |
| `uploads/` | Reference material: screenshots, intro videos, docs |

---

# Kedai Hub Design System (Dis+Web)

The design system of **Kedai E-Commerce Hub**: the back office where a Malaysian small business (demo shop: *Kedai Kak Aina*, Shah Alam, halal food) runs its own website, WhatsApp orders, Shopee, Lazada and TikTok Shop in one place, helped by **Kedai AI** (mascot: Dần Bot). It is extracted from what **DisWeb Prototype.dc.html** actually renders today (2026-11-13), not from an older spec. Every value in `design-system/tokens/` was read from the running app.

Sources: this project's DisWeb Prototype and the screens it mounts (PrimeOS Screens, Order Flows, Kedai Agent, Agent Today, Page Tour, Discounts, Workspaces, Kedai Setup, NotificationBell). Code references: `primeproduction/ech-prime-web-v2@main` and `tranjunp2-cloud/Build-WebStore-` (see `github.md`). The old `design-system/tokens.css` ("Commerce Hub DS") is superseded. A copy is kept in `design-system/legacy/`.

## Index
- `styles.css`: the entry point. It is a list of `@import`s only; link this one file.
- `design-system/tokens/`: `colors.css` (light + `[data-theme="dark"]`), `typography.css`, `spacing.css` (space, control heights, radius, widths), `elevation.css` (shadows, focus ring, motion), `fonts.css` (`@font-face`), `base.css` (body, links, selection, keyframes).
- `design-system/fonts/`: Be Vietnam Pro 400–800 and JetBrains Mono 400–600 (woff2; latin, latin-ext and vietnamese subsets; OFL).
- `design-system/guidelines/`: 17 specimen cards (Colors, Type, Spacing, Radius, Elevation, Brand).
- `design-system/components/`: React primitives. Each has a `.jsx`, `.d.ts` and `.prompt.md`, and each group has one `*.card.html`.
  - actions: Button, IconButton, SegmentedControl, Tabs
  - forms: TextField, Select, Switch, Checkbox
  - display: Icon, Badge, DeltaChip, ChannelDot, Card, StatCard, ChannelBar
  - feedback: Toast, Modal, Drawer
  - agent: AgentButton, AgentNudge, TaskRow, ApprovalCard
  - `_preview.js`: a dev loader for the cards and the UI kit. It loads React and Babel, then the sources. The compiled `_ds_bundle.js` replaces it once this project's file type is set to Design System.
- `design-system/ui_kits/back-office/`: a click-through of Home, Orders and the Kedai AI drawer.
- `design-system/AUDIT.md`: every value that was measured, plus the drift found in each screen and what to migrate.
- `SKILL.md`: an Agent Skill wrapper, for use in Claude Code.
- Assets: `assets/` (project root). Logos: `kedai-logo.png` and `kedai-logo-dark.png`. Mascot (Dần Bot): `dan-bot-flat-v2.png` (flat avatar) and `dan-bot-full-v2.png` (3D render). `mascot/*.png` is the Web Store robot from the old product and is not used in Kedai. Channel marks: `channels/*`. Product photos: `products/ka-p1…8.png`. Flags: `flag-gb.svg` and `flag-my.svg`.

**Intentional addition:** `Icon`. It is a wrapper for the Lucide set, drawn with CSS masks the same way DisWeb's `Icon.dc.html` does it.

## Content fundamentals
- **Voice:** a helpful shop assistant talking to a busy owner. Warm, short, plain words, with no jargon ("Connect Lazada", not "Integrate marketplace API").
- **Person:** the app talks to the owner as *you* ("5 things need you today"). Kedai AI speaks as *I* ("I can do 4 of them for you. I'll ask before I change anything.").
- **Name the work:** tabs and titles describe the job, not the system state: *To confirm*, *To ship*, *Needs label*, *On the way*, *Delivered*. Use "Abandoned checkouts", not "Cart events".
- **Numbers first and concrete:** "RM 1,171.18 from 23 orders, 18% more than this time yesterday". Money is always `RM 1,171.18` (a space after RM, two decimals). Deltas compare like with like: "vs same time yesterday".
- **Casing:** sentence case everywhere, including buttons ("Create labels", "Let Kedai AI do it"). Product names keep their own casing ("Sambal Nyet Berapi 250g"). Overlines are the only UPPERCASE text (11px, +.06em).
- **Agent honesty:** every change shows what will happen and who is affected ("The buyers get a confirmation message."). Say what can't be undone. Things only the owner can do are labelled *Needs you*.
- **Bold** marks the key fact in prose: product names, order ids, totals.
- **Languages:** English and Bahasa Melayu (switched with EN / MY). Malaysian place names. Times are Malaysia time in 24h ("10:00–12:00").
- **No emoji in the UI.** The only exception is one 🛒 inside a WhatsApp reminder message the agent drafts for a buyer, because that text is a buyer message, not UI.

## Visual foundations
- **Colour:** a light, cool canvas (`--bg #F7F8FA`) with white cards and navy ink (`--text #002D62`), not black. Orange `#FF5F00` is the single action colour: primary buttons, the active nav icon, switch tracks, selection, the agent. Orange *text* uses `#C2410C` for contrast. Status colours are dark text on a 8–14% tint (green, amber, red, blue, violet for VIP). Each sales channel has one colour, used only for dots, bars and charts. Dark theme: navy surfaces (`#0A1226` / `#13203F`) and a lighter orange `#FF8A3D`.
- **Type:** Be Vietnam Pro for everything, with Inter as the fallback. Body is 13px, labels 12.5px, captions 12px. Titles are bold 700: page 24, section 18, card 15–16. Big numbers are 24–26px bold with `tabular-nums`. JetBrains Mono is used only for order ids, SKUs, tracking numbers and OTP.
- **Spacing:** dense but airy. Inline gaps are 6–8px. KPI grid 12, card grid 16, page blocks 20. Card padding is 18px 20px, page padding 24px. Control heights: 28 / 30 / 32 (default) / 40 (inputs, large) / 44–48 (auth CTA).
- **Corners:** 8 for controls and small tiles, 10 for icon tiles and segment wells, 12 for agent cards and toasts, 14 for KPI tiles and popovers, 16 for page section cards and modals, 99 for pills and badges.
- **Cards:** flat. White, a 1px `--line` border (`#DDE3EC`), no shadow. Inner dividers use `--line2`. Shadows exist only on things that float: popovers and menus, the agent nudge, the drawer, modals, and the primary CTA glow on hero / auth.
- **Backgrounds:** solid colours. No textures or patterns. The one radial gradient is on the navy auth / onboarding hero panel; the app itself never uses gradients. Imagery is product photography on white or warm neutral backgrounds, plus the round orange mascot.
- **Transparency and blur:** only the sticky header (`rgba(255,255,255,.92)` + `blur(12px)`) and the modal scrim (`rgba(2,6,23,.72)`).
- **Hover:** neutral controls get `--surface2`. The primary button gets `--cta-hover` (lighter orange), orange-tint buttons go from 8% to 14% tint, and task rows get an orange border plus tint. No underline on hover except prose links.
- **Press and focus:** no shrink. Focus is a 3px orange ring (`rgba(255,95,0,.25)`).
- **Selection and active:** the segmented control has a raised white chip. Tabs have a 2px orange underline with an orange-tint count pill. Nav items get an orange tint with an orange icon.
- **Motion:** quick and functional. The drawer slides in at .26s `cubic-bezier(.32,.72,0,1)`. Popovers fade and rise 4px (.2s ease-out). Spinners take .9s. Charts grow in at .45s. Everything respects `prefers-reduced-motion`.
- **Layout:** a full-width sticky 52px header (blurred white) holds the logo in a 200px box, then the credits pill, notifications and Kedai AI (last). Below it is a 200px sidebar (60px collapsed): Home, Analytics, My websites, Orders, Products, Warehouses, Sales channels, Customers; Settings and Help center at the bottom; the user (avatar, name, role) in the footer. The page title is an h1 (700 24/1.25) with a muted subtitle at the top of the content, not in the header. Content padding is 24px, max 1240px. The Kedai AI drawer is 420px on the right and overlays the page.

## Iconography
- **Lucide** (`lucide-static@0.460.0` from unpkg), drawn as a CSS mask so icons take `currentColor`. DisWeb, PrimeOS and Order Flows all do it this way; Kedai Agent inlines the same Lucide paths. Stroke 2. Sizes: 12 (chips), 14 (buttons, tiles), 16 (rows, nav), 18 (toasts).
- Icons sit in rounded tiles: 26px with radius 8 on KPI tiles, 32px with radius 9 on task rows, tinted red when urgent.
- Channel logos are images (`assets/channels`), not icons. The mascot is a PNG (`dan-bot-flat-v2.png`, plus mood PNGs).
- **Dần Bot** is the only mascot: an orange tiger robot. The flat avatar (`dan-bot-flat-v2.png`) is used for UI at 40px or less (header 22, chat rows 24, toolbar 40), always in a round #FFF4ED disc. The 3D render (`dan-bot-full-v2.png`) is used at 64px or more (Daily briefing, Page guide). There are no mood images. Moods are shown with motion and markers: idle breathes (3.7s), working gets a spinning orange ring, ready gets a green dot, talking wiggles. Never use the blue Web Store robot (`assets/mascot/*.png`) or a drawn SVG robot.
- No icon font, no emoji, and no unicode symbols as icons. The one exception is the → arrow in "View all →" links and in agent before → after rows.

## Caveats
- The UI kit's sidebar nav row metrics (36px, 13.5px) were matched by eye; the header, sidebar widths, footer, Orders header and filter chips are copied from DisWeb. All other values are extracted from the app.
- Many screens still use their own colours; see `design-system/AUDIT.md` → Drift. Migrating them is the next step.

---

## Prototype (how to run)
Clickable UI reference for devs. Not production code. The pages load each other with `fetch`, so open them through a local server (`npx serve .` or `python3 -m http.server 8080`), then open `DisWeb Prototype.dc.html`. It needs internet access (React is loaded from unpkg).
- `*.dc.html`: one file per screen. Styles are inline. `github.md` → Screen map. `CLAUDE.md`: where the prototype intentionally differs from the code. `support.js`: prototype runtime (ignore).
