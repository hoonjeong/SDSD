// 앱 초기화 & 네비게이션

let currentPage = 'home';

function init() {
  if (isLoggedIn()) {
    showApp();
  } else {
    showLogin();
  }

  initLoginPage();
  setupNav();
  setupChildSelector();
}

function showLogin() {
  document.getElementById('login-page').style.display = 'block';
  document.getElementById('app-shell').style.display = 'none';
}

function showApp() {
  document.getElementById('login-page').style.display = 'none';
  document.getElementById('app-shell').style.display = 'block';
  updateChildSelectorUI();
  navigateTo('home');
}

function navigateTo(page) {
  currentPage = page;

  // 페이지 전환
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  const target = document.getElementById('page-' + page);
  if (target) target.style.display = 'block';

  // 네비 활성화
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navBtn = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (navBtn) navBtn.classList.add('active');

  // 설정은 네비에 없으므로 별도 처리 불필요

  renderPage(page);
}

function renderPage(page) {
  switch (page) {
    case 'home': renderHomePage(); break;
    case 'checklist': renderChecklistPage(); break;
    case 'calendar': renderCalendarPage(); break;
    case 'stats': renderStatsPage(); break;
    case 'settings': renderSettingsPage(); break;
  }
}

function setupNav() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', function() {
      navigateTo(this.dataset.page);
    });
  });
}

function setupChildSelector() {
  const btn = document.getElementById('child-selector-btn');
  const dropdown = document.getElementById('child-dropdown');

  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
  });

  document.addEventListener('click', function() {
    dropdown.style.display = 'none';
  });

  dropdown.addEventListener('click', function(e) {
    e.stopPropagation();
    const item = e.target.closest('.dropdown-item');
    if (!item) return;

    const childId = item.dataset.child;
    if (childId === 'all') {
      setViewAll(true);
    } else {
      setViewAll(false);
      setSelectedChild(childId);
    }

    dropdown.style.display = 'none';
    updateChildSelectorUI();
    renderPage(currentPage);
  });
}

function updateChildSelectorUI() {
  const nameEl = document.getElementById('selected-child-name');
  if (isViewAll()) {
    nameEl.textContent = '모두 보기';
  } else {
    nameEl.textContent = getChildName(getSelectedChild());
  }

  // 드롭다운 활성 항목 표시
  document.querySelectorAll('#child-dropdown .dropdown-item').forEach(item => {
    item.classList.remove('active');
    if (isViewAll() && item.dataset.child === 'all') {
      item.classList.add('active');
    } else if (!isViewAll() && item.dataset.child === getSelectedChild()) {
      item.classList.add('active');
    }
  });
}

// 앱 시작
document.addEventListener('DOMContentLoaded', init);
