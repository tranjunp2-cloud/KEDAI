# COS Platform — Architecture (entry point)

> Chi tiết đầy đủ: [`docs/commerce-os/`](docs/commerce-os/README.md)
> (architecture · domain-map · api-contracts · provider-runtime · commerce-operations).
> Workflow/FSM chuẩn: [`docs/product/WORKFLOWS.md`](docs/product/WORKFLOWS.md).
> CTO review pack: [`docs/cto/`](docs/cto/README.md).

## Canonical Commerce Core

COS là **modular monolith DDD** (`apps/platform-api`, @cos/api): dữ liệu marketplace là
**evidence**, không phải source of truth. Provider connectors chỉ dịch operation ↔ API sàn
qua anti-corruption boundary; state nghiệp vụ thuộc về các bounded contexts nội bộ.

Current repo snapshot (verified 2026-07-06): 17 module folders under
`apps/platform-api/src/modules`, 96 `@Controller()` classes, 179 Drizzle `pgTable`
exports, 17 contract domain folders, 7 provider lifecycle adapters, 4 live provider
executors, and 57 live executor operation bindings.

## Source-of-truth matrix (@cos)

| Concern | Source of truth (context) | Evidence/projection |
|---|---|---|
| Product identity & facts | Products (revisions → resolved values → fact snapshots) | Marketplace catalog/listing payloads |
| Channel schemas | Channel Schema Registry (classification systems/bindings) | Amazon product types, Rakuten genres |
| Listing trạng thái | Listings (intents, overrides, readiness, payload snapshots, submissions, sync state) | External refs từ sàn |
| Đơn hàng | Order Lifecycle (ingestion runs, inbox events, canonical orders) | Webhooks (SENS), polling responses |
| Tồn kho | Commerce Ops (items/pools/balances + **append-only movements/ledger**) | FBA = external observed |
| Fulfillment | Fulfillment (allocation runs, jobs, exceptions) + Shipping + Returns | Partner/carrier acknowledgements |
| Kết nối sàn | Integration Control Plane (connector installations, auth grants, external resources, sales channel units) | Provider discovery payloads |
| Media | DAM (assets, folders, collections, renditions) | — |
| Import | Imports (runs → raw records → claims → candidates → change sets) | Mọi nguồn ngoài |

## Bất biến kiến trúc (guard-enforced)

1. Connector **không** chứa business logic; Integration Control Plane sở hữu external execution.
2. Cross-context: **không** DB FK/join giữa bounded contexts — giao tiếp qua ports/application services.
3. Browser contracts: chỉ `@cos/contracts` safe subpaths — không raw/internal/secret fields.
4. Provider runtime 4 mode (fixture/replay/record/live), **fail-closed** mặc định.
5. Tenant isolation 2 lớp: RLS GUC + app-level filter; TypeID PKs; DB naming neutral (không prefix `cos_`).
6. Mutations idempotent + audit; lifecycle qua FSM; outbox cho domain events.
7. Không import code legacy (`apps/server`, `apps/client-portal`, `packages/database`, `packages/core`) vào @cos. `packages/amazon-wizard` vẫn được tenant-portal consume tạm thời.

## Topology

```
tenant-portal (React SPA) ──@cos/contracts──▶ platform-api (@cos/api, Fastify :8100)
                                                 │  17 module folders · 96 controllers · 5 APP_GUARDs
                                                 ├─▶ @cos/database (Drizzle, PostgreSQL, RLS)
                                                 │     179 tables · RLS post-push patches
                                                 └─▶ Provider Runtime
                                                       ├─ amazon-sp-api-client (12 live operation bindings)
                                                       ├─ rakuten-rms-client (12 live operation bindings + SENS)
                                                       ├─ shopee-openapi-client (17 live ops)
                                                       ├─ tiktok-shop-sdk (16 live ops)
                                                       └─ lazada/yahoo/qoo10 (lifecycle adapters, chưa executor)
```

## Folder structure để review nhanh

```text
apps/platform-api/src/        # current backend, modules + shared-kernel + presentation
apps/tenant-portal/src/       # current seller portal, routes/features/shared UI
packages/platform-database/   # Drizzle schema source of truth, migrations, seed, RLS patches
packages/platform-contracts/  # Zod contracts, browser-safe subpaths
packages/ui/                  # shared design system
packages/*client*/            # marketplace SDK/client packages
docs/cto/                     # CTO review pack
docs/commerce-os/             # current backend architecture truth
docs/product/                 # SPEC source of truth
docs/_site/                   # static docs landing page
```

Full navigation guide: [`docs/cto/folder-structure.md`](docs/cto/folder-structure.md).

## Verification model

- Unit/integration specs per module (`pnpm --filter @cos/api test`) — coverage đang mở rộng (#1023).
- Contract tests qua Zod schemas; architecture guards (env access, import boundaries, naming).
- E2E tenant-portal: Playwright fixture-mode + live sandbox smoke lane (#1024).
- Demo smoke + launch readiness CLI: `demo:smoke`, `launch:readiness`.
