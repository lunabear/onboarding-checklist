import { TAG_LABELS } from '../data/checklist'

export default function TaskItem({ task, checked, onToggle }) {
  return (
    <li
      className={`task-item${checked ? ' done' : ''}`}
      onClick={() => onToggle(task.id)}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(task.id)}
        onClick={e => e.stopPropagation()}
      />
      <div className="task-content">
        <div className="task-label">{task.label}</div>
        {task.note && <div className="task-note">{task.note}</div>}
      </div>
      <span className={`task-tag tag-${task.tag}`}>{TAG_LABELS[task.tag]}</span>
    </li>
  )
}
