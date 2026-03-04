// 설정 페이지

function renderSettingsPage() {
  const container = document.getElementById('page-settings');
  const childId = isViewAll() ? null : getSelectedChild();

  container.innerHTML = `
    <div class="settings-section">
      <div class="settings-section-title">아이 정보</div>
      ${CHILDREN.map(c => `
        <div class="settings-item">
          <div class="child-avatar">${c.name.charAt(0)}</div>
          <span class="settings-label">${c.name}</span>
          <span class="settings-value">${c.id === getSelectedChild() ? '선택됨' : ''}</span>
        </div>
      `).join('')}
    </div>

    <div class="settings-section">
      <div class="settings-section-title">계정</div>
      <div class="settings-item">
        <span class="settings-icon">👤</span>
        <span class="settings-label">관리자</span>
        <span class="settings-value">admin</span>
      </div>
    </div>

    <div class="settings-section">
      <div class="settings-section-title">데이터 관리</div>
      <div class="settings-item" style="cursor:pointer;" onclick="confirmClearData()">
        <span class="settings-icon">🗑️</span>
        <span class="settings-label" style="color:var(--red);">데이터 초기화</span>
      </div>
    </div>

    <div class="settings-section">
      <button class="btn btn-danger btn-full" onclick="doLogout()">로그아웃</button>
    </div>

    <div class="version-info">
      쓰담쓰담 v1.0.0
    </div>
  `;
}

function doLogout() {
  logout();
  showLogin();
}

function confirmClearData() {
  const overlay = document.createElement('div');
  overlay.className = 'confirm-overlay';
  overlay.innerHTML = `
    <div class="confirm-dialog">
      <h3>데이터 초기화</h3>
      <p>모든 할일 데이터가 삭제됩니다. 이 작업은 되돌릴 수 없습니다.</p>
      <div class="confirm-actions">
        <button class="btn btn-outline" onclick="this.closest('.confirm-overlay').remove()">취소</button>
        <button class="btn btn-danger" onclick="doClearData(this)">초기화</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) overlay.remove();
  });
}

function doClearData(btn) {
  clearAllData();
  btn.closest('.confirm-overlay').remove();
  renderSettingsPage();
  navigateTo('home');
}
