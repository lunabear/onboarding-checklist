import { useState, useCallback } from 'react'
import { checklistData } from './data/checklist'
import Tabs from './components/Tabs'
import ProgressCard from './components/ProgressCard'
import Section from './components/Section'
import ChatWidget from './components/ChatWidget'

function loadChecked(role) {
  try { return JSON.parse(localStorage.getItem(`onboarding-${role}`) || '{}') }
  catch { return {} }
}

function saveChecked(role, state) {
  localStorage.setItem(`onboarding-${role}`, JSON.stringify(state))
}

export default function App() {
  const [activeRole, setActiveRole] = useState('hr')
  const [checked, setChecked] = useState({
    hr: loadChecked('hr'),
    dev: loadChecked('dev'),
  })

  const toggle = useCallback((role, taskId) => {
    setChecked(prev => {
      const next = { ...prev[role] }
      if (next[taskId]) delete next[taskId]
      else next[taskId] = true
      saveChecked(role, next)
      return { ...prev, [role]: next }
    })
  }, [])

  const reset = useCallback((role) => {
    if (!confirm('모든 체크를 초기화할까요?')) return
    saveChecked(role, {})
    setChecked(prev => ({ ...prev, [role]: {} }))
  }, [])

  const sections = checklistData[activeRole]
  const allTasks = sections.flatMap(s => s.tasks)
  const doneCount = allTasks.filter(t => checked[activeRole][t.id]).length

  return (
    <>
      <header>
        <h1>🗂 신규입사자 온보딩 체크리스트</h1>
        <p>직무를 선택하고 항목을 하나씩 완료해 보세요.</p>
      </header>

      <Tabs activeRole={activeRole} onChange={setActiveRole} />

      <div className="panel">
        <ProgressCard
          role={activeRole}
          done={doneCount}
          total={allTasks.length}
          onReset={() => reset(activeRole)}
        />
        {sections.map(section => (
          <Section
            key={section.id}
            role={activeRole}
            section={section}
            checked={checked[activeRole]}
            onToggle={(taskId) => toggle(activeRole, taskId)}
          />
        ))}
      </div>

      <ChatWidget />
    </>
  )
}
