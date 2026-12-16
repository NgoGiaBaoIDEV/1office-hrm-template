window.HRMApp = (function () {
  const STORAGE_KEY = 'hrm_active_role';
  const VALID_ROLES = ['MGR', 'EMP', 'HR', 'DIR', 'ADM'];

  const NAV_SECTIONS = [
    {
      label: 'M00 · Nền tảng',
      items: [
        { key: 'dashboard', code: 'M00-02', title: 'Dashboard', href: 'dashboard.html', roles: ['ADM', 'HR', 'MGR', 'EMP', 'DIR'] }
      ]
    },
    {
      label: 'Vận hành &amp; Nhân sự',
      items: [
        { key: 'recruitment', code: 'M01', title: 'Tuyển dụng', href: 'recruitment.html', roles: ['HR', 'MGR', 'DIR'] },
        { key: 'employees', code: 'M02', title: 'Thông tin nhân sự', href: 'employees.html', roles: ['ADM', 'HR', 'MGR', 'EMP', 'DIR'] },
        { key: 'requests', code: 'M03-03', title: 'Đơn từ &amp; Chấm công', href: 'index.html', roles: ['ADM', 'HR', 'MGR', 'EMP', 'DIR'], badgeId: 'sidePending' },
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
        <div>Kiến trúc Sitemap 1HRM</div>
        <a class="ref-pill" href="sitemap.html">← Xem lại Sitemap &amp; RBAC</a>
      </div>
    `;
  }

  function renderTopbar(breadcrumb, activeRole, onRoleChange) {
    const topbar = document.getElementById('appTopbar');
    if (!topbar) return;

    topbar.innerHTML = `
      <div class="crumb">
        <code>1HRM</code> / ${breadcrumb}
      </div>
      <div class="topbar-right">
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
      </div>
    `;

    const sel = document.getElementById('roleSelect');
    sel.value = activeRole;
    sel.addEventListener('change', (e) => {
      const nextRole = setRole(e.target.value);
      syncSidebarVisibility(nextRole);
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
