// 홈 대시보드

function renderHomePage() {
  const container = document.getElementById('page-home');
  const childId = isViewAll() ? null : getSelectedChild();
  const stats = calculateStats(childId);
  const today = new Date();
  const dateLabel = `${today.getMonth() + 1}월 ${today.getDate()}일 ${getKoreanDay(today.getDay())}요일`;
  const rate = stats.today.rate;

  // 오늘 할일 미리보기 (최대 3개)
  const todayTasks = childId
    ? getTasksByDate(childId, getDateStr())
    : getTasksByDateAll(getDateStr());
  const previewTasks = todayTasks.slice(0, 3);

  container.innerHTML = `
    <div class="card card-gradient today-card mb-16">
      <div class="today-info">
        <div class="today-date">${dateLabel}</div>
        <div class="today-sub">${childId ? getChildName(childId) : '모두 보기'}</div>
        <div class="today-progress">${stats.today.done}/${stats.today.total} 완료</div>
      </div>
      <div class="progress-ring" style="background: conic-gradient(white ${rate}%, rgba(255,255,255,0.2) ${rate}%);">
        ${rate}%
      </div>
    </div>

    <div class="quick-actions">
      <button class="quick-action-btn qa-checklist" onclick="navigateTo('checklist')">
        <span class="qa-icon">✅</span>
        오늘 할일
      </button>
      <button class="quick-action-btn qa-calendar" onclick="navigateTo('calendar')">
        <span class="qa-icon">📅</span>
        캘린더
      </button>
    </div>

    <div class="card">
      <div class="card-title">오늘 할일 미리보기</div>
      ${previewTasks.length > 0 ? `
        <ul class="task-list">
          ${previewTasks.map(t => `
            <li class="task-item">
              <div class="task-checkbox ${t.is_done ? 'checked' : ''}" onclick="homeToggleTask('${t.id}')">
                ${t.is_done ? '✓' : ''}
              </div>
              <span class="task-title ${t.is_done ? 'done' : ''}">${escapeHtml(t.title)}</span>
            </li>
          `).join('')}
        </ul>
        ${todayTasks.length > 3 ? `<button class="btn btn-outline btn-full mt-12" onclick="navigateTo('checklist')">전체 보기 (${todayTasks.length}개)</button>` : ''}
      ` : `
        <div class="empty-state">
          <div class="es-icon">📝</div>
          <div class="es-text">오늘 할일이 없습니다</div>
        </div>
      `}
    </div>

    <div class="card">
      <div class="card-title">주간 성취</div>
      <div class="weekly-summary">
        <div>
          <div class="weekly-stat-value">${stats.streak}일</div>
          <div class="weekly-stat-label">연속 달성</div>
        </div>
        <div>
          <div class="weekly-stat-value">${stats.weeklyRate}%</div>
          <div class="weekly-stat-label">주간 달성률</div>
        </div>
        <div>
          <div class="weekly-stat-value">${stats.totalDone}개</div>
          <div class="weekly-stat-label">총 완료</div>
        </div>
      </div>
    </div>
  `;
}

function homeToggleTask(taskId) {
  toggleTask(taskId);
  renderHomePage();
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
