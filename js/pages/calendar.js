// 캘린더 페이지

let calendarYear, calendarMonth;

function initCalendar() {
  const now = new Date();
  calendarYear = now.getFullYear();
  calendarMonth = now.getMonth();
}

function renderCalendarPage() {
  if (calendarYear === undefined) initCalendar();

  const container = document.getElementById('page-calendar');
  const childId = isViewAll() ? null : getSelectedChild();
  const allTasks = childId ? getAllTasks().filter(t => t.child_id === childId) : getAllTasks();

  // 날짜별 완료율 맵
  const dateMap = {};
  allTasks.forEach(t => {
    if (!dateMap[t.date]) dateMap[t.date] = { total: 0, done: 0 };
    dateMap[t.date].total++;
    if (t.is_done) dateMap[t.date].done++;
  });

  const daysInMonth = getDaysInMonth(calendarYear, calendarMonth);
  const firstDay = getFirstDayOfMonth(calendarYear, calendarMonth);
  const today = getDateStr();
  const monthLabel = `${calendarYear}년 ${calendarMonth + 1}월`;

  // 이전 달 빈 칸
  const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1; // 월요일 시작
  let cells = '';
  for (let i = 0; i < adjustedFirstDay; i++) {
    cells += '<div class="calendar-cell other-month"></div>';
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${calendarYear}-${String(calendarMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const isToday = dateStr === today;
    const data = dateMap[dateStr];
    let dotClass = '';
    if (data) {
      if (data.done === data.total) dotClass = 'perfect';
      else if (data.done > 0) dotClass = 'partial';
      else dotClass = 'none';
    }

    cells += `
      <div class="calendar-cell ${isToday ? 'today' : ''}">
        <span>${d}</span>
        ${dotClass ? `<div class="calendar-dot ${dotClass}"></div>` : ''}
      </div>
    `;
  }

  // 주간 요약 (이번 주 월~금)
  const weekDays = [];
  const now = new Date();
  const day = now.getDay();
  const mondayDiff = day === 0 ? -6 : 1 - day;
  for (let i = 0; i < 5; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + mondayDiff + i);
    const ds = getDateStr(d);
    const data = dateMap[ds];
    let icon = '⬜';
    let count = '';
    if (data) {
      if (data.done === data.total && data.total > 0) icon = '🔥';
      else if (data.done > 0) icon = '🟡';
      count = `${data.done}/${data.total}`;
    }
    weekDays.push({ label: getKoreanDay(d.getDay()), icon, count });
  }

  container.innerHTML = `
    <div class="card">
      <div class="calendar-nav">
        <button class="calendar-nav-btn" onclick="calPrev()">◀</button>
        <span class="calendar-month">${monthLabel}</span>
        <button class="calendar-nav-btn" onclick="calNext()">▶</button>
      </div>
      <div class="calendar-grid">
        <div class="calendar-header-cell">월</div>
        <div class="calendar-header-cell">화</div>
        <div class="calendar-header-cell">수</div>
        <div class="calendar-header-cell">목</div>
        <div class="calendar-header-cell">금</div>
        <div class="calendar-header-cell">토</div>
        <div class="calendar-header-cell">일</div>
        ${cells}
      </div>
    </div>

    <div class="card">
      <div class="card-title">이번 주 요약</div>
      <div class="week-summary">
        ${weekDays.map(d => `
          <div class="week-day-item">
            <div class="week-day-label">${d.label}</div>
            <div class="week-day-icon">${d.icon}</div>
            <div class="week-day-count">${d.count}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function calPrev() {
  calendarMonth--;
  if (calendarMonth < 0) { calendarMonth = 11; calendarYear--; }
  renderCalendarPage();
}

function calNext() {
  calendarMonth++;
  if (calendarMonth > 11) { calendarMonth = 0; calendarYear++; }
  renderCalendarPage();
}
