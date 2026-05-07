const CIRCUM = 188.5

export default function ProgressCard({ role, done, total, onReset }) {
  const pct = total ? Math.round((done / total) * 100) : 0
  const offset = CIRCUM - (CIRCUM * pct) / 100
  const complete = pct === 100 && total > 0

  return (
    <>
      {complete && (
        <div className="complete-banner">
          {role === 'hr'
            ? '🎉 HR 온보딩 완료! 멋진 출발이에요!'
            : '🎉 개발팀 온보딩 완료! 첫 커밋을 날려볼 시간이에요!'}
        </div>
      )}
      <div className="progress-card">
        <div className="progress-ring">
          <svg width="72" height="72" viewBox="0 0 72 72">
            <circle className="track" cx="36" cy="36" r="30" />
            <circle
              className={`fill ${role}`}
              cx="36" cy="36" r="30"
              strokeDasharray={CIRCUM}
              strokeDashoffset={offset}
            />
          </svg>
          <span className="pct">{pct}%</span>
        </div>
        <div className="progress-info">
          <h2>진행률</h2>
          <p>{done} / {total} 항목 완료</p>
        </div>
        <button className="reset-btn" onClick={onReset}>초기화</button>
      </div>
    </>
  )
}
