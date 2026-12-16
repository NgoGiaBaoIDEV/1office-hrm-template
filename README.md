# Webapp HRM Multi-Page — Tham chiếu 1Office (1HRM)

Hệ thống giao diện Frontend Webapp HRM đa trang bám sát kiến trúc Sitemap & Ma trận Phân quyền RBAC (`1Office - 1HRM`), bao phủ đầy đủ **11 nhóm chức năng (`M00`–`M10`)** và **5 vai trò (`ADM`, `HR`, `MGR`, `EMP`, `DIR`)**.

## Kiến trúc thư mục
- `assets/common.css` — Design system dùng chung (App Shell, KPI Grid, Subnav, Table, Kanban, Org Chart, Drawer, Modal, RBAC Guard)
- `assets/common.js` — Shared Navigation Sidebar, Topbar, Inbox thông báo (`M00-03`), Role Switcher (`localStorage`) & RBAC helpers
- `sitemap.html` — Sơ đồ Sitemap & Ma trận Phân quyền tương tác 5 vai trò

## Danh sách các Page đã hoàn thiện (đầy đủ M00–M10)
1. `login.html` — **M00-01:** Đăng nhập / SSO / 2FA & chọn vai trò nhanh
2. `index.html` — **M00-02:** Trang chủ Dashboard Tổng quan (Widget tùy biến theo 5 Role)
3. `recruitment.html` — **M01:** Tuyển dụng (`M01-01` Định biên, `M01-02` Chiến dịch, `M01-03/04` Kanban CV AI & Chấm phỏng vấn)
4. `employees.html` — **M02:** Thông tin nhân sự (`M02-01/02` Hồ sơ & Hợp đồng, `M02-03` Quyết định nhân sự, `M02-04` Sơ đồ tổ chức)
5. `attendance.html` — **M03:** Quản lý Chấm công (`M03-01` Bảng công, `M03-02` Ca & Phân ca, `M03-03` Đơn từ trực tuyến)
6. `payroll.html` — **M04:** Quản lý Tiền lương (`M04-01` Công thức lương, `M04-02` Bảng lương, `M04-03` Phiếu lương cá nhân)
7. `insurance.html` — **M05:** Kê khai bảo hiểm xã hội điện tử (`IVAN`)
8. `performance.html` — **M06–M08:** Đánh giá định kỳ (`M06`), Hiệu suất KPI (`M07`) & Cây mục tiêu OKR (`M08`)
9. `training.html` — **M09:** Quản lý đào tạo nội bộ (`M09-01`, `M09-02`)
10. `settings.html` — **M10:** Cài đặt hệ thống (`M10-01` RBAC, `M10-02` Tài khoản & 2FA, `M10-03` Workflow duyệt động)
