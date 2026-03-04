// 체크리스트 페이지

function renderChecklistPage() {
  const container = document.getElementById('page-checklist');

  if (isViewAll()) {
    renderViewAll(container);
  } else {
    renderSingleChild(container, getSelectedChild());
  }
}

function renderSingleChild(container, childId) {
  const today = getDateStr();
  const tomorrow = getTomorrowStr();
  const todayTasks = getTasksByDate(childId, today);
  const tomorrowTasks = getTasksByDate(childId, tomorrow);
  const childName = getChildName(childId);

  const todayDone = todayTasks.filter(t => t.is_done).length;
  const todayTotal = todayTasks.length;
  const allDone = todayTotal > 0 && todayDone === todayTotal;
  const rate = todayTotal > 0 ? Math.round((todayDone / todayTotal) * 100) : 0;

  container.innerHTML = `
    ${allDone ? `
      <div class="celebration-banner">
        <span class="cb-icon">🎉</span>
        <div class="cb-text">오늘 할일을 모두 완료했어요!</div>
        <div class="cb-sub">정말 잘했어요, ${childName}!</div>
      </div>
    ` : ''}

    <div class="card">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
        <div class="card-title" style="margin-bottom:0;">오늘 할일</div>
        <span style="font-size:13px; color:var(--gray-500);">${todayDone}/${todayTotal}</span>
      </div>
      <div class="progress-bar-wrap mb-12">
        <div class="progress-bar-fill" style="width:${rate}%;"></div>
      </div>
      <ul class="task-list" id="today-task-list">
        ${todayTasks.map(t => renderTaskItem(t)).join('')}
      </ul>
      <div class="add-task-wrap">
        <input type="text" class="add-task-input" id="add-task-today" placeholder="새 할일 추가..." onkeydown="if(event.key==='Enter')addNewTask('${childId}','${today}','add-task-today')">
        <button class="btn btn-primary btn-sm" onclick="addNewTask('${childId}','${today}','add-task-today')">추가</button>
      </div>
    </div>

    <div class="card">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
        <div class="card-title" style="margin-bottom:0;">내일 할일</div>
        <span style="font-size:13px; color:var(--gray-500);">${tomorrowTasks.length}개</span>
      </div>
      <ul class="task-list" id="tomorrow-task-list">
        ${tomorrowTasks.length > 0 ? tomorrowTasks.map(t => renderTaskItem(t, true)).join('') : `
          <div class="empty-state" style="padding:16px;">
            <div class="es-text">내일 할일이 없습니다</div>
          </div>
        `}
      </ul>
      <div class="add-task-wrap">
        <input type="text" class="add-task-input" id="add-task-tomorrow" placeholder="내일 할일 추가..." onkeydown="if(event.key==='Enter')addNewTask('${childId}','${tomorrow}','add-task-tomorrow')">
        <button class="btn btn-primary btn-sm" onclick="addNewTask('${childId}','${tomorrow}','add-task-tomorrow')">추가</button>
      </div>
    </div>
  `;
}

function renderViewAll(container) {
  const today = getDateStr();

  container.innerHTML = `
    <div class="view-all-grid">
      ${CHILDREN.map(child => {
        const tasks = getTasksByDate(child.id, today);
        const done = tasks.filter(t => t.is_done).length;
        const total = tasks.length;
        const rate = total > 0 ? Math.round((done / total) * 100) : 0;
        return `
          <div class="view-all-column">
            <div class="card">
              <div class="card-title">${child.name}</div>
              <div class="progress-bar-wrap mb-8">
                <div class="progress-bar-fill" style="width:${rate}%;"></div>
              </div>
              <div style="font-size:12px; color:var(--gray-500); margin-bottom:8px;">${done}/${total} 완료</div>
              ${tasks.map(t => `
                <div class="view-all-task">
                  <div class="task-checkbox ${t.is_done ? 'checked' : ''}" style="width:18px;height:18px;font-size:10px;" onclick="clToggle('${t.id}')">
                    ${t.is_done ? '✓' : ''}
                  </div>
                  <span class="task-title ${t.is_done ? 'done' : ''}" style="font-size:13px;">${escapeHtml(t.title)}</span>
                </div>
              `).join('')}
              ${tasks.length === 0 ? '<div class="empty-state" style="padding:8px;"><div class="es-text" style="font-size:12px;">할일 없음</div></div>' : ''}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderTaskItem(task, isTomorrow) {
  return `
    <li class="task-item" data-id="${task.id}">
      <div class="task-checkbox ${task.is_done ? 'checked' : ''}" onclick="clToggle('${task.id}')">
        ${task.is_done ? '✓' : ''}
      </div>
      <span class="task-title ${task.is_done ? 'done' : ''}" ondblclick="clStartEdit('${task.id}', this)">${escapeHtml(task.title)}</span>
      <div class="task-actions">
        ${!isTomorrow ? `<button class="task-action-btn" title="내일로 미루기" onclick="clPostpone('${task.id}')">➡️</button>` : ''}
        <button class="task-action-btn" title="삭제" onclick="clDelete('${task.id}')">🗑️</button>
      </div>
    </li>
  `;
}

function clToggle(taskId) {
  toggleTask(taskId);
  renderChecklistPage();
}

function clPostpone(taskId) {
  postponeTask(taskId);
  renderChecklistPage();
}

function clDelete(taskId) {
  deleteTask(taskId);
  renderChecklistPage();
}

function clStartEdit(taskId, el) {
  const task = getAllTasks().find(t => t.id === taskId);
  if (!task) return;

  const li = el.closest('.task-item');
  const titleEl = li.querySelector('.task-title');
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'task-title-input';
  input.value = task.title;
  titleEl.replaceWith(input);
  input.focus();
  input.select();

  function save() {
    const newTitle = input.value.trim();
    if (newTitle && newTitle !== task.title) {
      updateTask(taskId, newTitle);
    }
    renderChecklistPage();
  }

  input.onblur = save;
  input.onkeydown = function(e) {
    if (e.key === 'Enter') save();
    if (e.key === 'Escape') renderChecklistPage();
  };
}

function addNewTask(childId, date, inputId) {
  const input = document.getElementById(inputId);
  const title = input.value.trim();
  if (!title) return;
  createTask(childId, date, title);
  input.value = '';
  renderChecklistPage();
}
