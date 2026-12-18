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

  function computeNotifs(role) {
    if (!window.HRMStore) return [];
    const data = HRMStore.get();
    const pendingAll = data.requests.filter(r => r.status === 'pending');
    const pendingTeam = pendingAll.filter(r => r.team);
    const pendingSelf = pendingAll.filter(r => r.self);
    const pendingIvan = data.bhRecords.filter(b => b.status === 'Chờ nộp IVAN').length;
    const pendingReqs = data.requisitions.filter(r => r.status === 'pending').length;
    const pendingUsers = data.employees.filter(e => e.account === 'Chờ kích hoạt').length;
    const pendingKpis = data.kpis.filter(k => k.team && k.score === 'Chờ chấm').length;

    if (role === 'MGR') {
      return [
        { title: `${pendingTeam.length} đơn từ Team chờ duyệt (M03-03)`, sub: pendingTeam.length ? pendingTeam.map(r => r.emp).join(', ') : 'Đã xử lý hết đơn chờ duyệt', href: 'attendance.html' },
        { title: 'Chấm điểm phỏng vấn ứng viên (M01-04)', sub: `${data.candidates.filter(c => c.team && c.stage === 'interview').length} ứng viên vòng phỏng vấn`, href: 'recruitment.html' },
        { title: `${pendingKpis} chỉ tiêu KPI Team chờ chấm (M07)`, sub: 'Cập nhật đánh giá kỳ Q4/2026', href: 'performance.html' }
      ];
    }
    if (role === 'EMP') {
      return [
        { title: `Phiếu lương T12 (${data.salaryReleased ? 'Đã phát hành' : 'Tạm tính'})`, sub: 'Xem thu nhập & giờ OT đã đồng bộ', href: 'payroll.html' },
        { title: `${pendingSelf.length} đơn cá nhân đang chờ duyệt`, sub: 'Theo dõi trạng thái tại M03-03', href: 'attendance.html' },
        { title: 'Tiến độ đào tạo nội bộ (M09)', sub: `${data.courses.filter(c => c.progress < 100).length} khóa đang học`, href: 'training.html' }
      ];
    }
    if (role === 'HR') {
      return [
        { title: `${pendingAll.length} đơn từ tồn toàn Cty (M03-03)`, sub: `Trạng thái công: ${data.timesheetLocked ? 'Đã chốt' : 'Đang mở'}`, href: 'attendance.html' },
        { title: `${pendingIvan} hồ sơ BHXH chờ nộp IVAN (M05-02)`, sub: 'Cập nhật kê khai bảo hiểm điện tử', href: 'insurance.html' },
        { title: `${data.candidates.filter(c => c.stage === 'offer').length} ứng viên chờ Offer / Onboard`, sub: 'Chuyển sang Core HR (M02) khi trúng tuyển', href: 'recruitment.html' }
      ];
    }
    if (role === 'DIR') {
      return [
        { title: `${pendingReqs} đề xuất định biên chờ duyệt (M01-01)`, sub: 'Kiểm tra & phê duyệt bổ sung nhân sự', href: 'recruitment.html' },
        { title: `Bảng lương T12 (${data.dirApproved ? 'Đã duyệt chi' : 'Chờ duyệt chi'})`, sub: 'Theo dõi tổng quỹ lương doanh nghiệp', href: 'payroll.html' }
      ];
    }
    return [
      { title: `${pendingUsers} tài khoản mới chờ kích hoạt (M10-02)`, sub: 'Kích hoạt tài khoản trong Core HR M02', href: 'employees.html' },
      { title: `${data.workflows.filter(w => w.enabled).length} quy trình duyệt đang bật (M10-03)`, sub: 'Quản trị 5 Nhóm người dùng RBAC', href: 'settings.html' }
    ];
  }

  function updateSidebarPendingBadge(role) {
    const badge = document.getElementById('sidePending');
    if (!badge || !window.HRMStore) return;
    const reqs = HRMStore.get().requests;
    const scoped = role === 'EMP' ? reqs.filter(r => r.self)
      : role === 'MGR' ? reqs.filter(r => r.team)
      : role === 'ADM' ? []
      : reqs;
    badge.textContent = scoped.filter(r => r.status === 'pending').length;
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
        <button class="sidebar-close" id="sidebarCloseBtn" type="button" aria-label="Đóng menu">✕</button>
      </div>
      ${sectionsHtml}
      <div class="sidebar-foot">
        <a class="ref-pill" href="sitemap.html">← Xem lại Sitemap &amp; RBAC</a>
        <button class="ref-pill" id="resetDemoBtn" type="button" style="border:none;cursor:pointer;">↻ Khôi phục dữ liệu mẫu</button>
      </div>
    `;

    let overlay = document.getElementById('sidebarOverlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'sidebarOverlay';
      overlay.className = 'sidebar-overlay';
      document.body.appendChild(overlay);
      overlay.addEventListener('click', () => {
        sidebar.classList.remove('mobile-open');
        overlay.classList.remove('open');
      });
    }

    document.getElementById('sidebarCloseBtn').onclick = () => {
      sidebar.classList.remove('mobile-open');
      overlay.classList.remove('open');
    };

    document.getElementById('resetDemoBtn').onclick = () => {
      if (window.HRMStore) {
        HRMStore.reset();
        showToast('Đã khôi phục toàn bộ dữ liệu mẫu ban đầu!');
        setTimeout(() => location.reload(), 350);
      }
    };
  }

  function renderNotifList(role) {
    const list = computeNotifs(role);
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
    updateSidebarPendingBadge(role);
  }

  const ROLE_OPTIONS = [
    { key: 'MGR', label: 'MGR · Quản lý trực tiếp (Team)' },
    { key: 'EMP', label: 'EMP · Nhân viên (ESS - Self)' },
    { key: 'HR', label: 'HR · Nhân sự & C&B (All)' },
    { key: 'DIR', label: 'DIR · Ban Lãnh đạo (Read)' },
    { key: 'ADM', label: 'ADM · System Admin (Rule)' }
  ];
  let roleChangeCallback = null;

  function applyRoleChange(role) {
    const nextRole = setRole(role);
    const valEl = document.getElementById('roleBtnVal');
    const found = ROLE_OPTIONS.find(r => r.key === nextRole);
    if (valEl && found) valEl.textContent = found.label;
    document.querySelectorAll('#roleMenu .role-opt').forEach(opt => {
      const isMatch = opt.dataset.role === nextRole;
      opt.classList.toggle('active', isMatch);
      if (opt.lastElementChild) opt.lastElementChild.textContent = isMatch ? '✓' : '';
    });
    syncSidebarVisibility(nextRole);
    renderNotifList(nextRole);
    if (roleChangeCallback) roleChangeCallback(nextRole);
  }

  function renderTopbar(breadcrumb, activeRole, onRoleChange) {
    const topbar = document.getElementById('appTopbar');
    if (!topbar) return;
    roleChangeCallback = onRoleChange;
    const currentOpt = ROLE_OPTIONS.find(r => r.key === activeRole) || ROLE_OPTIONS[0];

    topbar.innerHTML = `
      <div class="crumb">
        <button class="menu-toggle" id="menuToggleBtn" type="button" aria-label="Mở menu">☰</button>
        <code>1HRM</code><span class="crumb-path">/ ${breadcrumb}</span>
      </div>
      <div class="topbar-right">
        <div class="notif-wrap">
          <button class="notif-btn" id="notifBtn" type="button">
            <span>Inbox<span class="notif-label-full"> duyệt (M00-03)</span></span>
            <span class="notif-count" id="notifCount">0</span>
          </button>
          <div class="notif-panel" id="notifPanel">
            <div class="notif-head"><span>Thông báo &amp; Việc cần làm</span><span>M00-03</span></div>
            <div class="notif-list" id="notifList"></div>
          </div>
        </div>
        <div class="role-wrap">
          <button class="role-box" id="roleBtn" type="button" aria-haspopup="listbox">
            <span class="role-box-label">Vai trò:</span>
            <span class="role-box-val" id="roleBtnVal">${currentOpt.label}</span>
            <span style="font-size:10px;color:var(--orange-hover);">▼</span>
          </button>
          <div class="role-menu" id="roleMenu" role="listbox">
            ${ROLE_OPTIONS.map(r => `
              <button type="button" class="role-opt${r.key === activeRole ? ' active' : ''}" data-role="${r.key}">
                <span>${r.label}</span>
                <span>${r.key === activeRole ? '✓' : ''}</span>
              </button>`).join('')}
          </div>
        </div>
        <a class="btn logout-btn" href="login.html" title="Màn hình Đăng nhập M00-01">Đăng xuất</a>
      </div>
    `;

    renderNotifList(activeRole);

    const menuBtn = document.getElementById('menuToggleBtn');
    menuBtn.onclick = () => {
      document.getElementById('appSidebar')?.classList.toggle('mobile-open');
      document.getElementById('sidebarOverlay')?.classList.toggle('open');
    };

    const notifBtn = document.getElementById('notifBtn');
    const notifPanel = document.getElementById('notifPanel');
    const roleBtn = document.getElementById('roleBtn');
    const roleMenu = document.getElementById('roleMenu');

    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      roleMenu.classList.remove('open');
      renderNotifList(getRole());
      notifPanel.classList.toggle('open');
    });

    roleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifPanel.classList.remove('open');
      roleMenu.classList.toggle('open');
    });

    roleMenu.querySelectorAll('.role-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        roleMenu.classList.remove('open');
        applyRoleChange(opt.dataset.role);
      });
    });

    document.addEventListener('click', (e) => {
      if (!notifPanel.contains(e.target) && e.target !== notifBtn) notifPanel.classList.remove('open');
      if (!roleMenu.contains(e.target) && !roleBtn.contains(e.target)) roleMenu.classList.remove('open');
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
      applyRoleChange(switchTo);
    };
  }

  function refreshShellBadges() {
    renderNotifList(getRole());
  }

  function exportCsv(filename, headers, rows) {
    const escapeCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [headers.map(escapeCell).join(','), ...rows.map(r => r.map(escapeCell).join(','))];
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function initShell({ activeKey, breadcrumb, onRoleChange }) {
    const role = getRole();
    renderSidebar(activeKey, role);
    renderTopbar(breadcrumb, role, onRoleChange);
    onRoleChange(role);
  }

  return { initShell, getRole, setRole, showToast, renderGuard, refreshShellBadges, exportCsv };
})();
