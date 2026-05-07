export default function Tabs({ activeRole, onChange }) {
  return (
    <div className="tabs">
      <button
        className={`tab-btn${activeRole === 'hr' ? ' active hr' : ''}`}
        onClick={() => onChange('hr')}
      >
        🧑‍💼 HR팀
      </button>
      <button
        className={`tab-btn${activeRole === 'dev' ? ' active dev' : ''}`}
        onClick={() => onChange('dev')}
      >
        💻 개발팀
      </button>
    </div>
  )
}
