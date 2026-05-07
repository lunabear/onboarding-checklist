import { useState } from 'react'
import TaskItem from './TaskItem'

export default function Section({ role, section, checked, onToggle }) {
  const [collapsed, setCollapsed] = useState(false)
  const done = section.tasks.filter(t => checked[t.id]).length
  const total = section.tasks.length

  return (
    <div className={`section ${role}${collapsed ? ' collapsed' : ''}`}>
      <div className="section-header" onClick={() => setCollapsed(c => !c)}>
        <span className="section-icon">{section.icon}</span>
        <span className="section-title">{section.title}</span>
        <span className="section-badge">{done}/{total}</span>
        <span className="section-chevron">▼</span>
      </div>
      {!collapsed && (
        <ul className="task-list">
          {section.tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              checked={!!checked[task.id]}
              onToggle={onToggle}
            />
          ))}
        </ul>
      )}
    </div>
  )
}
