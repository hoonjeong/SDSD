// localStorage CRUD & 통계 계산

const CHILDREN = [
  { id: 'iden', name: '정이든' },
  { id: 'irum', name: '정이룸' }
];

const ADMIN = { id: 'admin', password: 'admin1!' };

const STORAGE_KEYS = {
  AUTH: 'sseudam_auth',
  TASKS: 'sseudam_tasks',
  SELECTED_CHILD: 'sseudam_selected_child',
  VIEW_ALL: 'sseudam_view_all'
};

// --- Auth ---
function isLoggedIn() {
  try {
    const auth = JSON.parse(localStorage.getItem(STORAGE_KEYS.AUTH));
    return auth && auth.isLoggedIn === true;
  } catch { return false; }
}

function login(id, password) {
  if (id === ADMIN.id && password === ADMIN.password) {
    localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify({ isLoggedIn: true }));
    return true;
  }
  return false;
}

function logout() {
  localStorage.removeItem(STORAGE_KEYS.AUTH);
}

// --- Child Selection ---
function getSelectedChild() {
  return localStorage.getItem(STORAGE_KEYS.SELECTED_CHILD) || 'iden';
}

function setSelectedChild(childId) {
  localStorage.setItem(STORAGE_KEYS.SELECTED_CHILD, childId);
}

function getChildName(childId) {
  const child = CHILDREN.find(c => c.id === childId);
  return child ? child.name : childId;
}

function isViewAll() {
  return localStorage.getItem(STORAGE_KEYS.VIEW_ALL) === 'true';
}

function setViewAll(val) {
  localStorage.setItem(STORAGE_KEYS.VIEW_ALL, String(val));
}

// --- Tasks ---
function getAllTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS)) || [];
  } catch { return []; }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
}

function getTasksByDate(childId, date) {
  return getAllTasks().filter(t => t.child_id === childId && t.date === date);
}

function getTasksByDateAll(date) {
  return getAllTasks().filter(t => t.date === date);
}

function createTask(childId, date, title) {
  const tasks = getAllTasks();
  const dateTasks = tasks.filter(t => t.child_id === childId && t.date === date);
  const task = {
    id: generateId(),
    child_id: childId,
    date: date,
    title: title,
    is_done: false,
    done_at: null,
    sort_order: dateTasks.length,
    created_at: new Date().toISOString()
  };
  tasks.push(task);
  saveTasks(tasks);
  return task;
}

function toggleTask(taskId) {
  const tasks = getAllTasks();
  const task = tasks.find(t => t.id === taskId);
  if (task) {
    task.is_done = !task.is_done;
    task.done_at = task.is_done ? new Date().toISOString() : null;
    saveTasks(tasks);
  }
  return task;
}

function updateTask(taskId, title) {
  const tasks = getAllTasks();
  const task = tasks.find(t => t.id === taskId);
  if (task) {
    task.title = title;
    saveTasks(tasks);
  }
  return task;
}

function deleteTask(taskId) {
  const tasks = getAllTasks().filter(t => t.id !== taskId);
  saveTasks(tasks);
}

function postponeTask(taskId) {
  const tasks = getAllTasks();
  const task = tasks.find(t => t.id === taskId);
  if (task) {
    const d = new Date(task.date + 'T00:00:00');
    d.setDate(d.getDate() + 1);
    task.date = getDateStr(d);
    task.is_done = false;
    task.done_at = null;
    saveTasks(tasks);
  }
  return task;
}

// --- Statistics ---
function calculateStats(childId) {
  const today = getDateStr();
  const allTasks = childId ? getAllTasks().filter(t => t.child_id === childId) : getAllTasks();

  // Today
  const todayTasks = allTasks.filter(t => t.date === today);
  const todayTotal = todayTasks.length;
  const todayDone = todayTasks.filter(t => t.is_done).length;

  // Streak
  let streak = 0;
  const checkDate = new Date();
  let safetyCount = 0;
  while (safetyCount < 400) {
    const dateStr = getDateStr(checkDate);
    const dayTasks = allTasks.filter(t => t.date === dateStr);
    if (dayTasks.length === 0) {
      checkDate.setDate(checkDate.getDate() - 1);
      if (streak === 0) { safetyCount++; continue; }
      break;
    }
    const allDone = dayTasks.every(t => t.is_done);
    if (allDone) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      if (dateStr !== today) break;
      checkDate.setDate(checkDate.getDate() - 1);
    }
    safetyCount++;
    if (streak > 365) break;
  }

  // Weekly rate
  const { monday, sunday } = getWeekRange();
  const mondayStr = getDateStr(monday);
  const sundayStr = getDateStr(sunday);
  const weekTasks = allTasks.filter(t => t.date >= mondayStr && t.date <= sundayStr);
  const weekTotal = weekTasks.length;
  const weekDone = weekTasks.filter(t => t.is_done).length;
  const weeklyRate = weekTotal > 0 ? Math.round((weekDone / weekTotal) * 100) : 0;

  // Totals
  const totalDone = allTasks.filter(t => t.is_done).length;
  const totalCreated = allTasks.length;

  // Perfect days
  const dateMap = {};
  allTasks.forEach(t => {
    if (!dateMap[t.date]) dateMap[t.date] = { total: 0, done: 0 };
    dateMap[t.date].total++;
    if (t.is_done) dateMap[t.date].done++;
  });
  const perfectDays = Object.values(dateMap).filter(d => d.total > 0 && d.done === d.total).length;

  // Daily rates (last 7 days)
  const dailyRates = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = getDateStr(d);
    const dayTasks = allTasks.filter(t => t.date === dateStr);
    const total = dayTasks.length;
    const done = dayTasks.filter(t => t.is_done).length;
    dailyRates.push({
      date: dateStr,
      day: getKoreanDay(d.getDay()),
      total,
      done,
      rate: total > 0 ? Math.round((done / total) * 100) : 0
    });
  }

  return {
    today: { total: todayTotal, done: todayDone, rate: todayTotal > 0 ? Math.round((todayDone / todayTotal) * 100) : 0 },
    streak,
    weeklyRate,
    totalDone,
    totalCreated,
    perfectDays,
    dailyRates
  };
}

function clearAllData() {
  localStorage.removeItem(STORAGE_KEYS.TASKS);
  localStorage.removeItem(STORAGE_KEYS.SELECTED_CHILD);
  localStorage.removeItem(STORAGE_KEYS.VIEW_ALL);
}
