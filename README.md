# Webapp HRM Template & Sitemap — Tham chiếu 1Office (1HRM)

Sản phẩm hoàn thiện cho 2 yêu cầu:
1. **Phác thảo Sitemap & Phân quyền RBAC (`sitemap.html`):** Kiến trúc 11 nhóm chức năng (`M00`–`M10` gồm 9 phân hệ chính thức của `1HRM`), 29 màn hình, phân quyền theo 5 vai trò (`ADM`, `HR`, `MGR`, `EMP`, `DIR`).
2. **Page Template (`index.html`):** Trang **`M03-03 · Quản lý Đơn từ trực tuyến`** (`/hrm/attendance/requests`) xây dựng theo cấu trúc **Master Page Template** tái sử dụng cho các màn hình khác, hỗ trợ chuyển đổi trực tiếp 5 vai trò RBAC (`MGR`, `EMP`, `HR`, `DIR`, `ADM`).

## Cấu trúc thư mục deploy
- `index.html` — Page Template tương tác (`M03-03`)
- `sitemap.html` — Sitemap & Ma trận Phân quyền tương tác