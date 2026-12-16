# Webapp HRM Multi-Page — Tham chiếu 1Office (1HRM)

Hệ thống giao diện Frontend Webapp HRM đa trang bám sát kiến trúc Sitemap & Ma trận Phân quyền RBAC (`1Office - 1HRM`).

## Kiến trúc thư mục
- `assets/common.css` — Design system dùng chung (Layout App Shell, KPI Grid, Table, Kanban, Drawer, Modal, RBAC Guard)
- `assets/common.js` — Shared Navigation Sidebar, Topbar, Role Switcher (lưu trạng thái vai trò qua `localStorage`) & RBAC helpers
- `sitemap.html` — Sơ đồ Sitemap & Ma trận Phân quyền tương tác 5 vai trò (`ADM`, `HR`, `MGR`, `EMP`, `DIR`)

## Danh sách các Page đã hoàn thiện (đầy đủ 11 nhóm M00–M10)
1. `dashboard.html` — **M00-02:** Dashboard Tổng quan (Widget tùy biến theo 5 Role)
2. `recruitment.html` — **M01:** Tuyển dụng (Pipeline Ứng viên Kanban ATS & Đề xuất tuyển)
3. `employees.html` — **M02:** Thông tin nhân sự (Hồ sơ gốc, Hợp đồng ký số, Kích hoạt User)
4. `index.html` — **M03-03:** Quản lý Đơn từ & Chấm công trực tuyến (Master Page Template)
5. `payroll.html` — **M04:** Quản lý Tiền lương & Phiếu lương cá nhân (Đồng bộ công → Payroll & Bảo mật thu nhập)
6. `insurance.html` — **M05:** Kê khai bảo hiểm xã hội điện tử (IVAN)
7. `performance.html` — **M06–M08:** Đánh giá nhân sự, Hiệu suất KPI & Mục tiêu OKR
8. `training.html` — **M09:** Quản lý đào tạo nội bộ (L&D)
9. `settings.html` — **M10:** Cài đặt hệ thống & Nhóm người dùng (RBAC)
