window.HRMStore = (function () {
  const STORE_KEY = 'hrm_1office_store_v1';

  const DEFAULT_DATA = {
    requests: [
      { code: 'DON-2612-01', emp: 'Nguyễn Minh Anh', empId: 'NV0102', dept: 'Kỹ thuật', team: true, self: true, type: 'Nghỉ phép năm', time: '16/12/2026 (1.0 ngày)', otHours: 0, reason: 'Giải quyết việc gia đình', status: 'pending', created: '15/12/2026 09:15' },
      { code: 'DON-2612-02', emp: 'Trần Quốc Bảo', empId: 'NV0118', dept: 'Kỹ thuật', team: true, self: false, type: 'Làm thêm giờ (OT)', time: '14/12/2026 (3.5 giờ)', otHours: 3.5, reason: 'Deploy bản vá đồng bộ công - lương', status: 'pending', created: '15/12/2026 08:40' },
      { code: 'DON-2612-03', emp: 'Lê Thu Hương', empId: 'NV0145', dept: 'Kỹ thuật', team: true, self: false, type: 'Giải trình công', time: '12/12/2026 (Ca sáng)', otHours: 0, reason: 'Gặp khách hàng ngoài VP, quên GPS check-in', status: 'approved', created: '12/12/2026 17:20' },
      { code: 'DON-2612-04', emp: 'Nguyễn Minh Anh', empId: 'NV0102', dept: 'Kỹ thuật', team: true, self: true, type: 'Nghỉ bù', time: '11/12/2026 (0.5 ngày)', otHours: 0, reason: 'Nghỉ bù giờ OT cuối tuần', status: 'approved', created: '10/12/2026 14:10' },
      { code: 'DON-2612-05', emp: 'Phạm Hoàng Nam', empId: 'NV0204', dept: 'Kinh doanh', team: false, self: false, type: 'Làm thêm giờ (OT)', time: '15/12/2026 (2.0 giờ)', otHours: 2.0, reason: 'Hỗ trợ chốt hợp đồng cuối quý', status: 'pending', created: '15/12/2026 10:05' },
      { code: 'DON-2612-06', emp: 'Vũ Ngọc Linh', empId: 'NV0311', dept: 'Nhân sự', team: false, self: false, type: 'Nghỉ phép năm', time: '09/12/2026 (0.5 ngày)', otHours: 0, reason: 'Khám sức khỏe định kỳ', status: 'rejected', created: '08/12/2026 16:30' }
    ],
    timesheets: [
      { id: 'NV0102', emp: 'Nguyễn Minh Anh', dept: 'Kỹ thuật', team: true, self: true, method: 'FaceID VP', std: 22, actual: 21.5, baseOt: 2.0, late: 0 },
      { id: 'NV0118', emp: 'Trần Quốc Bảo', dept: 'Kỹ thuật', team: true, self: false, method: 'FaceID VP', std: 22, actual: 22.0, baseOt: 2.0, late: 0 },
      { id: 'NV0145', emp: 'Lê Thu Hương', dept: 'Kỹ thuật', team: true, self: false, method: 'GPS Mobile', std: 22, actual: 21.0, baseOt: 0, late: 1 },
      { id: 'NV0204', emp: 'Phạm Hoàng Nam', dept: 'Kinh doanh', team: false, self: false, method: 'GPS Mobile', std: 22, actual: 22.0, baseOt: 0, late: 0 }
    ],
    shifts: [
      { code: 'CA-HC', name: 'Ca Hành chính', time: '08:30 – 17:30', dept: 'Khối Văn phòng / Kỹ thuật', status: 'Đang áp dụng' },
      { code: 'CA-L1', name: 'Ca Linh hoạt (Flex)', time: '09:00 – 18:00', dept: 'Kỹ thuật (Dev/QA)', status: 'Đang áp dụng' },
      { code: 'CA-GAY', name: 'Ca Gãy / Xoay ca CSKH', time: '08:00 – 12:00 & 17:00 – 21:00', dept: 'Kinh doanh / CSKH', status: 'Đang áp dụng' }
    ],
    timesheetLocked: false,
    employees: [
      { id: 'NV0102', name: 'Nguyễn Minh Anh', dept: 'Kỹ thuật', title: 'Frontend Developer', email: 'anh.nm@company.vn', phone: '0901 234 567', shift: 'CA-HC', contract: 'HĐ Không xác định thời hạn', expiry: 'Không thời hạn', status: 'active', account: 'Đã kích hoạt', team: true, self: true },
      { id: 'NV0118', name: 'Trần Quốc Bảo', dept: 'Kỹ thuật', title: 'Backend Lead', email: 'bao.tq@company.vn', phone: '0902 345 678', shift: 'CA-HC', contract: 'HĐ 36 tháng (Ký số)', expiry: '15/06/2027', status: 'active', account: 'Đã kích hoạt', team: true, self: false },
      { id: 'NV0145', name: 'Lê Thu Hương', dept: 'Kỹ thuật', title: 'QA Engineer', email: 'huong.lt@company.vn', phone: '0903 456 789', shift: 'CA-HC', contract: 'HĐ 12 tháng', expiry: '28/12/2026', status: 'expiring', account: 'Đã kích hoạt', team: true, self: false },
      { id: 'NV0204', name: 'Phạm Hoàng Nam', dept: 'Kinh doanh', title: 'Trưởng nhóm Sale', email: 'nam.ph@company.vn', phone: '0904 567 890', shift: 'CA-GAY', contract: 'HĐ Không xác định thời hạn', expiry: 'Không thời hạn', status: 'active', account: 'Đã kích hoạt', team: false, self: false },
      { id: 'NV0311', name: 'Vũ Ngọc Linh', dept: 'Nhân sự', title: 'Chuyên viên C&B', email: 'linh.vn@company.vn', phone: '0905 678 901', shift: 'CA-HC', contract: 'HĐ 24 tháng (Ký số)', expiry: '01/08/2027', status: 'active', account: 'Đã kích hoạt', team: false, self: false },
      { id: 'NV0399', name: 'Đỗ Minh Khang', dept: 'Kỹ thuật', title: 'Junior Frontend (Mới)', email: 'khang.dm@company.vn', phone: '0906 789 012', shift: 'CA-L1', contract: 'HĐ Thử việc 2 tháng', expiry: '10/02/2027', status: 'trial', account: 'Chờ kích hoạt', team: true, self: false }
    ],
    decisions: [
      { code: 'QD-2026-18', emp: 'Trần Quốc Bảo', self: false, type: 'Bổ nhiệm', detail: 'Bổ nhiệm Trưởng nhóm Backend (Phòng Kỹ thuật)', date: '01/11/2026', status: 'Đã ký số' },
      { code: 'QD-2026-19', emp: 'Nguyễn Minh Anh', self: true, type: 'Khen thưởng', detail: 'Khen thưởng hoàn thành xuất sắc dự án HRM Q4', date: '10/12/2026', status: 'Đã ký số' },
      { code: 'QD-2026-20', emp: 'Phạm Hoàng Nam', self: false, type: 'Điều chỉnh lương', detail: 'Nâng bậc lương cấp Quản lý Kinh doanh', date: '01/12/2026', status: 'Hiệu lực T12' }
    ],
    candidates: [
      { id: 'UV-01', name: 'Trần Hoàng Long', pos: 'Frontend Developer', dept: 'Kỹ thuật', team: true, score: '92% AI Match', stage: 'cv', pvNote: 'Chưa phỏng vấn', exp: '2.5 năm React/TS', onboarded: false },
      { id: 'UV-02', name: 'Đặng Thảo Vy', pos: 'UI/UX Designer', dept: 'Kỹ thuật', team: true, score: '88% AI Match', stage: 'interview', pvNote: 'Hẹn PV 15:30 hôm nay', exp: '3 năm Figma/Design System', onboarded: false },
      { id: 'UV-03', name: 'Ngô Văn Hùng', pos: 'Backend NodeJS', dept: 'Kỹ thuật', team: true, score: '95% AI Match', stage: 'offer', pvNote: 'Đạt 9/10 chuyên môn', exp: '4 năm NodeJS/SQL', onboarded: false },
      { id: 'UV-04', name: 'Phạm Quỳnh Anh', pos: 'Chuyên viên C&B', dept: 'Nhân sự', team: false, score: '90% AI Match', stage: 'interview', pvNote: 'Chờ HR đánh giá', exp: '3 năm Payroll/IVAN', onboarded: false },
      { id: 'UV-05', name: 'Lê Minh Tuấn', pos: 'Account Executive', dept: 'Kinh doanh', team: false, score: '86% AI Match', stage: 'cv', pvNote: 'Mới nhận CV', exp: '2 năm B2B SaaS', onboarded: false },
      { id: 'UV-06', name: 'Đỗ Minh Khang', pos: 'Junior Frontend', dept: 'Kỹ thuật', team: true, score: 'Đạt vòng cuối', stage: 'hired', pvNote: 'Đã chuyển sang Core HR (NV0399)', exp: '1.5 năm Frontend', onboarded: true }
    ],
    requisitions: [
      { code: 'DX-2612-01', pos: 'Senior Backend NodeJS', dept: 'Kỹ thuật', team: true, qty: 2, budget: '30–40 triệu', status: 'pending' },
      { code: 'DX-2612-02', pos: 'Frontend Developer (React)', dept: 'Kỹ thuật', team: true, qty: 2, budget: '18–25 triệu', status: 'approved' },
      { code: 'DX-2612-03', pos: 'Chuyên viên C&B', dept: 'Nhân sự', team: false, qty: 1, budget: '15–20 triệu', status: 'approved' }
    ],
    campaigns: [
      { code: 'CD-Q4-01', name: 'Tuyển dụng Khối Công nghệ Q4/2026', channel: 'TopCV, LinkedIn, ITviec', applicants: 124, status: 'Đang chạy' },
      { code: 'CD-Q4-02', name: 'Tuyển thực tập sinh Frontend (TTS_FE)', channel: 'Website Công ty, Đại học', applicants: 68, status: 'Đang chạy' }
    ],
    payrollRows: [
      { id: 'NV0102', name: 'Nguyễn Minh Anh', dept: 'Kỹ thuật', baseSalary: 15000000, allowance: 2500000, kpiBonus: 3200000, baseOtPay: 1800000, bhxh: 2205000, tax: 2265000 },
      { id: 'NV0118', name: 'Trần Quốc Bảo', dept: 'Kỹ thuật', baseSalary: 25000000, allowance: 3500000, kpiBonus: 4000000, baseOtPay: 1500000, bhxh: 3150000, tax: 3100000 },
      { id: 'NV0145', name: 'Lê Thu Hương', dept: 'Kỹ thuật', baseSalary: 14000000, allowance: 2000000, kpiBonus: 2500000, baseOtPay: 0, bhxh: 1470000, tax: 1480000 },
      { id: 'NV0204', name: 'Phạm Hoàng Nam', dept: 'Kinh doanh', baseSalary: 20000000, allowance: 3000000, kpiBonus: 6000000, baseOtPay: 0, bhxh: 2100000, tax: 3000000 }
    ],
    salaryReleased: false,
    dirApproved: false,
    bhRecords: [
      { id: 'BH-01', emp: 'Nguyễn Minh Anh', empId: 'NV0102', self: true, bhxhNo: '7915024811', baseSalary: '15.000.000 đ', empRate: '10.5% (1.575.000 đ)', status: 'Đang tham gia' },
      { id: 'BH-02', emp: 'Trần Quốc Bảo', empId: 'NV0118', self: false, bhxhNo: '7914088210', baseSalary: '20.000.000 đ', empRate: '10.5% (2.100.000 đ)', status: 'Đang tham gia' },
      { id: 'BH-03', emp: 'Đỗ Minh Khang', empId: 'NV0399', self: false, bhxhNo: 'Chờ cấp số', baseSalary: '10.000.000 đ', empRate: 'Báo tăng T12', status: 'Chờ nộp IVAN' }
    ],
    kpis: [
      { code: 'KPI-01', owner: 'Nguyễn Minh Anh', dept: 'Kỹ thuật', team: true, self: true, metric: 'Hoàn thành các màn hình Webapp HRM đúng hạn', weight: '40%', progress: 85, score: 'Chờ chấm' },
      { code: 'KPI-02', owner: 'Nguyễn Minh Anh', dept: 'Kỹ thuật', team: true, self: true, metric: 'Chất lượng code & tỷ lệ bug < 2%', weight: '30%', progress: 90, score: 'Chờ chấm' },
      { code: 'KPI-03', owner: 'Trần Quốc Bảo', dept: 'Kỹ thuật', team: true, self: false, metric: 'Tối ưu API đồng bộ Công -> Lương (< 200ms)', weight: '50%', progress: 92, score: '9.2 / 10' },
      { code: 'KPI-04', owner: 'Phạm Hoàng Nam', dept: 'Kinh doanh', team: false, self: false, metric: 'Doanh số hợp đồng mới Quý 4/2026', weight: '60%', progress: 78, score: '8.0 / 10' }
    ],
    appraisals: [
      { id: 'DG-01', emp: 'Nguyễn Minh Anh', dept: 'Kỹ thuật', team: true, self: true, cycle: 'Đánh giá cuối năm 2026', selfScore: '8.8 / 10', mgrScore: 'Chờ quản lý chấm', rank: 'Đang xét' },
      { id: 'DG-02', emp: 'Trần Quốc Bảo', dept: 'Kỹ thuật', team: true, self: false, cycle: 'Đánh giá cuối năm 2026', selfScore: '9.0 / 10', mgrScore: '9.3 / 10', rank: 'Loại A (Xuất sắc)' },
      { id: 'DG-03', emp: 'Lê Thu Hương', dept: 'Kỹ thuật', team: true, self: false, cycle: 'Đánh giá cuối năm 2026', selfScore: '8.4 / 10', mgrScore: '8.6 / 10', rank: 'Loại B+ (Tốt)' }
    ],
    okrs: [
      { id: 'OKR-DIR', level: 'Công ty · DIR', title: 'Tăng hiệu suất vận hành nhân sự lên 30% qua số hóa 1HRM', progress: 84 },
      { id: 'OKR-MGR', level: 'Phòng Kỹ thuật · MGR', title: 'Hoàn thiện 100% module Webapp HRM đúng chuẩn UI/RBAC', progress: 88 },
      { id: 'OKR-EMP', level: 'Cá nhân · EMP', title: 'Thiết kế Sitemap & xây dựng đa trang HRM Responsive', progress: 90 }
    ],
    courses: [
      { id: 'TRN-01', title: 'Kiến trúc Frontend & React Best Practices', trainer: 'Trần Quốc Bảo', date: '18/12/2026', dept: 'Kỹ thuật', progress: 65, status: 'Đang diễn ra' },
      { id: 'TRN-02', title: 'Bảo mật dữ liệu nhân sự & Tuân thủ RBAC', trainer: 'Phòng An toàn TT', date: '22/12/2026', dept: 'Toàn công ty', progress: 100, status: 'Hoàn thành' },
      { id: 'TRN-03', title: 'Kỹ năng quản lý đội ngũ & Đánh giá KPI', trainer: 'Học viện Quản trị', date: '28/12/2026', dept: 'Quản lý', progress: 0, status: 'Sắp mở lớp' }
    ],
    workflows: [
      { code: 'WF-01', name: 'Phê duyệt Đơn nghỉ phép & OT (M03-03)', flow: 'Nhân viên (EMP) → Quản lý trực tiếp (MGR) → Đồng bộ HR (M03-01)', enabled: true },
      { code: 'WF-02', name: 'Phê duyệt Định biên tuyển dụng (M01-01)', flow: 'Quản lý (MGR) → Nhân sự (HR) → Ban Lãnh đạo (DIR)', enabled: true },
      { code: 'WF-03', name: 'Chốt & Chi trả Bảng lương tháng (M04-02)', flow: 'HR/C&B tính lương → Ban Lãnh đạo (DIR) duyệt chi → Phát hành phiếu lương', enabled: true },
      { code: 'WF-04', name: 'Ký số Hợp đồng lao động (M02-02)', flow: 'HR soạn thảo → Ban Lãnh đạo ký số → Nhân viên xác nhận', enabled: false }
    ],
    secSettings: [
      { key: '2FA', title: 'Xác thực 2 lớp (2FA / OTP) bắt buộc', desc: 'Áp dụng cho nhóm HR, Lãnh đạo và Admin khi đăng nhập ngoài mạng VP', enabled: true },
      { key: 'SSO', title: 'Đăng nhập một lần (SSO Google Workspace / Azure)', desc: 'Cho phép nhân viên đăng nhập 1HRM bằng email doanh nghiệp', enabled: true },
      { key: 'AUDIT', title: 'Ghi nhật ký truy cập & thay đổi phân quyền', desc: 'Lưu vết toàn bộ thao tác chỉnh sửa bảng lương & Nhóm người dùng', enabled: true }
    ],
    otRate: 300000,
    attendanceRules: [
      { code: 'FACEID-VP', name: 'Máy chấm công FaceID Văn phòng (Tầng 3 & 5)', zone: 'IP 192.168.10.0/24 · Camera AI', enabled: true },
      { code: 'GPS-MOBILE', name: 'Chấm công GPS 1Office Mobile App', zone: 'Bán kính ≤ 150m quanh trụ sở', enabled: true },
      { code: 'WIFI-CHECK', name: 'Xác thực WiFi nội bộ doanh nghiệp', zone: 'SSID: 1Office-Staff', enabled: true },
      { code: 'GRACE-15M', name: 'Ngưỡng đi muộn cho phép (Grace Time)', zone: 'Tính đi muộn sau 08:45 sáng', enabled: false }
    ],
    auditLogs: [
      { time: '18/12/2026 08:30', role: 'ADM', module: 'M10-01', action: 'Khởi tạo cấu hình 5 Nhóm người dùng RBAC & 2FA/SSO' },
      { time: '18/12/2026 09:00', role: 'HR', module: 'M03-01', action: 'Đồng bộ dữ liệu máy chấm công FaceID & GPS tháng 12' }
    ]
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function get() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) {
        const init = cloneDefault();
        localStorage.setItem(STORE_KEY, JSON.stringify(init));
        return init;
      }
      const parsed = JSON.parse(raw);
      return Object.assign(cloneDefault(), parsed);
    } catch (e) {
      return cloneDefault();
    }
  }

  function save(data) {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
    return data;
  }

  function update(fn) {
    const data = get();
    fn(data);
    return save(data);
  }

  function reset() {
    const fresh = cloneDefault();
    save(fresh);
    return fresh;
  }

  function getApprovedOtForEmp(data, empId) {
    return data.requests
      .filter(r => r.empId === empId && r.status === 'approved' && r.otHours > 0)
      .reduce((sum, r) => sum + Number(r.otHours || 0), 0);
  }

  function nowStr() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function appendLog(data, role, moduleCode, action) {
    if (!Array.isArray(data.auditLogs)) data.auditLogs = [];
    data.auditLogs.unshift({ time: nowStr(), role, module: moduleCode, action });
    if (data.auditLogs.length > 40) data.auditLogs.length = 40;
  }

  function logAction(role, moduleCode, action) {
    return update(data => appendLog(data, role, moduleCode, action));
  }

  function hireCandidate(data, candId) {
    const c = data.candidates.find(x => x.id === candId);
    if (!c) return null;
    c.stage = 'hired';
    if (c.onboarded) return null;
    c.onboarded = true;
    const newId = `NV0${400 + data.employees.length}`;
    const slug = c.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '');
    c.pvNote = `Đã chuyển sang Core HR (${newId})`;
    data.employees.unshift({
      id: newId,
      name: c.name,
      dept: c.dept,
      title: c.pos,
      email: `${slug}@company.vn`,
      phone: '0908 111 222',
      shift: 'CA-HC',
      contract: 'HĐ Thử việc 2 tháng',
      expiry: '17/02/2027',
      status: 'trial',
      account: 'Chờ kích hoạt',
      team: c.dept === 'Kỹ thuật',
      self: false
    });
    data.bhRecords.push({
      id: `BH-0${data.bhRecords.length + 1}`,
      emp: c.name,
      empId: newId,
      self: false,
      bhxhNo: 'Chờ cấp số',
      baseSalary: '12.000.000 đ',
      empRate: 'Báo tăng T12',
      status: 'Chờ nộp IVAN'
    });
    appendLog(data, 'HR', 'M01→M02', `Tuyển dụng thành công ${c.name} → Tạo hồ sơ ${newId} & BHXH chờ IVAN`);
    return newId;
  }

  function syncPerfBonus(data, empName, amount, sourceLabel, role) {
    const row = data.payrollRows.find(r => r.name === empName);
    if (!row) return 0;
    row.kpiBonus = Number(row.kpiBonus || 0) + Number(amount || 0);
    appendLog(data, role || 'MGR', 'M06/07→M04', `Xét thưởng ${sourceLabel} cho ${empName}: +${Number(amount).toLocaleString('vi-VN')} đ vào Bảng lương M04`);
    return row.kpiBonus;
  }

  function proposeTrainingFromPerf(data, role, empName, skillTopic, dept) {
    const id = `TRN-0${data.courses.length + 1}`;
    const title = skillTopic || `Bồi dưỡng năng lực chuyên môn — ${empName}`;
    data.courses.unshift({
      id,
      title,
      trainer: 'Mentor Phòng ban (Đề xuất từ M06/07)',
      date: '05/01/2027',
      dept: dept || 'Kỹ thuật',
      progress: 0,
      status: 'Chờ HR duyệt'
    });
    appendLog(data, role || 'MGR', 'M06/07→M09', `Lập kế hoạch đào tạo ${id} (${title}) từ đánh giá hiệu suất`);
    return id;
  }

  return { get, save, update, reset, getApprovedOtForEmp, hireCandidate, syncPerfBonus, proposeTrainingFromPerf, appendLog, logAction };
})();
