repo: primeproduction/ech-prime-web-v2
branch: main
secondary-repo: tranjunp2-cloud/Build-WebStore-
secondary-branch: main
note: ech-prime-web-v2 is used where a screen exists there; Build-WebStore- for everything else (user decision 2026-10-22)
related-repo: primeproduction/prime-distribution-v2
related-branch: develop
related-note: Prime Distribution (COS) — read for the Dis+Web merge blueprint (Canvas.dc.html), not a prototype screen source

## Last sync
date: 2026-11-12T15:06:53Z
ref: ech-prime-web-v2@main — docs/qa/F-agent-work-queue.md, services/ai-platform/README.md (agent capabilities, change sets, ask_user, Approve all, taint rule); agent-ui frame already in Kedai Agent.dc.html (PR #1993)

### Updated in this project
- ECH Agent full flow (design proposal): urgent-only header badge + proactive bubble, new-chat task list, Claude tools that stage approval cards, Approve all, questions, history, Ask ECH Agent from a product / order

## Screen map
| Screen | Repo files |
|---|---|
| Kedai Agent.dc.html + agent-brain.js (DisWeb ECH Agent full flow, design proposal) | ech-prime-web-v2@main docs/qa/F-agent-work-queue.md, services/ai-platform/README.md; frame from packages/agent-ui (PR #1993, see AgentAssistant row) |
| Discounts.dc.html (My websites › Promotions) | Build-WebStore- src/app/(dashboard)/discounts/_components/{discounts-client-layout,discounts-table,discounts-card-list,discounts-toolbar,discount-form,discount-form-header,discount-form-fields,discount-live-preview,discount-status-badge,discount-usage-meter}.tsx, src/lib/discounts/{format,effective-status}.ts, src/lib/validations/discounts.ts, src/i18n/locales/en.json (dashboard.discounts) |
| Kedai Editor.dc.html toolbar + PrimeOS Screens.dc.html Domains → Website status (US-F05-10) | ech-prime-web-v2@staging src/components/editor/{EditorToolbar,UnpublishModal}.tsx, src/lib/maintenance.ts, src/i18n/locales/{en,ms}.json (editor.toolbar, editor.unpublishModal, editor.maintenance) |
| Order Flows.dc.html (new design, statuses only) | prime-distribution-v2@develop: packages/platform-database/src/schemas/fulfillment/packages.schema.ts, order-management/{orders,projections,issues}.schema.ts |
| Canvas.dc.html (Dis+Web blueprint, not a demo screen) | ech-prime-web-v2: README.md, docs/CODEBASE_SUMMARY.md, package.json, src/payload.config.ts, src/collections/{Tenants,Users,Products,Orders,…}.ts, src/config/sidebar-nav.ts, src/lib/auth.ts, services/ai-platform/package.json; prime-distribution-v2@develop: README.md, AGENTS.md, ARCHITECTURE.md, docs/{PRD_OVERVIEW,INDEX}.md, docs/cto/{features,architecture}.md, docs/commerce-os/domain-map.md, docs/product/BLUEPRINT.md, packages/platform-database/src/{lib/ids.ts,lib/rls.ts,schemas/auth/*,schemas/product-core/products.schema.ts,schemas/order-management/orders.schema.ts}, apps/platform-api/src/{main,app.module}.ts, apps/tenant-portal/src/app/route-manifest.tsx |
| Auth.dc.html | Build-WebStore- src/app/(auth)/login/page.tsx + src/i18n/locales/{en,ms}.json (auth.*, Sign in EN/MY); src/app/(auth)/layout.tsx, login/page.tsx, register/page.tsx, src/components/ui/{button,input,label}.tsx; OTP step from Build-WebStore- src/app/(auth)/verify-otp/page.tsx, src/components/ui/{button,sonner}.tsx, src/app/globals.css (--auth-* tokens), src/i18n/locales/{en,ms}.json (auth.otp, auth.otpSent*) |
| Onboarding.dc.html | src/app/(frontend)/onboarding/page.tsx, src/app/(frontend)/templates/page.tsx, src/i18n/locales/{en,ms}.json (gallery) |
| Builder.dc.html | src/app/(builder)/builder/new/page.tsx, src/components/builder/BusinessInfoForm.tsx, src/store/builderStore.ts, src/app/api/ai/generate-site/route.ts, src/lib/ai/openai-generator.ts |
| Editor.dc.html | Build-WebStore- src/components/editor/SettingsPanel.tsx (Layout & Spacing sliders, Hero CTA Buttons), src/lib/editor/check-hidden-page-url.ts, src/blocks/hero/shared.tsx, src/components/editor/PageManagerPanel.tsx (Custom 404 page), src/app/api/ai/{apply-template,generate-site}/route.ts (404 page layout), src/components/site-renderer/SiteRenderer.tsx + src/blocks/breadcrumb/index.tsx (breadcrumb), src/blocks/hero/variants/centered.tsx; Build-WebStore- src/blocks/cta/index.tsx, src/blocks/shared/{SectionWrapper,Typography,decorative/*}.tsx, src/lib/design-tokens.ts (CTA variants); Build-WebStore- src/app/api/ai/apply-template/route.ts, src/lib/ai/{merge-user-content,pages-schema}.ts, editor page onApplied (Apply template); Build-WebStore- src/components/editor/{SettingsPanel,LogoEditor,FaviconEditor}.tsx (Brand identity logo / favicon), src/components/ui/{dialog,sonner}.tsx; Build-WebStore- src/app/globals.css (.editor-shell light remap, .sb-dark), src/providers/theme-provider.tsx; src/app/(editor)/editor/[siteId]/page.tsx, src/blocks/registry.ts, src/blocks/*/config.ts; Block tab flow from Build-WebStore- src/components/editor/{PreviewScripts,PreviewFrame,SettingsPanel}.tsx; Components drag & drop from Build-WebStore- src/components/editor/{BlockLibraryPanel,PreviewScripts,PreviewFrame}.tsx; canvas block label / toolbar / drag reorder / duplicate / delete from Build-WebStore- src/components/editor/{PreviewFrame,BlockActionBar,DeleteBlockConfirm}.tsx, src/components/ui/{tooltip,sonner}.tsx, src/app/globals.css (GH-1367), src/app/(editor)/layout.tsx (Toaster); inline text editing from Build-WebStore- src/components/editor/{PreviewScripts,RichTextToolbar,InlineEditPopover}.tsx, PreviewFrame.tsx (text hover box, toolbar + popover positioning, handleInlineRewrite), src/i18n/locales/en.json (editor.richText, editor.inlineEdit), src/app/(editor)/editor/[siteId]/page.tsx (handleDuplicateBlock, handleDeleteBlock, handleReorderBlocks, onBlockAIEdit), src/app/(editor)/editor/[siteId]/page.tsx (handleBlockDrop, add_block), src/i18n/locales/en.json (editor.blockLibrary) |
| template-catalog.js + template-preview.js (Editor templates) | Build-WebStore- src/lib/ai/{template-definitions,template-presets-batch1,template-presets-batch2,template-presets-batch3,theme-presets,font-pairings}.ts, src/lib/ai/content/*.ts, src/lib/htmlBuilder.ts, src/app/api/preview/renderers/{styles,images,nav,hero,sections}.ts, src/app/api/templates/preview/route.ts; UI from src/components/editor/EditorTemplateModal.tsx, src/components/frontend/{TemplateCard,TemplatePreviewModal}.tsx, src/components/ui/table-search.tsx, src/app/(editor)/editor/[siteId]/page.tsx (onApplied toast) |
| NotificationBell.dc.html | Build-WebStore- src/components/dashboard/NotificationBell.tsx, src/components/notifications/{NotificationDropdown,NotificationItem,UnreadBadge,NotificationEmptyState}.tsx, src/i18n/locales/en.json (notifications) |
| editor-blocks.js | Build-WebStore- src/lib/ai/add-section.ts, src/lib/ai/add-section-content/en.ts, src/blocks/{divider,social-widget,whatsapp-button}, src/blocks/hero/{index,shared,config,hero-media-overlay}.tsx + variants/*.tsx, src/blocks/shared/{decorative,animations}.tsx, src/lib/design-tokens.ts; ech-prime-web-v2 src/blocks/*/config.ts (variants) |
| Dashboard.dc.html | src/app/(dashboard)/layout.tsx, src/components/dashboard/*, dashboard/{page,products,products/[id],orders,analytics,seo}/page.tsx |
| OrderDetail.dc.html (Build-WebStore-) | src/app/(dashboard)/orders/[id]/page.tsx, orders/order-detail.css, orders/_components/{order-detail-view,OrderDetailPanel (OrderProgress),ManualPaymentVerificationBlock,CancelOrderModal}.tsx, orders/_components/detail/{fulfillment-zone,self-delivery-zone,tracking-timeline,order-items-card,customer-card,payment-card,order-actions-card,refund-dialog,complete-order-dialog}.tsx + {fulfillment,side,items-table}.css, src/components/ui/button.tsx, src/i18n/locales/en.json (dashboard.orders.*) |
| CMS.dc.html (Build-WebStore-) | src/config/sidebar-nav.ts, src/components/dashboard/{Sidebar,TopHeader,NotificationBell,theme-toggle,UserAvatarMenu,AppSwitcher}.tsx, src/components/shared/LanguageToggle.tsx, src/app/(dashboard)/_components/CMSLayoutClient.tsx, src/app/(dashboard)/contact-leads/**, src/app/(dashboard)/dashboard/{page,layout}.tsx + dashboard-revamp.css, src/components/dashboard/revamp/*, src/components/dashboard/{PeriodSelector,DashboardGreeting}.tsx, src/components/editor/EditorMenuDrawer.tsx, src/components/ui/{table,table-search,filter-chip,button,table-pagination,confirm-modal,table-empty-state}.tsx, src/app/globals.css (tokens, light/dark + .dash-shell sweeps), src/components/dashboard/theme-toggle.tsx, src/providers/theme-provider.tsx, src/i18n/locales/en.json (dashboard.customers); V2 intro popup is not from either repo (user mock, 2026-10-26); Orders list: src/app/(dashboard)/orders/_components/{OrdersClientLayout,OrdersMetrics,OrdersActionBar,OrdersTable,AwaitingVerificationChip}.tsx, src/lib/orders/status-groups.ts, src/lib/viewer-timezone.ts, src/components/ui/{table,table-pagination,badge}.tsx; Products → Category: src/app/(dashboard)/products/categories/{page.tsx,components/CategoryManager.tsx}; Blog editor: src/app/(dashboard)/blog/[id]/{page,BlogEditorPageClient}.tsx, src/app/(dashboard)/blog/_components/BlogRichEditor.tsx, src/i18n/locales/en.json (dashboard.blog.editor), src/i18n/locales/en.json (dashboard.products.categories); Dashboard toolbar mascot from ech-prime-web-v2@staging src/components/dashboard/revamp/dashboard-toolbar-header.tsx + src/mascot/r3f/MascotAvatar.tsx |
| ProductForm.dc.html (Build-WebStore-) | src/app/(dashboard)/products/{new,[id]}/page.tsx, src/components/dashboard/product-form/{ProductForm,GeneralInfoSection,MasterFieldsSection,ShippingDimensionsSection,DescriptionSeoSection,AttributesSection}.tsx, src/components/dashboard/CategorySelect.tsx |
| SitePreview.dc.html | src/blocks/{navigation,hero,about,features,testimonials,contact,footer}/index.tsx, src/blocks/shared/decorative.tsx (other block types still approximated) |
| generate-blocks.js | src/lib/ai/generate-blocks.ts |
| Landing.dc.html | header/footer nav + brand: ech-prime-web-v2@staging src/app/(frontend)/page.tsx (NAV_ITEMS), src/components/LanguageSwitcher.tsx (globe), en/ms.json (nav, landing.menuAria, Web Store strings); rest: main src/app/(frontend)/page.tsx, src/components/frontend/SolutionTabs.tsx, src/components/LanguageSwitcher.tsx, src/app/globals.css (float, fadeInUp, slideIn*), src/i18n/index.tsx, src/i18n/locales/{en,ms}.json |
| Settings.dc.html (Build-WebStore-) | src/app/(dashboard)/settings/{payments,shipping,domains,email-templates,staff,profile}/**, src/lib/shipping/{constants,validate-rate}.ts, src/lib/email/{types,template-default-fields}.ts, src/components/ui/{switch,badge,button,tabs,confirm-modal}.tsx, src/i18n/locales/{en,ms}.json (dashboard.settings, Domains, Staff, profile, email) |
| HelpCenter.dc.html (Build-WebStore-) | src/app/(dashboard)/help/{layout,page}.tsx, help/qna/{page,QnAPageClient}.tsx, help/modules/page.tsx, src/components/help/{HelpCenterHeader,HelpCenterNav,ModuleGuidesTab,QnAAccordion,QnASearch}.tsx, src/data/help-qna.ts, src/utils/sanitize.ts, src/components/ui/{tabs,input}.tsx, public/help/*.jpg, src/i18n/locales/{en,ms}.json (help) |
| AgentAssistant.dc.html (PR #1993) | packages/agent-ui/src/{assistant-panel,float-dock,chat,composer,draft-card,site-change-rows,start-over,element-chip,answer-text,reply-bubble,work-panel,work-desk,mascot,icons}.tsx + styles.css, src/components/agent/{DashboardAgentDock.tsx,agent-panel-labels.ts,agent-starters.ts}, src/components/editor/agent/{EditorAgentChat,EditorAiChatSlot,canvas-pick-tip}.tsx, src/components/mascot/app-mascot-provider.tsx, src/mascot/r3f/MascotAvatar.tsx, src/i18n/locales/en.json (editor.aiChat toasts); work queue + use cases: packages/agent-core/src/{work,inventory,change-set}.ts, packages/agent-ui/src/{draft-card,record-cards,chat}.tsx + styles.css, src/lib/insights/shop-todo(-text).ts, src/lib/ai-platform/work/{shop-work-sources,work-copy,work-format}.ts, src/lib/ai-platform/store/store-orders(-prepare).ts, src/lib/ai-platform/agent-tools/store-product-tools.ts, services/ai-platform/src/agent/{merchant-instructions,shop-product-changes}.ts |
| StorefrontTemplate.dc.html | not from repo — embeds assets/demo-site.html, the Editor website (user decision 2026-10-22; F102 template no longer linked) |
| Storefront.dc.html (unlinked) | src/app/sites/[slug]/products/page.tsx |
| Flow.dc.html | README.md (V2 waves, NEW column); V1 column from local folder primeweb-cms-frontend-tm-master (src/middleware, pages/auth, pages/initial-setting, pages/index.vue, components/Setup, components/ChatBot, components/Dashboard, components/Layout/LayoutSidebar.vue) |

## Sync history
- 2026-11-12T11:04:09Z — My websites › Promotions → PrimeWeb v2 Discounts flow (Discounts.dc.html): codes list, filters, create / edit form with live preview, delete confirm, usage history
- 2026-11-12T02:59:26Z — Products gap review + Products flow (prime-distribution-v2 develop route manifest)
- 2026-11-11T03:12:31Z — Kedai Editor toolbar + Domains Website status (US-F05-10, ech-prime-web-v2 staging)
- 2026-11-10T10:46:46Z — Orders submenu + Order Flows.dc.html (prime-distribution-v2 develop schemas)
- 2026-11-09T08:05:08Z — Canvas.dc.html Dis+Web merge blueprint (ech-prime-web-v2 main + prime-distribution-v2 develop)
- 2026-10-29T04:00:25Z — Editor Block tab tokens (Build-WebStore- src/app/globals.css)
- 2026-10-29T03:46:31Z — Editor Hero CTA buttons
- 2026-10-29T03:38:21Z — Editor spacing slider, block icons
- 2026-10-29T03:03:04Z — Editor Custom 404 page
- 2026-10-28T10:05:00Z — Editor rich-text toolbar, block variants, Dashboard customize
- 2026-10-28T08:31:16Z
- 2026-10-28T04:58:31Z
- 2026-10-28T04:09:27Z — Editor Brand identity logo / favicon always filled
- 2026-10-28T03:56:13Z — Auth Sign in EN / MY
- 2026-10-28T03:41:57Z — Auth Sign in EN / MY
- 2026-10-28T03:10:14Z — Editor light mode (.editor-shell remap)
- 2026-10-27T14:32:08Z — Notifications + Editor light/dark (Build-WebStore- @3f70d7748145)
- 2026-10-27T12:56:24Z — Notifications + Editor drawer theme toggle
- 2026-10-27T10:58:36Z — Products happy case + CategorySelect
- 2026-10-27T10:35:23Z — Blog editor (BlogEditorPageClient, BlogRichEditor)
- 2026-10-27T10:17:49Z — Editor template gallery (EditorTemplateModal, TemplateCard, TemplatePreviewModal)
- 2026-10-27T08:13:08Z — Editor inline text editing (RichTextToolbar, InlineEditPopover)
- 2026-10-27T07:36:27Z — Editor canvas block toolbar, label, drag reorder, duplicate, delete
- 2026-10-27T07:03:25Z — Editor Hero variants (src/blocks/hero/**)
- 2026-10-27T05:19:47Z — 3D mascot (Dashboard toolbar, ech-prime-web-v2 staging)
- 2026-10-27T04:47:44Z — Products → Category page (Build-WebStore- CategoryManager.tsx)
- 2026-10-27T04:39:37Z — AI Builder Generate button; Dashboard ECH Agent work queue + use cases (PR #1993)
- 2026-10-27T04:08:12Z — Editor upload cards hover (LogoEditor, FaviconEditor, og-image-editor)
- 2026-10-27T03:41:49Z — Editor Components drag & drop, click-to-add, floating widgets
- 2026-10-27T02:56:25Z — Editor Components tab icons (lucide badges)
- 2026-10-26T15:32:19Z — Orders → Order details (OrderDetail.dc.html)
- 2026-10-26T15:08:38Z — Orders list demo data
- 2026-10-26T08:27:44Z — Auth: Two-step verification (verify-otp)
- 2026-10-23T15:15:16Z — PR #1993: Editor AI Chat copilot, Dashboard mascot dock, MascotAvatar
- 2026-10-22T11:07:09Z — CMS light/dark theme toggle, status pills
- 2026-10-22T10:37:13Z — Help Center (Overview, Q&A, Module guides)
- 2026-10-22T10:24:29Z — Auth: "Sign in" goes to Onboarding (user-approved)
- 2026-10-22T09:52:12Z — Settings, Discounts, Products AI drafts, ProductForm, CMS Products/Orders/Blog lists, Dashboard home revamp, Editor drawer + block selection, CMS shell, Contact Leads, responsive shell
- 2026-10-22T07:04:17Z — Editor SEO panel + Menu panel matched to user screenshots; AI Chat "Start over" removed
- 2026-10-22T04:37:34Z — Landing nav, Auth, Onboarding welcome, AI Builder flow, Editor matched to user screenshots
- 2026-10-21T16:04:49Z — Website content uses code fallback generator; SitePreview ported from src/blocks
- 2026-10-21T15:46:04Z — AI Builder flow (SSE timing, auto-scroll)
- 2026-10-21T15:40:59Z — Onboarding + Template Gallery rebuilt from source
- 2026-10-21T15:34:07Z — Auth rebuilt from source
- 2026-10-21T15:26:56Z — Landing i18n (EN/MY) + English copy
- 2026-10-21T10:21:36Z — rebuilt Auth, Onboarding, Builder, Editor, Dashboard from source
- 2026-10-21T09:58:00Z — initial prototype build
