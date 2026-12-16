window.HRMApp = (function () {
  const STORAGE_KEY = 'hrm_active_role';
  const VALID_ROLES = ['MGR', 'EMP', 'HR', 'DIR', 'ADM'];

  const NAV_SECTIONS = [
    {
      label: 'M00 · Nền tảng',
      items: [
        { key: 'dashboard', code: 'M00-02', title: 'Dashboard', href: 'index.html', roles: ['ADM', 'HR', 'MGR', 'EMP', 'DIR'] }
      ]
    },
    {
      label: 'Vận hành &amp; Nhân sự',
      items: [
        { key: 'recruitment', code: 'M01', title: 'Tuyển dụng', href: 'recruitment.html', roles: ['HR', 'MGR', 'DIR'] },
        { key: 'employees', code: 'M02', title: 'Thông tin nhân sự', href: 'employees.html', roles: ['ADM', 'HR', 'MGR', 'EMP', 'DIR'] },
        { key: 'requests', code: 'M03', title: 'Chấm công &amp; Đơn từ', href: 'attendance.html', roles: ['ADM', 'HR', 'MGR', 'EMP', 'DIR'], badgeId: 'sidePending' },
        { key: 'payroll', code: 'M04', title: 'Tiền lương', href: 'payroll.html', roles: ['HR', 'EMP', 'DIR'] },
        { key: 'insurance', code: 'M05', title: 'Bảo hiểm IVAN', href: 'insurance.html', roles: ['HR', 'EMP', 'DIR'] }
      ]
    },
    {
      label: 'Phát triển &amp; Hệ thống',
      items: [
        { key: 'performance', code: 'M06-08', title: 'Đánh giá · KPI · OKR', href: 'performance.html', roles: ['HR', 'MGR', 'EMP', 'DIR'] },
        { key: 'training', code: 'M09', title: 'Đào tạo', href: 'training.html', roles: ['HR', 'MGR', 'EMP', 'DIR'] },
        { key: 'settings', code: 'M10', title: 'Cài đặt &amp; RBAC', href: 'settings.html', roles: ['ADM', 'HR'] }
      ]
    }
  ];

  const NOTIFS_BY_ROLE = {
    MGR: [
      { title: '2 đơn từ chờ duyệt (M03-03)', sub: 'Nguyễn Minh Anh (Phép) · Trần Quốc Bảo (OT)', href: 'attendance.html' },
      { title: 'Lịch phỏng vấn lúc 15:30 (M01-04)', sub: 'Ứng viên Frontend · Đặng Thảo Vy', href: 'recruitment.html' },
      { title: 'Kỳ chấm KPI Q4 sắp đóng (M07-02)', sub: 'Còn 2 nhân sự Team chưa chấm điểm', href: 'performance.html' }
    ],
    EMP: [
      { title: 'Phiếu lương T11 đã phát hành (M04-03)', sub: 'Xem chi tiết thu nhập & khấu trừ', href: 'payroll.html' },
      { title: 'Đơn nghỉ phép 16/12 đang chờ duyệt', sub: 'Đã gửi tới Quản lý Phòng Kỹ thuật', href: 'attendance.html' },
      { title: 'Khóa học React nâng cao (M09)', sub: 'Tiến độ 65% · Hạn hoàn thành 25/12', href: 'training.html' }
    ],
    HR: [
      { title: '3 đơn từ tồn cần đối soát (M03-03)', sub: 'Kiểm tra trước khi khóa bảng công M03-01', href: 'attendance.html' },
      { title: '1 hồ sơ BHXH chờ nộp IVAN (M05-02)', sub: 'Báo tăng tháng 12 · Đỗ Minh Khang', href: 'insurance.html' },
      { title: '2 ứng viên vòng Offer (M01-03)', sub: 'Sẵn sàng chuyển sang Hồ sơ M02', href: 'recruitment.html' }
    ],
    DIR: [
      { title: 'Đề xuất bổ sung định biên Q1/2027 (M01-01)', sub: 'Khối Kỹ thuật đề xuất +2 Senior Backend', href: 'recruitment.html' },
      { title: 'Bảng lương tạm tính T12 chờ duyệt chi', sub: 'Tổng quỹ 18,4 tỷ · Khớp ngân sách', href: 'payroll.html' }
    ],
    ADM: [
      { title: '1 tài khoản mới chờ kích hoạt (M10-02)', sub: 'Đỗ Minh Khang · Phòng Kỹ thuật', href: 'employees.html' },
      { title: 'Kiểm tra chính sách 2FA & RBAC (M10-01)', sub: '5 Nhóm người dùng đang hoạt động', href: 'settings.html' }
    ]
  };

  function getRole() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return VALID_ROLES.includes(saved) ? saved : 'MGR';
  }

  function setRole(role) {
    const next = VALID_ROLES.includes(role) ? role : 'MGR';
    localStorage.setItem(STORAGE_KEY, next);
    return next;
  }

  function showToast(msg) {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function renderSidebar(activeKey, activeRole) {
    const sidebar = document.getElementById('appSidebar');
    if (!sidebar) return;

    const sectionsHtml = NAV_SECTIONS.map(sec => {
      const itemsHtml = sec.items.map(item => {
        const hidden = item.roles.includes(activeRole) ? '' : ' hidden-role';
        const active = item.key === activeKey ? ' active' : '';
        const badge = item.badgeId ? `<span class="nav-badge" id="${item.badgeId}">0</span>` : '';
        return `
          <a class="nav-item${active}${hidden}" href="${item.href}" data-roles="${item.roles.join(',')}">
            <span><span class="nav-code">${item.code}</span>${item.title}</span>
            ${badge}
          </a>`;
      }).join('');
      return `<div class="nav-sec">${sec.label}</div>${itemsHtml}`;
    }).join('');

    sidebar.innerHTML = `
      <div class="brand">
        <div class="brand-mark">1H</div>
        <div class="brand-info">
          <strong>1Office · 1HRM</strong>
          <span>Webapp HRM Multi-Page</span>
        </div>
      </div>
      ${sectionsHtml}
      <div class="sidebar-foot">
        <a class="ref-pill" href="sitemap.html">← Xem lại Sitemap &amp; RBAC</a>
        <a class="ref-pill" href="login.html" style="background:rgba(242,92,5,0.2);color:#FDBA74;">M00-01 · Đăng nhập / Đổi TK</a>
      </div>
    `;
  }

  function renderNotifList(role) {
    const list = NOTIFS_BY_ROLE[role] || [];
    const cnt = document.getElementById('notifCount');
    const body = document.getElementById('notifList');
    if (cnt) cnt.textContent = list.length;
    if (body) {
      body.innerHTML = list.map(n => `
        <a class="notif-item" href="${n.href}">
          <strong>${n.title}</strong>
          <small>${n.sub}</small>
        </a>`).join('');
    }
  }

  function renderTopbar(breadcrumb, activeRole, onRoleChange) {
    const topbar = document.getElementById('appTopbar');
    if (!topbar) return;

    topbar.innerHTML = `
      <div class="crumb">
        <code>1HRM</code> / ${breadcrumb}
      </div>
      <div class="topbar-right">
        <div class="notif-wrap">
          <button class="notif-btn" id="notifBtn" type="button">
            <span>Inbox duyệt (M00-03)</span>
            <span class="notif-count" id="notifCount">0</span>
          </button>
          <div class="notif-panel" id="notifPanel">
            <div class="notif-head"><span>Thông báo &amp; Việc cần làm</span><span>M00-03</span></div>
            <div class="notif-list" id="notifList"></div>
          </div>
        </div>
        <div class="role-box">
          <label for="roleSelect">Vai trò:</label>
          <select id="roleSelect">
            <option value="MGR">MGR · Quản lý trực tiếp (Team)</option>
            <option value="EMP">EMP · Nhân viên (ESS - Self)</option>
            <option value="HR">HR · Nhân sự &amp; C&amp;B (All)</option>
            <option value="DIR">DIR · Ban Lãnh đạo (Read)</option>
            <option value="ADM">ADM · System Admin (Rule)</option>
          </select>
        </div>
        <a class="btn" href="login.html" title="Màn hình Đăng nhập M00-01">Đăng xuất</a>
      </div>
    `;

    renderNotifList(activeRole);

    const notifBtn = document.getElementById('notifBtn');
    const notifPanel = document.getElementById('notifPanel');
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifPanel.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!notifPanel.contains(e.target) && e.target !== notifBtn) notifPanel.classList.remove('open');
    });

    const sel = document.getElementById('roleSelect');
    sel.value = activeRole;
    sel.addEventListener('change', (e) => {
      const nextRole = setRole(e.target.value);
      syncSidebarVisibility(nextRole);
      renderNotifList(nextRole);
      onRoleChange(nextRole);
    });
  }

  function syncSidebarVisibility(role) {
    document.querySelectorAll('#appSidebar .nav-item[data-roles]').forEach(el => {
      const allowed = el.dataset.roles.split(',');
      el.classList.toggle('hidden-role', !allowed.includes(role));
    });
  }

  function renderGuard(container, { title, desc, switchTo = 'HR', switchLabel = 'Chuyển sang quyền HR để xem' }) {
    container.innerHTML = `
      <div class="guard-box">
        <h2>${title}</h2>
        <p>${desc}</p>
        <button class="btn btn-primary" id="guardSwitchBtn">${switchLabel}</button>
      </div>
    `;
    document.getElementById('guardSwitchBtn').onclick = () => {
      const sel = document.getElementById('roleSelect');
      if (sel) {
        sel.value = switchTo;
        sel.dispatchEvent(new Event('change'));
      }
    };
  }

  function initShell({ activeKey, breadcrumb, onRoleChange }) {
    const role = getRole();
    renderSidebar(activeKey, role);
    renderTopbar(breadcrumb, role, onRoleChange);
    onRoleChange(role);
  }

  return { initShell, getRole, setRole, showToast, renderGuard };
})();
