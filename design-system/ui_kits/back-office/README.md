# Kedai back office — UI kit

Cosmetic click-through of DisWeb Prototype's back office (not production code). Built only from the DS components.

- index.html — Home (Performance, Channel revenue, Top selling products), Orders (work tabs, row selection → Create labels → toast) and the ECH Agent drawer (greeting, urgent tasks, approval card → Approve / Undo).
- Shell.jsx — full-width 52px blurred header (200px logo box + collapse button, workspace switcher "Kak Aina Kitchen", then credits pill, bell, ECH Agent last) + 200px sidebar (DisWeb NAV / NAV_BOTTOM, user footer).
- HomeScreen.jsx, OrdersScreen.jsx, AgentPanel.jsx — screens.

Source: DisWeb Prototype.dc.html (header, NAV, Home Performance, Orders tabs) and Kedai Agent.dc.html (agent hello view, change cards). Mock data = the prototype's Kak Aina shop. Sidebar nav row metrics (36px rows, 13.5px labels) are matched by eye; everything else uses the extracted values.

Left out on purpose (kit scope): the Daily briefing card at the top of Home (DisWeb mounts Home Briefing.dc.html there, above Performance), the prototype-only "Demo data" toggle in the header, the workspace switcher popover, the credits popover and the collapsed (60px) sidebar state.
