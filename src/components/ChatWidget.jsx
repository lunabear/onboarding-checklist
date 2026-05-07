import { useState, useRef, useEffect } from 'react'

const GEMINI_KEY = import.meta.env.VITE_GOOGLE_API_KEY
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`

const INITIAL_HISTORY = [
  {
    role: 'user',
    parts: [{ text: '너는 신규입사자 온보딩을 도와주는 친절한 AI 도우미야. 한국어로 답변해줘. 온보딩 체크리스트, 회사 적응, 업무 시작 관련 질문에 잘 답해줘.' }],
  },
  {
    role: 'model',
    parts: [{ text: '네, 알겠습니다! 온보딩 관련해서 무엇이든 도와드릴게요.' }],
  },
]

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'bot', text: '안녕하세요! 👋 온보딩 관련해서 궁금한 점이 있으면 편하게 물어보세요.' },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const historyRef = useRef([...INITIAL_HISTORY])
  const msgsEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    msgsEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const send = async () => {
    const text = input.trim()
    if (!text || loading) return

    setMessages(prev => [...prev, { role: 'user', text }])
    historyRef.current.push({ role: 'user', parts: [{ text }] })
    setInput('')
    setLoading(true)

    try {
      const res = await fetch(GEMINI_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: historyRef.current }),
      })
      if (!res.ok) throw new Error(`API 오류 (${res.status})`)
      const data = await res.json()
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '응답을 받지 못했어요.'
      historyRef.current.push({ role: 'model', parts: [{ text: reply }] })
      setMessages(prev => [...prev, { role: 'bot', text: reply }])
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: `오류가 발생했어요: ${err.message}` }])
    } finally {
      setLoading(false)
    }
  }

  const onKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  return (
    <>
      <button
        id="chat-fab"
        className={open ? 'open' : ''}
        aria-label="챗봇 열기"
        onClick={() => setOpen(o => !o)}
      >
        <span className="fab-icon">{open ? '✕' : '💬'}</span>
      </button>

      <div id="chat-window" className={open ? 'open' : ''} role="dialog" aria-label="AI 챗봇">
        <div className="chat-header">
          <span className="chat-header-dot" />
          <div className="chat-header-title">
            온보딩 도우미
            <div className="chat-header-sub">Gemini AI · 무엇이든 물어보세요</div>
          </div>
        </div>

        <div id="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role}`}>{m.text}</div>
          ))}
          {loading && <div className="msg bot typing">답변을 생성 중...</div>}
          <div ref={msgsEndRef} />
        </div>

        <div className="chat-input-row">
          <textarea
            ref={inputRef}
            id="chat-input"
            placeholder="메시지를 입력하세요..."
            rows={1}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <button id="chat-send" onClick={send} disabled={loading || !input.trim()}>➤</button>
        </div>
      </div>
    </>
  )
}
