# COS Platform (Commerce OS): tóm tắt tính năng

> Tổng hợp từ `README.md`, `AGENTS.md` và `docs/cto/features.md`.
> Muốn xem chi tiết hơn: `docs/product/BLUEPRINT.md` và `docs/commerce-os/`.

Đây là một nền tảng **SaaS đa tenant, kết hợp PIM (quản lý thông tin sản phẩm) và bán hàng đa kênh**.
Hệ thống phục vụ seller bán trên nhiều sàn, trọng tâm là thị trường Nhật. Seller quản lý sản phẩm ở
một nơi, đẩy listing lên các sàn và xử lý đơn hàng, tồn kho, giao hàng, hoàn trả trên cùng một hệ thống.

## 1. Quản lý sản phẩm (PIM)

- **Product Core**: lưu một bản gốc duy nhất cho mỗi sản phẩm (thuộc tính, lịch sử chỉnh sửa, mã định
  danh, kết quả kiểm tra), thay vì mỗi sàn giữ một bản riêng.
- **Channel Schemas**: kiểm tra các trường bắt buộc của từng sàn trước khi gửi lên, và không để field
  riêng của sàn lẫn vào dữ liệu sản phẩm gốc.
- **DAM**: quản lý ảnh và media, các phiên bản kích thước (rendition), nơi lưu trữ và upload lên sàn.
- **Imports**: nhập dữ liệu từ file, catalog của sàn hoặc dữ liệu có sẵn. Dữ liệu đi qua các bước
  bản thô → chuẩn hóa → ứng viên → change set, rồi seller duyệt mới áp dụng.

## 2. Listing lên sàn

- Tạo listing intent, tùy chỉnh override theo từng sàn, chụp lại payload (snapshot), kiểm tra listing
  đã sẵn sàng chưa, rồi gửi lên và đồng bộ.
- Luồng xử lý:

```text
Product Core
  → Kiểm tra Channel Schema
  → Kiểm tra quyền (Commerce Entity)
  → Media và rendition (DAM)
  → Listing intent và override
  → Payload snapshot
  → Lệnh tích hợp (Integration command)
  → Gọi API sàn (Provider executor)
```

## 3. Tích hợp sàn

- **Integration Control Plane**: kết nối sàn qua OAuth hoặc credential tĩnh, quản lý quyền truy cập
  (auth grant), secret và cấu trúc tài khoản của từng sàn (marketplace, shop, store), cùng trạng thái
  đồng bộ.
- **Provider Runtime**: gọi API sàn có kiểm soát (policy, circuit breaker, retry). Có các chế độ
  fixture/replay/record/live. **Mặc định chặn mọi thao tác ghi lên sàn thật** (fail-closed).

Luồng kết nối một sàn:

```text
Danh mục sàn (Provider catalog)
  → Bản nháp cài đặt connector
  → OAuth / nhập credential
  → Auth grant và secret reference
  → Tài nguyên bên ngoài và đơn vị kênh bán
  → Domain binding và trạng thái đồng bộ
```

| Sàn | Kết nối | Gọi API thật | Số thao tác API đã nối |
|---|---|---|---:|
| Amazon (SP-API) | ✅ | ✅ | 12 |
| Rakuten RMS | ✅ | ✅ | 12 |
| Shopee | ✅ | ✅ | 17 |
| TikTok Shop | ✅ | ✅ | 16 |
| Lazada | ✅ | ❌ | 0 |
| Yahoo Shopping | ✅ | ❌ | 0 |
| Qoo10 JP | ✅ | ❌ | 0 |

## 4. Vận hành đơn hàng (phần nền móng, giao diện còn đang phát triển)

- **Order Management / Order Lifecycle**: lấy đơn từ sàn qua pull hoặc webhook, lưu vào inbox, rồi dựng
  thành đơn chuẩn. Dữ liệu sàn gửi về chỉ là bằng chứng (evidence), không ghi đè trực tiếp lên trạng
  thái gốc.
- **Commerce Ops**: tồn kho, offer, điểm cung ứng (kho), giữ hàng (reservation), nhập/xuất kho.
- **Fulfillment / Shipping / Returns**: công việc đóng gói, vận đơn, tracking và hoàn trả. Các trạng
  thái này được tách riêng khỏi trạng thái đơn hàng.

```text
Pull đơn / webhook từ sàn
  → Integration evidence
  → Order inbox event
  → Order projection
  → Giữ hàng hoặc nhập/xuất kho
  → Fulfillment / shipping / return
```

## 5. Nền tảng và quản trị

- **Workspaces / Tenant Settings**: quản lý tổ chức, workspace và cấu hình tenant. Đăng nhập dùng
  Better-Auth (có plugin organization). Mỗi request đi qua chuỗi guard API key → Auth → Org → Permission.
- **Security & Compliance, Ops Reliability**: bảo mật, tuân thủ, độ tin cậy vận hành.
- **Đa tenant**: dữ liệu tách theo `organization_id`, có RLS 2 lớp trên PostgreSQL (179 bảng).
- **Tenant Portal** (React): giao diện cho seller, hơn 140 route, hỗ trợ tiếng Anh, Nhật và Việt.

## 6. Kiến trúc tóm tắt

| Thành phần | Công nghệ / vai trò |
|---|---|
| `apps/platform-api` (`@cos/api`) | NestJS 11 + Fastify, DDD modular monolith / hexagonal, 18 thư mục module, 96 controller, port 8100 |
| `apps/tenant-portal` | React 18 + React Router v6 + React Query v5 (Vite), i18n en/ja/vi |
| `packages/platform-database` | Drizzle ORM, nguồn chuẩn của schema (179 bảng, TypeID, RLS 2 lớp) |
| `packages/platform-contracts` | Zod v4 contracts (17 domain) |
| `packages/ui` | Design system `@cos/ui` (khoảng 60 component dựa trên Radix) |
| `packages/*-client`, `*-sdk` | SDK/client cho Amazon, Rakuten, Shopee, TikTok Shop; `marketplace-sdk-core` dùng chung transport/retry/rate-limit |

Các module backend (`apps/platform-api/src/modules`): channel-schemas, commerce-entities, commerce-ops,
dam, fulfillment, imports, integration, listings, ops-reliability, order-lifecycle, order-management,
platform-runtime, products, returns, security-compliance, shipping, tenant-settings, workspaces.

## 7. Mức độ hoàn thiện

| Mức | Ví dụ |
|---|---|
| Nền móng đã sẵn sàng cho production | Product Core, Integration Control Plane, Listings |
| Gọi được sàn thật nhưng đang khóa ghi | Amazon, Rakuten, Shopee, TikTok |
| Đang pilot | Worker cron, đồng bộ định kỳ, tự động pull và import |
| Chưa làm | Admin portal (`apps/admin-portal` chưa được tạo), gọi API thật cho Lazada, Yahoo, Qoo10 |

## 8. Rủi ro sản phẩm cần lưu ý

- Nếu bỏ qua khóa ghi lên sàn, tenant có thể làm hỏng dữ liệu thật trên marketplace. Phải giữ mặc định fail-closed.
- Nếu Product Core nhận field riêng của sàn làm cột chuẩn, việc mở rộng sang nhiều sàn sẽ ngày càng khó.
- Nếu import tự tạo listing nháp, seller sẽ bị rác listing. Dữ liệu nhập phải qua bước duyệt candidate/change set trước.
- Nếu giao diện đơn hàng/fulfillment hứa nhiều hơn những gì state machine backend làm được, đội support sẽ bị kẹt khi có sự cố thật.
