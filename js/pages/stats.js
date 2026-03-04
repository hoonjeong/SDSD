// 통계 + 배지 페이지

const BADGES = [
  { id: 'first_task', name: '첫 걸음', desc: '첫 번째 할일 완료', icon: '🌟', check: s => s.totalDone >= 1 },
  { id: 'streak_3', name: '3일 연속', desc: '3일 연속 달성', icon: '🔥', check: s => s.streak >= 3 },
  { id: 'streak_7', name: '일주일 달성', desc: '7일 연속 달성', icon: '💪', check: s => s.streak >= 7 },
  { id: 'streak_14', name: '2주 달성', desc: '14일 연속 달성', icon: '⚡', check: s => s.streak >= 14 },
  { id: 'streak_30', name: '한 달 달성', desc: '30일 연속 달성', icon: '👑', check: s => s.streak >= 30 },
  { id: 'done_10', name: '10개 완료', desc: '총 10개 할일 완료', icon: '✨', check: s => s.totalDone >= 10 },
  { id: 'done_30', name: '30개 완료', desc: '총 30개 할일 완료', icon: '💎', check: s => s.totalDone >= 30 },
  { id: 'done_50', name: '50개 완료', desc: '총 50개 할일 완료', icon: '🏅', check: s => s.totalDone >= 50 },
  { id: 'done_100', name: '100개 완료', desc: '총 100개 할일 완료', icon: '🏆', check: s => s.totalDone >= 100 },
  { id: 'perfect_1', name: '완벽한 하루', desc: '하루 할일 100% 완료', icon: '🎯', check: s => s.perfectDays >= 1 },
  { id: 'perfect_5', name: '5일 퍼펙트', desc: '5일 100% 달성', icon: '🎪', check: s => s.perfectDays >= 5 },
  { id: 'perfect_10', name: '10일 퍼펙트', desc: '10일 100% 달성', icon: '🎭', check: s => s.perfectDays >= 10 },
  { id: 'perfect_30', name: '30일 퍼펙트', desc: '30일 100% 달성', icon: '🌈', check: s => s.perfectDays >= 30 }
];

function renderStatsPage() {
  const container = document.getElementById('page-stats');
  const childId = isViewAll() ? null : getSelectedChild();
  const stats = calculateStats(childId);

  const maxRate = Math.max(...stats.dailyRates.map(d => d.rate), 1);

  container.innerHTML = `
    <div class="card card-gradient stats-hero">
      <div class="hero-value">${stats.streak}일</div>
      <div class="hero-label">연속 달성 스트릭</div>
      <div class="stats-hero-grid">
        <div class="stats-hero-item">
          <div class="shi-value">${stats.weeklyRate}%</div>
          <div class="shi-label">주간 달성률</div>
        </div>
        <div class="stats-hero-item">
          <div class="shi-value">${stats.totalDone}</div>
          <div class="shi-label">총 완료</div>
        </div>
        <div class="stats-hero-item">
          <div class="shi-value">${stats.perfectDays}</div>
          <div class="shi-label">퍼펙트 데이</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">최근 7일 달성률</div>
      <div class="bar-chart">
        ${stats.dailyRates.map(d => `
          <div class="bar-item">
            <div class="bar-value">${d.rate}%</div>
            <div class="bar-fill" style="height: ${d.rate > 0 ? Math.max((d.rate / 100) * 100, 4) : 2}%;"></div>
            <div class="bar-label">${d.day}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="card">
      <div class="card-title">배지 (${BADGES.filter(b => b.check(stats)).length}/${BADGES.length})</div>
      <div class="badge-grid">
        ${BADGES.map(b => {
          const earned = b.check(stats);
          return `
            <div class="badge-item ${earned ? 'earned' : 'locked'}">
              <div class="badge-icon">${earned ? b.icon : '🔒'}</div>
              <div class="badge-name">${earned ? b.name : '???'}</div>
              <div class="badge-desc">${b.desc}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
