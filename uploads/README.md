# COS Platform (Commerce OS)

Multi-tenant SaaS **PIM + OmniChannel Commerce** cho seller bán hàng đa sàn (trọng tâm thị
trường Nhật): quản lý sản phẩm tập trung, list/đồng bộ lên Amazon · Rakuten (+ Shopee/TikTok/
Lazada sắp tới), vận hành đơn hàng – tồn kho – fulfillment – hoàn trả trên một hệ thống.

> 📖 **Kim chỉ nam:** [`docs/INDEX.md`](docs/INDEX.md) → [Product Blueprint](docs/product/BLUEPRINT.md) ·
> [Wireframes/UI SPEC](docs/product/WIREFRAMES.md) · [Workflows](docs/product/WORKFLOWS.md) ·
> Kiến trúc backend: [`docs/commerce-os/`](docs/commerce-os/README.md) ·
> CTO review pack: [`docs/cto/`](docs/cto/README.md)

## CTO snapshot (2026-07-06)

| Hạng mục | Hiện tại |
|---|---:|
| Runtime apps | 2 (`apps/platform-api`, `apps/tenant-portal`) |
| Platform API module folders | 17 under `apps/platform-api/src/modules` |
| Nest controller classes | 96 `@Controller()` classes |
| Contract domains | 17 under `packages/platform-contracts/src` |
| Database tables | 179 Drizzle `pgTable` exports |
| Provider setup adapters | 7 providers |
| Live provider executors | 4 providers |
| Live executor operation bindings | 57 operations |

Đọc nhanh để review với CTO: [architecture](docs/cto/architecture.md),
[infrastructure](docs/cto/infrastructure.md), [features](docs/cto/features.md),
[design patterns](docs/cto/design-patterns.md), [folder structure](docs/cto/folder-structure.md),
[scaling plan](docs/cto/scaling-plan.md), [maintenance plan](docs/cto/maintenance-plan.md).

## Monorepo (pnpm workspaces + Turborepo)

### Hệ hiện hành (@cos — Commerce OS)

| Package | Tên | Vai trò |
|---|---|---|
| `apps/platform-api` | `@cos/api` | Backend NestJS 11 trên Fastify (DDD modular monolith, hexagonal, 17 module folders, 96 controller classes, 5 APP_GUARDs) — port 8100 |
| `apps/tenant-portal` | `@cos/tenant-portal` | Seller portal React 18 + React Router v6 + React Query v5 (Vite) — 140+ route/path patterns, i18n en/ja/vi |
| `packages/platform-database` | `@cos/database` | Drizzle ORM — **source of truth** schema (179 bảng, TypeID, RLS 2 lớp) |
| `packages/platform-contracts` | `@cos/contracts` | Zod v4 contracts (17 domains); browser chỉ dùng safe subpaths |
| `packages/marketplace-sdk-core` | `@cos/marketplace-sdk-core` | Transport/retry/rate-limit/fixture chung cho connectors |
| `packages/amazon-sp-api-client` | `@cos/amazon-sp-api-client` | Amazon SP-API clients; `@cos/api` executor wires 12 live operation bindings |
| `packages/rakuten-rms-client` | `@cos/rakuten-rms-client` | Rakuten RMS clients; `@cos/api` executor wires 12 live operation bindings |
| `packages/shopee-openapi-client` | `@cos/shopee-openapi-client` | Shopee OpenAPI client; `@cos/api` executor wires 17 live operation bindings |
| `packages/marketplace-tiktok-shop` | `@cos/marketplace-tiktok-shop` | TikTok Shop connector package for listing/order/inventory/fulfillment/returns surfaces |
| `packages/tiktok-shop-sdk` | `@cos/tiktok-shop-sdk` | TikTok Shop SDK wrapper (8 API modules + official SDK adapter) |
| `packages/tiktok-shop-official-sdk` | `@cos/tiktok-shop-official-sdk` | TikTok Shop official SDK (OpenAPI-generated, vendored) |
| `packages/rakuten-sdk` | `@cos/rakuten-sdk` | Rakuten SDK wrapper (re-export RMS client + Ichiba public API) |
| `packages/ui` | `@cos/ui` | Design system (~60 Radix primitives + workspace components, i18n en/ja/vi) |
| `packages/biome-config` | `@cos/biome-config` | Shared Biome configs (base, nextjs, reactjs, nestjs) |
| `packages/typescript-config` | `@cos/typescript-config` | Shared tsconfigs (base, internal, nestjs, nextjs, reactjs) |

> **Live executors** (provider runtime): Amazon, Rakuten, Shopee, TikTok (4 providers, 57 live
> operation bindings).
### Chưa tạo

`apps/admin-portal` — được tham chiếu trong docs nhưng chưa scaffold.

### Legacy (chỉ tham khảo — KHÔNG phát triển tiếp, sẽ gỡ bỏ)

| Package | Trạng thái |
|---|---|
| `apps/server` (@cos/server) | 🗑️ Đã dọn (chỉ còn `.env`) |
| `apps/client-portal` | 🗑️ Đã remove |
| `packages/database` (@cos/database) | 🗑️ Đã remove (thay bằng `@cos/database`) |
| `packages/core` | 🗑️ Đã remove |
| `packages/amazon-wizard` (@cos/amazon-wizard) | ⚠️ Vẫn còn (97 files) — tenant-portal vẫn consume cho Amazon listing authoring |

Cấm import code legacy vào @cos production. Docs cũ: [`docs/archive/`](docs/archive/README.md).

## Lệnh thường dùng

```bash
pnpm install
pnpm dev:tenant                        # Tenant portal (Vite)
pnpm --filter @cos/api dev             # Platform API (watch) — http://localhost:8100
pnpm build / pnpm lint / pnpm check-types

# Test
pnpm --filter @cos/api test
pnpm --filter @cos/tenant-portal test
pnpm --filter @cos/database test       # (+ test:integration)

# Database (@cos/database — schema-first, 179 bảng)
pnpm platform-db:push                  # Push schema (dev) + post-push patches (RLS, roles)
pnpm platform-db:studio                # Drizzle Studio
pnpm platform-db:seed                  # Seed demo data (tenant prime-ehub, 2 profiles: core + bod-demo)

# Khác
pnpm --filter @cos/api demo:smoke      # Demo smoke pack
pnpm --filter @cos/api launch:readiness
```

## Quy trình đóng góp (bắt buộc)

GitFlow: `gh issue` → branch `<type>/<issue>-<desc>` → commit
`<type>(<scope>)[task:#N]: <subject>` → PR `Closes #N` → lint/types/tests xanh → squash merge.
Chi tiết: [`docs/CONTRIBUTE.md`](docs/CONTRIBUTE.md). **Spec-driven:** issue/PR tham chiếu
SPEC (`docs/product/*`); làm lệch SPEC phải cập nhật SPEC cùng PR. Plans động → Memory MCP KG.

## Code style

Biome (tabs, 120 cols) · TypeScript strict (no `any`) · Zod v4 · Pino · commit theo
Conventional + `[task:#N]`.
