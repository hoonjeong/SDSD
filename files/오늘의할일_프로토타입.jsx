import { useState } from "react";

const MOCK_DATA = {
  child: "서윤",
  today: "2026년 3월 2일 (월)",
  tasks: [
    { id: 1, text: "수학 숫제 풀기", corrected: "수학 숙제 풀기", done: true, time: "오후 3:30" },
    { id: 2, text: "일기 쓰기", corrected: null, done: true, time: "오후 4:00" },
    { id: 3, text: "영어 단어 10개 외우기", corrected: null, done: false, time: "오후 5:00" },
    { id: 4, text: "피아노 연습 30분", corrected: null, done: false, time: "오후 6:00" },
    { id: 5, text: "책 읽기 (20쪽)", corrected: null, done: false, time: "오후 7:00" },
  ],
  tomorrow: [
    { id: 6, text: "국어 받아쓰기 연습", done: false },
    { id: 7, text: "줄넘기 100번", done: false },
    { id: 8, text: "그림일기 그리기", done: false },
  ],
  streak: 7,
  weeklyRate: 78,
  badges: ["🌟", "📚", "🎯", "🔥"],
};

const screens = ["home", "upload", "analyze", "checklist", "calendar", "stats"];

export default function App() {
  const [screen, setScreen] = useState("home");
  const [tasks, setTasks] = useState(MOCK_DATA.tasks);
  const [uploadStep, setUploadStep] = useState(0);
  const [analyzeStep, setAnalyzeStep] = useState(0);

  const completedCount = tasks.filter((t) => t.done).length;
  const totalCount = tasks.length;
  const progress = Math.round((completedCount / totalCount) * 100);

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const goTo = (s) => {
    setScreen(s);
    if (s === "upload") setUploadStep(0);
    if (s === "analyze") setAnalyzeStep(0);
  };

  const startAnalyze = () => {
    setAnalyzeStep(1);
    setTimeout(() => setAnalyzeStep(2), 1500);
    setTimeout(() => setAnalyzeStep(3), 3000);
    setTimeout(() => setAnalyzeStep(4), 4200);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#FAFBFE", fontFamily: "'Noto Sans KR', -apple-system, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700;900&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #A855F7 100%)",
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 4px 20px rgba(79,70,229,0.3)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "24px" }}>📝</span>
          <span style={{ color: "white", fontSize: "18px", fontWeight: 700, letterSpacing: "-0.5px" }}>오늘의 할일</span>
        </div>
        <div style={{
          background: "rgba(255,255,255,0.2)",
          borderRadius: "20px",
          padding: "4px 12px",
          color: "white",
          fontSize: "13px",
          fontWeight: 500,
          backdropFilter: "blur(10px)",
        }}>
          {MOCK_DATA.child} 🔥{MOCK_DATA.streak}일 연속
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: "480px", margin: "0 auto", padding: "0 16px 100px" }}>

        {/* ===== HOME ===== */}
        {screen === "home" && (
          <div>
            {/* Today Card */}
            <div style={{
              margin: "20px 0 16px",
              background: "white",
              borderRadius: "20px",
              padding: "24px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <div>
                  <div style={{ fontSize: "13px", color: "#94A3B8", fontWeight: 500 }}>TODAY</div>
                  <div style={{ fontSize: "18px", fontWeight: 700, color: "#1E293B", marginTop: "2px" }}>{MOCK_DATA.today}</div>
                </div>
                <div style={{
                  width: "56px", height: "56px",
                  borderRadius: "50%",
                  background: `conic-gradient(#4F46E5 ${progress}%, #EEF2FF ${progress}%)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  position: "relative",
                }}>
                  <div style={{
                    width: "44px", height: "44px", borderRadius: "50%",
                    background: "white", display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "14px", fontWeight: 700, color: "#4F46E5"
                  }}>
                    {progress}%
                  </div>
                </div>
              </div>

              <div style={{ fontSize: "14px", color: "#64748B", marginBottom: "4px" }}>
                {completedCount}/{totalCount}개 완료
              </div>
              <div style={{
                height: "8px", background: "#EEF2FF", borderRadius: "4px", overflow: "hidden"
              }}>
                <div style={{
                  height: "100%",
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #4F46E5, #7C3AED)",
                  borderRadius: "4px",
                  transition: "width 0.5s ease",
                }} />
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "20px" }}>
              <button onClick={() => goTo("upload")} style={{
                border: "none", borderRadius: "16px", padding: "20px 16px",
                background: "linear-gradient(135deg, #F0ABFC 0%, #C084FC 100%)",
                cursor: "pointer", textAlign: "left",
                boxShadow: "0 4px 12px rgba(192,132,252,0.3)",
              }}>
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>📸</div>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "white" }}>사진 업로드</div>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.8)", marginTop: "2px" }}>노트 사진 찍기</div>
              </button>
              <button onClick={() => goTo("checklist")} style={{
                border: "none", borderRadius: "16px", padding: "20px 16px",
                background: "linear-gradient(135deg, #67E8F9 0%, #22D3EE 100%)",
                cursor: "pointer", textAlign: "left",
                boxShadow: "0 4px 12px rgba(34,211,238,0.3)",
              }}>
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>✅</div>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "white" }}>오늘의 할일</div>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.8)", marginTop: "2px" }}>체크하러 가기</div>
              </button>
            </div>

            {/* Today's Tasks Preview */}
            <div style={{
              background: "white", borderRadius: "20px", padding: "20px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
              marginBottom: "16px",
            }}>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#1E293B", marginBottom: "14px" }}>
                📋 오늘 할일 미리보기
              </div>
              {tasks.slice(0, 3).map((task) => (
                <div key={task.id} onClick={() => toggleTask(task.id)} style={{
                  display: "flex", alignItems: "center", gap: "10px",
                  padding: "10px 0",
                  borderBottom: "1px solid #F1F5F9",
                  cursor: "pointer",
                }}>
                  <div style={{
                    width: "22px", height: "22px", borderRadius: "6px",
                    border: task.done ? "none" : "2px solid #CBD5E1",
                    background: task.done ? "linear-gradient(135deg, #4F46E5, #7C3AED)" : "white",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                    transition: "all 0.2s ease",
                  }}>
                    {task.done && <span style={{ color: "white", fontSize: "12px" }}>✓</span>}
                  </div>
                  <span style={{
                    fontSize: "14px",
                    color: task.done ? "#94A3B8" : "#334155",
                    textDecoration: task.done ? "line-through" : "none",
                    fontWeight: task.done ? 400 : 500,
                  }}>
                    {task.corrected || task.text}
                  </span>
                </div>
              ))}
              <button onClick={() => goTo("checklist")} style={{
                width: "100%", border: "none", background: "#F8FAFC",
                borderRadius: "10px", padding: "10px", marginTop: "12px",
                fontSize: "13px", color: "#64748B", fontWeight: 500, cursor: "pointer",
              }}>
                전체 보기 →
              </button>
            </div>

            {/* Streak & Badges */}
            <div style={{
              background: "white", borderRadius: "20px", padding: "20px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#1E293B", marginBottom: "14px" }}>
                🏆 이번 주 성취
              </div>
              <div style={{ display: "flex", gap: "16px", marginBottom: "12px" }}>
                <div style={{ textAlign: "center", flex: 1 }}>
                  <div style={{ fontSize: "28px", fontWeight: 900, color: "#4F46E5" }}>🔥 {MOCK_DATA.streak}</div>
                  <div style={{ fontSize: "11px", color: "#94A3B8", marginTop: "2px" }}>연속 달성</div>
                </div>
                <div style={{ textAlign: "center", flex: 1 }}>
                  <div style={{ fontSize: "28px", fontWeight: 900, color: "#7C3AED" }}>{MOCK_DATA.weeklyRate}%</div>
                  <div style={{ fontSize: "11px", color: "#94A3B8", marginTop: "2px" }}>주간 달성률</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                {MOCK_DATA.badges.map((b, i) => (
                  <div key={i} style={{
                    width: "40px", height: "40px", borderRadius: "12px",
                    background: "#F8FAFC", display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "20px",
                  }}>{b}</div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== UPLOAD ===== */}
        {screen === "upload" && (
          <div>
            <div style={{
              margin: "20px 0 16px",
              background: "white", borderRadius: "20px", padding: "24px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1E293B", marginBottom: "8px" }}>
                📸 노트 사진 업로드
              </div>
              <div style={{ fontSize: "13px", color: "#94A3B8", marginBottom: "20px" }}>
                아이가 작성한 할일 노트를 사진으로 찍어주세요
              </div>

              {uploadStep === 0 && (
                <div>
                  <div onClick={() => setUploadStep(1)} style={{
                    border: "2px dashed #C7D2FE",
                    borderRadius: "16px",
                    padding: "40px 20px",
                    textAlign: "center",
                    cursor: "pointer",
                    background: "#FAFAFE",
                    transition: "all 0.2s",
                  }}>
                    <div style={{ fontSize: "48px", marginBottom: "12px" }}>📷</div>
                    <div style={{ fontSize: "15px", fontWeight: 600, color: "#4F46E5" }}>카메라로 촬영하기</div>
                    <div style={{ fontSize: "12px", color: "#94A3B8", marginTop: "4px" }}>탭하여 카메라 열기</div>
                  </div>
                  <div style={{ textAlign: "center", margin: "12px 0", fontSize: "12px", color: "#CBD5E1" }}>또는</div>
                  <div onClick={() => setUploadStep(1)} style={{
                    border: "1px solid #E2E8F0",
                    borderRadius: "12px",
                    padding: "14px",
                    textAlign: "center",
                    cursor: "pointer",
                  }}>
                    <span style={{ fontSize: "14px", color: "#64748B" }}>🖼️ 갤러리에서 선택</span>
                  </div>
                </div>
              )}

              {uploadStep === 1 && (
                <div>
                  <div style={{
                    borderRadius: "16px",
                    overflow: "hidden",
                    background: "#FFF8E1",
                    padding: "20px",
                    marginBottom: "16px",
                    border: "1px solid #FFE082",
                  }}>
                    <div style={{ textAlign: "center", marginBottom: "12px" }}>
                      <span style={{ fontSize: "13px", fontWeight: 600, color: "#F59E0B" }}>📋 미리보기</span>
                    </div>
                    <div style={{
                      background: "white",
                      borderRadius: "8px",
                      padding: "20px",
                      fontFamily: "'Nanum Pen Script', cursive",
                      fontSize: "18px",
                      lineHeight: "2",
                      color: "#1E293B",
                      border: "1px solid #FEF3C7",
                    }}>
                      <div style={{ color: "#E11D48", fontWeight: "bold", fontSize: "16px" }}>3월 2일 (월)</div>
                      <div>1. 수학 숫제 풀기 ✏️</div>
                      <div>2. 일기 쓰기</div>
                      <div>3. 영어 단어 10개 외우기</div>
                      <div>4. 피아노 연습 30분</div>
                      <div>5. 책 읽기 (20쪽)</div>
                      <div style={{ marginTop: "12px", color: "#E11D48", fontWeight: "bold", fontSize: "16px" }}>3월 3일 (화)</div>
                      <div>1. 국어 바다쓰기 연습</div>
                      <div>2. 줄넘기 100번</div>
                      <div>3. 그림일기 그리기</div>
                    </div>
                  </div>
                  <button onClick={() => { goTo("analyze"); startAnalyze(); }} style={{
                    width: "100%", border: "none",
                    background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
                    color: "white", borderRadius: "14px", padding: "16px",
                    fontSize: "15px", fontWeight: 600, cursor: "pointer",
                    boxShadow: "0 4px 12px rgba(79,70,229,0.3)",
                  }}>
                    🤖 AI 분석 시작하기
                  </button>
                </div>
              )}
            </div>

            <div style={{
              background: "#F0F9FF", borderRadius: "12px", padding: "14px 16px",
              border: "1px solid #BAE6FD",
            }}>
              <div style={{ fontSize: "13px", color: "#0369A1", fontWeight: 500 }}>💡 촬영 팁</div>
              <div style={{ fontSize: "12px", color: "#0284C7", marginTop: "4px", lineHeight: "1.6" }}>
                밝은 곳에서 노트가 잘 보이도록 촬영해주세요. 여러 날짜를 한 번에 적어도 AI가 자동으로 분류합니다.
              </div>
            </div>
          </div>
        )}

        {/* ===== ANALYZE ===== */}
        {screen === "analyze" && (
          <div>
            <div style={{
              margin: "20px 0 16px",
              background: "white", borderRadius: "20px", padding: "24px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1E293B", marginBottom: "20px" }}>
                🤖 AI 분석 중...
              </div>

              {[
                { step: 1, icon: "🔍", label: "손글씨 인식 중...", done: "손글씨 인식 완료" },
                { step: 2, icon: "📅", label: "날짜 분석 중...", done: "2개 날짜 발견 (3/2, 3/3)" },
                { step: 3, icon: "📋", label: "할일 항목 정리 중...", done: "8개 할일 항목 추출" },
                { step: 4, icon: "✨", label: "맞춤법 검사 중...", done: "2건 자동 수정 완료" },
              ].map((item) => (
                <div key={item.step} style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  padding: "12px 0",
                  borderBottom: "1px solid #F1F5F9",
                  opacity: analyzeStep >= item.step ? 1 : 0.3,
                  transition: "opacity 0.5s ease",
                }}>
                  <div style={{
                    width: "36px", height: "36px", borderRadius: "10px",
                    background: analyzeStep > item.step ? "#ECFDF5" : analyzeStep === item.step ? "#EEF2FF" : "#F8FAFC",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "18px",
                  }}>
                    {analyzeStep > item.step ? "✅" : item.icon}
                  </div>
                  <div>
                    <div style={{
                      fontSize: "14px", fontWeight: 500,
                      color: analyzeStep > item.step ? "#10B981" : analyzeStep === item.step ? "#4F46E5" : "#94A3B8",
                    }}>
                      {analyzeStep > item.step ? item.done : analyzeStep === item.step ? item.label : item.label}
                    </div>
                  </div>
                  {analyzeStep === item.step && (
                    <div style={{ marginLeft: "auto" }}>
                      <div style={{
                        width: "20px", height: "20px",
                        border: "2px solid #4F46E5",
                        borderTop: "2px solid transparent",
                        borderRadius: "50%",
                        animation: "spin 1s linear infinite",
                      }} />
                    </div>
                  )}
                </div>
              ))}

              {analyzeStep >= 4 && (
                <div style={{ marginTop: "20px" }}>
                  <div style={{
                    background: "#F0FDF4", borderRadius: "12px", padding: "14px",
                    border: "1px solid #BBF7D0", marginBottom: "16px",
                  }}>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#16A34A", marginBottom: "8px" }}>
                      ✨ 자동 수정 내역
                    </div>
                    <div style={{ fontSize: "12px", color: "#15803D", lineHeight: "1.8" }}>
                      <span style={{ textDecoration: "line-through", color: "#DC2626" }}>수학 숫제</span> → <span style={{ fontWeight: 600 }}>수학 숙제</span><br/>
                      <span style={{ textDecoration: "line-through", color: "#DC2626" }}>바다쓰기</span> → <span style={{ fontWeight: 600 }}>받아쓰기</span>
                    </div>
                  </div>
                  <button onClick={() => goTo("checklist")} style={{
                    width: "100%", border: "none",
                    background: "linear-gradient(135deg, #10B981, #059669)",
                    color: "white", borderRadius: "14px", padding: "16px",
                    fontSize: "15px", fontWeight: 600, cursor: "pointer",
                    boxShadow: "0 4px 12px rgba(16,185,129,0.3)",
                  }}>
                    ✅ 확인하고 체크리스트 만들기
                  </button>
                </div>
              )}
            </div>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {/* ===== CHECKLIST ===== */}
        {screen === "checklist" && (
          <div>
            <div style={{
              margin: "20px 0 16px",
              background: "white", borderRadius: "20px", padding: "24px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div>
                  <div style={{ fontSize: "18px", fontWeight: 700, color: "#1E293B" }}>✅ 오늘의 할일</div>
                  <div style={{ fontSize: "13px", color: "#94A3B8", marginTop: "2px" }}>{MOCK_DATA.today}</div>
                </div>
                <div style={{
                  background: progress === 100 ? "#ECFDF5" : "#EEF2FF",
                  borderRadius: "20px",
                  padding: "6px 14px",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: progress === 100 ? "#059669" : "#4F46E5",
                }}>
                  {completedCount}/{totalCount}
                </div>
              </div>

              {tasks.map((task, i) => (
                <div key={task.id} onClick={() => toggleTask(task.id)} style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  padding: "14px",
                  marginBottom: "8px",
                  borderRadius: "14px",
                  background: task.done ? "#FAFAFE" : "#FFFFFF",
                  border: task.done ? "1px solid #E2E8F0" : "1px solid #E2E8F0",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}>
                  <div style={{
                    width: "28px", height: "28px", borderRadius: "8px",
                    border: task.done ? "none" : "2px solid #C7D2FE",
                    background: task.done ? "linear-gradient(135deg, #4F46E5, #7C3AED)" : "white",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                    transition: "all 0.3s ease",
                    boxShadow: task.done ? "0 2px 8px rgba(79,70,229,0.3)" : "none",
                  }}>
                    {task.done && <span style={{ color: "white", fontSize: "14px", fontWeight: 700 }}>✓</span>}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: "15px",
                      fontWeight: task.done ? 400 : 600,
                      color: task.done ? "#94A3B8" : "#1E293B",
                      textDecoration: task.done ? "line-through" : "none",
                    }}>
                      {task.corrected || task.text}
                    </div>
                    {task.corrected && (
                      <div style={{ fontSize: "11px", color: "#F59E0B", marginTop: "2px" }}>
                        ✏️ 맞춤법 수정: {task.text}
                      </div>
                    )}
                  </div>
                  {task.done && <span style={{ fontSize: "20px" }}>🎉</span>}
                </div>
              ))}

              {progress === 100 && (
                <div style={{
                  marginTop: "16px",
                  background: "linear-gradient(135deg, #FEF3C7, #FDE68A)",
                  borderRadius: "14px",
                  padding: "20px",
                  textAlign: "center",
                }}>
                  <div style={{ fontSize: "32px", marginBottom: "8px" }}>🎊</div>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: "#92400E" }}>
                    오늘의 할일 모두 완료!
                  </div>
                  <div style={{ fontSize: "13px", color: "#A16207", marginTop: "4px" }}>
                    {MOCK_DATA.streak + 1}일 연속 달성! 대단해요! 🌟
                  </div>
                </div>
              )}
            </div>

            {/* Tomorrow Preview */}
            <div style={{
              background: "white", borderRadius: "20px", padding: "20px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#1E293B", marginBottom: "14px" }}>
                📅 내일 할일 (3월 3일)
              </div>
              {MOCK_DATA.tomorrow.map((task) => (
                <div key={task.id} style={{
                  display: "flex", alignItems: "center", gap: "10px",
                  padding: "10px 0",
                  borderBottom: "1px solid #F1F5F9",
                }}>
                  <div style={{
                    width: "22px", height: "22px", borderRadius: "6px",
                    border: "2px solid #E2E8F0",
                    flexShrink: 0,
                  }} />
                  <span style={{ fontSize: "14px", color: "#64748B" }}>{task.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== CALENDAR ===== */}
        {screen === "calendar" && (
          <div>
            <div style={{
              margin: "20px 0 16px",
              background: "white", borderRadius: "20px", padding: "24px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1E293B", marginBottom: "20px" }}>
                📅 2026년 3월
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px", textAlign: "center" }}>
                {["일", "월", "화", "수", "목", "금", "토"].map((d) => (
                  <div key={d} style={{ fontSize: "12px", color: "#94A3B8", fontWeight: 600, padding: "8px 0" }}>{d}</div>
                ))}
                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                  const isToday = day === 2;
                  const hasTasks = [1, 2, 3, 4, 5].includes(day);
                  const completed = day === 1 ? 100 : day === 2 ? progress : day < 2 ? 100 : 0;
                  return (
                    <div key={day} style={{
                      padding: "6px 2px",
                      borderRadius: "10px",
                      background: isToday ? "#EEF2FF" : "transparent",
                      border: isToday ? "2px solid #4F46E5" : "2px solid transparent",
                      position: "relative",
                    }}>
                      <div style={{
                        fontSize: "14px",
                        fontWeight: isToday ? 700 : 400,
                        color: isToday ? "#4F46E5" : hasTasks ? "#1E293B" : "#CBD5E1",
                      }}>{day}</div>
                      {hasTasks && day <= 2 && (
                        <div style={{
                          width: "6px", height: "6px", borderRadius: "50%",
                          background: completed === 100 ? "#10B981" : "#F59E0B",
                          margin: "2px auto 0",
                        }} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{
              background: "white", borderRadius: "20px", padding: "20px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#1E293B", marginBottom: "14px" }}>
                📊 이번 주 요약
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                {["월", "화", "수", "목", "금"].map((d, i) => (
                  <div key={d} style={{
                    flex: 1, textAlign: "center",
                    padding: "12px 4px",
                    borderRadius: "10px",
                    background: i === 0 ? "#EEF2FF" : "#F8FAFC",
                  }}>
                    <div style={{ fontSize: "11px", color: "#94A3B8", marginBottom: "4px" }}>{d}</div>
                    <div style={{ fontSize: "18px" }}>
                      {i === 0 ? "🔥" : "⬜"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== STATS ===== */}
        {screen === "stats" && (
          <div>
            <div style={{
              margin: "20px 0 16px",
              background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
              borderRadius: "20px", padding: "24px",
              color: "white",
              boxShadow: "0 4px 20px rgba(79,70,229,0.3)",
            }}>
              <div style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px" }}>🏆 성취 대시보드</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                {[
                  { label: "연속 달성", value: `${MOCK_DATA.streak}일`, icon: "🔥" },
                  { label: "주간 달성률", value: `${MOCK_DATA.weeklyRate}%`, icon: "📊" },
                  { label: "총 완료", value: "142개", icon: "✅" },
                ].map((stat) => (
                  <div key={stat.label} style={{
                    background: "rgba(255,255,255,0.15)",
                    borderRadius: "14px",
                    padding: "14px 8px",
                    textAlign: "center",
                    backdropFilter: "blur(10px)",
                  }}>
                    <div style={{ fontSize: "20px", marginBottom: "4px" }}>{stat.icon}</div>
                    <div style={{ fontSize: "18px", fontWeight: 700 }}>{stat.value}</div>
                    <div style={{ fontSize: "11px", opacity: 0.8, marginTop: "2px" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Chart */}
            <div style={{
              background: "white", borderRadius: "20px", padding: "20px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
              marginBottom: "16px",
            }}>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#1E293B", marginBottom: "16px" }}>
                📈 최근 7일 달성률
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: "8px", height: "120px" }}>
                {[90, 100, 60, 80, 100, 100, progress].map((val, i) => (
                  <div key={i} style={{ flex: 1, textAlign: "center" }}>
                    <div style={{
                      height: `${val * 0.9}px`,
                      background: i === 6
                        ? "linear-gradient(180deg, #4F46E5, #7C3AED)"
                        : val === 100 ? "#10B981" : "#E2E8F0",
                      borderRadius: "6px 6px 0 0",
                      transition: "height 0.5s ease",
                      minHeight: "8px",
                    }} />
                    <div style={{ fontSize: "10px", color: "#94A3B8", marginTop: "6px" }}>
                      {["월", "화", "수", "목", "금", "토", "일"][i]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Badges */}
            <div style={{
              background: "white", borderRadius: "20px", padding: "20px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#1E293B", marginBottom: "14px" }}>
                🎖️ 획득 배지
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
                {[
                  { emoji: "🌟", name: "첫 완료", desc: "첫 할일 달성" },
                  { emoji: "📚", name: "독서왕", desc: "7일 연속 독서" },
                  { emoji: "🎯", name: "완벽주의", desc: "100% 달성 5회" },
                  { emoji: "🔥", name: "불꽃 연속", desc: "7일 연속 달성" },
                  { emoji: "✍️", name: "글쓰기장인", desc: "일기 30일 연속" },
                  { emoji: "🎹", name: "음악가", desc: "피아노 연습 완료" },
                  { emoji: "🔒", name: "???", desc: "도전해보세요!" },
                  { emoji: "🔒", name: "???", desc: "도전해보세요!" },
                ].map((badge, i) => (
                  <div key={i} style={{
                    textAlign: "center",
                    padding: "12px 4px",
                    borderRadius: "12px",
                    background: i < 6 ? "#FAFAFE" : "#F1F5F9",
                    opacity: i < 6 ? 1 : 0.5,
                  }}>
                    <div style={{ fontSize: "28px", marginBottom: "4px" }}>{badge.emoji}</div>
                    <div style={{ fontSize: "11px", fontWeight: 600, color: "#334155" }}>{badge.name}</div>
                    <div style={{ fontSize: "9px", color: "#94A3B8", marginTop: "2px" }}>{badge.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: "white",
        borderTop: "1px solid #F1F5F9",
        display: "flex",
        padding: "8px 0 env(safe-area-inset-bottom, 8px)",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.05)",
        zIndex: 100,
      }}>
        {[
          { id: "home", icon: "🏠", label: "홈" },
          { id: "upload", icon: "📸", label: "업로드" },
          { id: "checklist", icon: "✅", label: "할일" },
          { id: "calendar", icon: "📅", label: "캘린더" },
          { id: "stats", icon: "🏆", label: "성취" },
        ].map((item) => (
          <button key={item.id} onClick={() => goTo(item.id)} style={{
            flex: 1, border: "none", background: "none",
            padding: "8px 0",
            cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: "2px",
          }}>
            <span style={{
              fontSize: "22px",
              filter: screen === item.id ? "none" : "grayscale(0.5)",
              opacity: screen === item.id ? 1 : 0.6,
            }}>{item.icon}</span>
            <span style={{
              fontSize: "10px",
              fontWeight: screen === item.id ? 700 : 400,
              color: screen === item.id ? "#4F46E5" : "#94A3B8",
            }}>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
