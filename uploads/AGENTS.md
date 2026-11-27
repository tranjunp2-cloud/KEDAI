# AGENTS.md (The Constitution)

> **CRITICAL AI DIRECTIVE:** You are operating in an AI-first workspace powered by the Official Knowledge Graph MCP (`@modelcontextprotocol/server-memory`). 
> **NEVER** create, update, or ask for `.md` files for session handoffs, sprint status, or task tracking (e.g., `handoffs.md`). 
> **ALWAYS** manage dynamic context using Knowledge Graph tools (Entities, Relations, and Observations).

## 1. AI Memory & Context Workflow (Knowledge Graph)

This is the strict lifecycle for every session or task you perform:

1. **INITIALIZE (Search):** At the start of any task, use the `read_graph` tool to search for relevant entities (e.g., `PIM_Domain`, `Amazon_SP_API`, `Auth_Service`) to understand the current architecture, recent observations, and bug states.
2. **EXECUTE (Code):** Follow the static rules in this file and the `docs/standards/` directory. Think → Simplify → Surgical → Goal-Driven. Maintain Hexagonal Architecture and Domain-Driven Design strictness.
3. **HANDOFF (Store):** Before concluding your response or finishing a major feature, you MUST update the Knowledge Graph to reflect your work. Use `create_entities`, `create_relations`, and `add_observations` to save:
   - **Entities:** New modules, features, or tickets.
   - **Relations:** How new entities interact with existing ones (e.g., `[TikTok_Sync_Feature] -> depends_on -> [Core_Database]`).
   - **Observations:** What was just accomplished, architectural decisions made, or known bugs to fix next session.

## 2. Mandatory GitFlow & Execution

ALL code changes must follow this strictly to protect the `develop` branch:
1. Always create a new branch from `main` before coding: `git checkout -b <type>/<issue>-<desc>`
2. Make small, focused commits using the format: `<type>(<scope>)[task:<ticket>]: <subject>`
3. Run verification before PR: Ensure lint, type-checks, and tests pass.
4. Push and create a Pull Request (PR) for review. **NEVER commit directly to develop.**

### Pull Request Standard

- Treat [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) as the sole source of truth for every PR body.
- Use the title format `<type>(<scope>): [<task-id>] <short imperative summary>`. The commit subject format remains independent.
- Read and render the template before creating or editing a PR. Retain every required heading, replace every `REQUIRED` placeholder, and put the work-item URL and GitHub issue at the top.
- Mark a checkbox `[x]` only when the PR contains verifiable evidence. Use `[ ]` for incomplete work and `N/A - <reason>` only when an item does not apply.
- Use `gh pr create --template .github/PULL_REQUEST_TEMPLATE.md` for an interactive draft, or provide a fully rendered body with `--body-file` for a non-interactive agent run. Do not use commit messages as a replacement for the template.
- After creation or edit, verify the title, body, target branch, labels and requested reviewers with `gh pr view`. Do not claim unavailable CI, visual-regression, release, browser, device or assistive-technology coverage.

## 3. Project Overview

**COS Platform (Commerce OS)** is a multi-tenant SaaS platform (PIM + OmniChannel Commerce) targeting the Japanese market with deep Amazon SP-API + Rakuten RMS integration. Built as a **DDD Modular Monolith** (hexagonal, bounded contexts) on NestJS/Fastify.

> **SPEC-DRIVEN:** product/UI/workflow specs live in `docs/product/` (BLUEPRINT, WIREFRAMES, WORKFLOWS). Every issue/PR must reference its SPEC section; if implementation diverges, update the SPEC in the same PR.

## 4. Monorepo Structure (pnpm + Turborepo)

**Current (@cos — develop here):**
- `apps/platform-api` — `@cos/api`, NestJS 11 backend on Fastify (port 8100), 16 domain modules, 96 controllers, 4 APP_GUARDs.
- `apps/tenant-portal` — `@cos/tenant-portal`, React 18 + React Router v6 + React Query v5 (Vite), ~50 routes, i18n en/ja/vi.
- `apps/admin-portal` — **chưa scaffold** (tham chiếu trong docs nhưng chưa tạo).
- `packages/platform-database` — `@cos/database`, Drizzle ORM (**source of truth** schema, 179 tables, TypeID, RLS 2 lớp).
- `packages/platform-contracts` — `@cos/contracts`, Zod v4 contracts (17 domains); browser uses safe subpaths only.
- `packages/marketplace-sdk-core` — `@cos/marketplace-sdk-core`, shared transport/retry/rate-limit/fixture.
- `packages/amazon-sp-api-client` — `@cos/amazon-sp-api-client`, Amazon SP-API (10 live ops).
- `packages/rakuten-rms-client` — `@cos/rakuten-rms-client`, Rakuten RMS (8 live ops + SENS).
- `packages/shopee-openapi-client` — `@cos/shopee-openapi-client`, Shopee OpenAPI (12+ API clients).
- `packages/marketplace-tiktok-shop` — `@cos/marketplace-tiktok-shop`, TikTok Shop connector.
- `packages/tiktok-shop-sdk` — `@cos/tiktok-shop-sdk`, TikTok Shop SDK wrapper (8 API modules).
- `packages/tiktok-shop-official-sdk` — `@cos/tiktok-shop-official-sdk`, vendored OpenAPI-generated SDK.
- `packages/rakuten-sdk` — `@cos/rakuten-sdk`, Rakuten SDK wrapper (RMS + Ichiba public API).
- `packages/ui` — `@cos/ui` design system (~60 Radix primitives, tenant-portal consumes via design-system bridge only).
- `packages/biome-config` — `@cos/biome-config`, shared Biome configs.
- `packages/typescript-config` — `@cos/typescript-config`, shared tsconfigs.

**Legacy (reference only — NEVER import into @cos production code, no new features):**
`apps/server` (gutted, .env only), `apps/client-portal` (removed), `packages/database` (removed),
`packages/core` (removed), `packages/amazon-wizard` (still present, tenant-portal still consumes for Amazon listing authoring).
Legacy docs: `docs/archive/`.

## 5. Architecture & Key Dependencies

- **Backend:** NestJS 11 on Fastify; DDD bounded contexts; hexagonal; no cross-context DB FKs (ports/application services only); 4 APP_GUARDs (ApiKey→Auth→Org→Permissions); 96 controllers across 16 modules; 4 live executors (Amazon/Rakuten/Shopee/TikTok), 23 provider operations.
- **Provider Runtime:** fixture/replay/record/live modes, fail-closed default; connectors never own business logic.
- **Frontend:** React 18; mutations are guarded (confirm + disabled-reasons); i18n en/ja/vi.
- **Database:** PostgreSQL + Drizzle; multi-tenancy `organization_id` + RLS (2 layers, 171 tenant tables + 8 global); neutral physical naming (no `cos_` prefixes); schema-first (`platform-db:push` in dev); 179 tables, ~165 TypeID prefixes.
- **Auth:** Better-Auth (organization plugin). **Validation:** Zod v4. **Async Context:** nestjs-cls.

*Architectural rules & maps:* `ARCHITECTURE.md` → `docs/commerce-os/` · invariants: `docs/product/BLUEPRINT.md §4`.

## 6. Code Style & Conventions

- **Formatter/Linter:** Biome (tabs, 120-char line width).
- **TypeScript:** Strict mode — NO `any`.
- **Commit format:** `<type>(<scope>)[task:<ticket>]: <subject>`.
- **Logging:** Pino.
- Do NOT modify static documentation files (`docs/` or `docs/standards/`) without explicit user confirmation.

## 7. Security Rules

- NEVER commit secrets or credentials.
- ALWAYS use environment variables for sensitive configuration.
- Preserve tenant isolation and `organizationId` scoping strictly.
- Read `docs/standards/security.md` for deep security guidelines.

## 8. Common Commands
```bash
pnpm install
pnpm dev                    # Start all apps in dev mode (turbo)
pnpm build                  # Build all packages
pnpm lint:fix               # Lint and auto-fix with Biome
pnpm format                 # Format all packages
pnpm check-types            # TypeScript type checking

# Apps (current @cos stack)
pnpm --filter @cos/api dev              # Platform API (watch, :8100)
pnpm dev:tenant                         # Tenant portal (Vite)

# Testing
pnpm --filter @cos/api test
pnpm --filter @cos/tenant-portal test
pnpm --filter @cos/database test        # + test:integration

# Database (@cos/database — schema-first)
pnpm platform-db:push                   # Push schema (dev) + post-push patches
pnpm platform-db:seed                   # Seed demo tenant (prime-ehub)
pnpm platform-db:studio                 # Drizzle Studio
```
