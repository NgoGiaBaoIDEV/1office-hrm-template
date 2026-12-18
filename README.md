# Webapp HRM Multi-Page — Tham chiếu 1Office (1HRM)

Hệ thống giao diện Frontend Webapp HRM đa trang bám sát kiến trúc Sitemap & Ma trận Phân quyền RBAC (`1Office - 1HRM`), bao phủ đầy đủ **11 nhóm chức năng (`M00`–`M10`)** và **5 vai trò (`ADM`, `HR`, `MGR`, `EMP`, `DIR`)**.

## Kiến trúc & Điểm nổi bật
- `assets/store.js` — **Single Source of Truth** lưu dữ liệu bền vững qua `localStorage` và liên thông thật giữa các module:
  - **M01 Tuyển dụng → M02 Hồ sơ → M05 Bảo hiểm (`FLOW-1`):** Chuyển ứng viên trúng tuyển tự động tạo hồ sơ nhân viên & hồ sơ báo tăng BHXH.
  - **M03 Đơn từ & Công → M04 Tiền lương (`FLOW-2`):** Duyệt đơn OT tự động cộng giờ OT và tiền thực lĩnh vào Bảng lương & Phiếu lương cá nhân (hỗ trợ tùy chỉnh đơn giá OT tại `M04-01` & in/xuất PDF Phiếu lương `M04-03`).
  - **M06/07 Đánh giá & KPI → M04 Thưởng & M09 Đào tạo (`FLOW-3`):** Chấm KPI `9.0` hoặc Đánh giá `Loại A` tự động cộng thưởng hiệu suất sang Bảng lương `M04`, và cho phép lập kế hoạch đào tạo chuyển thẳng sang `M09`.
  - **M00-02 Dashboard & M00-03 Inbox:** Tự động tính lại số liệu theo thời gian thực theo 5 vai trò.
  - **M03 ADM & M10 Audit Log:** Admin (`ADM`) bật/tắt Rule thiết bị FaceID/GPS tại `M03`; mọi thao tác đều ghi nhận vào `M10 Audit Log` và hỗ trợ **Xuất CSV (`UTF-8 BOM`)** trên đầy đủ các phân hệ (`M01`–`M10`).
- `assets/common.css` — Design system dùng chung + Responsive Mobile Drawer Sidebar (`< 900px`), tối ưu bảng trên mobile (`< 680px`) & `@media print` cho Phiếu lương.
- `assets/common.js` — Shared Navigation Sidebar, Topbar, Inbox thông báo (`M00-03`), Role Switcher, xuất CSV (`UTF-8 BOM`) & nút **Khôi phục dữ liệu mẫu**.
- `sitemap.html` — Sơ đồ Sitemap & Ma trận Phân quyền tương tác 5 vai trò.

## Danh sách các Page đã hoàn thiện (đầy đủ M00–M10)
1. `login.html` — **M00-01:** Đăng nhập / SSO / 2FA & chọn vai trò nhanh
2. `index.html` — **M00-02:** Trang chủ Dashboard Tổng quan (số liệu live theo 5 Role)
3. `recruitment.html` — **M01:** Tuyển dụng (`M01-01` Định biên, `M01-02` Tạo/bật tắt Chiến dịch, `M01-03/04` Kanban CV AI & Chấm phỏng vấn)
4. `employees.html` — **M02:** Thông tin nhân sự (`M02-01/02` Hồ sơ, Gia hạn HĐ số & Xuất CSV, `M02-03` Quyết định nhân sự, `M02-04` Sơ đồ tổ chức)
5. `attendance.html` — **M03:** Quản lý Chấm công (`M03-01` Bảng công, `M03-02` Phân ca trực tiếp, `M03-03` Đơn từ trực tuyến)
6. `payroll.html` — **M04:** Quản lý Tiền lương (`M04-01` Công thức lương OT động, `M04-02` Bảng lương & Xuất CSV, `M04-03` In/PDF Phiếu lương cá nhân)
7. `insurance.html` — **M05:** Bảo hiểm xã hội (`M05-01` Hồ sơ BHXH/BHYT/BHTN & Xuất CSV, `M05-02` Kê khai điện tử `IVAN`)
8. `performance.html` — **M06–M08:** Đánh giá định kỳ (`M06`), Giao & chấm điểm Hiệu suất KPI (`M07`) & Cây mục tiêu OKR (`M08`)
9. `training.html` — **M09:** Quản lý đào tạo nội bộ (`M09-01` Đề xuất & duyệt khóa học, `M09-02` Học tập & đánh giá khóa học)
10. `settings.html` — **M10:** Cài đặt hệ thống (`M10-01` RBAC, `M10-02` Tài khoản & 2FA, `M10-03` Workflow duyệt động & **Audit Log**)
