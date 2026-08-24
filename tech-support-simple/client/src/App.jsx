import { useState } from 'react'

const API_URL = 'http://localhost:3001'

function Message({ message, onFeedback }) {
  const isAssistant = message.role === 'assistant'

  return (
    <article className={`message ${isAssistant ? 'message-assistant' : 'message-user'}`}>
      <p className="message-label">{isAssistant ? 'PBM assistant' : 'You'}</p>
      <div className="message-content">
        {message.content.split('\n').map((line, index) => (
          <p key={`${line}-${index}`}>{line}</p>
        ))}
      </div>
      {isAssistant && message.sources?.length > 0 && (
        <div className="sources">
          <span>Sources</span>
          {message.sources.map((source) => <a href="#knowledge-base" key={source}>{source}</a>)}
        </div>
      )}
      {isAssistant && <div className="feedback" aria-label="Rate this response">
        <button type="button" aria-label="Thumbs up" onClick={() => onFeedback(message.content, 'up')}>&#128077;</button>
        <button type="button" aria-label="Thumbs down" onClick={() => onFeedback(message.content, 'down')}>&#128078;</button>
      </div>}
    </article>
  )
}

export default function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const [isEscalating, setIsEscalating] = useState(false)
  const [ticket, setTicket] = useState('')
  const [error, setError] = useState('')

  async function sendMessage(event) {
    event.preventDefault()
    const content = input.trim()
    if (!content || isThinking || ticket) return

    const nextMessages = [...messages, { role: 'user', content }]
    setMessages(nextMessages)
    setInput('')
    setError('')
    setIsThinking(true)

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      })
      if (!response.ok) throw new Error('Chat request failed')
      const result = await response.json()
      setMessages([...nextMessages, {
        role: 'assistant',
        content: result.reply,
        sources: result.sources || [],
      }])
    } catch {
      setError('The support service is unavailable. Please try again or talk to a human.')
    } finally {
      setIsThinking(false)
    }
  }

  async function escalate() {
    if (ticket || isEscalating || isThinking) return
    setError('')
    setIsEscalating(true)

    try {
      const response = await fetch(`${API_URL}/api/escalate`, { method: 'POST' })
      if (!response.ok) throw new Error('Escalation request failed')
      const result = await response.json()
      setTicket(result.ticketId)
      setMessages([...messages, {
        role: 'assistant',
        content: `${result.ticketId}\n${result.message}`,
        sources: [],
      }])
    } catch {
      setError('The handoff service is unavailable. Please try again.')
    } finally {
      setIsEscalating(false)
    }
  }

  function logFeedback(content, rating) {
    console.log('Support response feedback', { content, rating })
  }

  return (
    <main className="app-shell">
      <section className="chat-card" aria-label="PBM IT support chat">
        <header className="chat-header">
          <div>
            <p className="eyebrow">PBM / IT SERVICE DESK</p>
            <h1>How can we get you unstuck?</h1>
            <p className="intro">Describe the problem in your own words. We will start with the simplest next step.</p>
          </div>
          <span className="status"><i /> Online</span>
        </header>

        <div className="messages" aria-live="polite">
          {messages.length === 0 && <p className="empty-state">Try “my printer is offline” to begin.</p>}
          {messages.map((message, index) => (
            <Message
              message={message}
              onFeedback={logFeedback}
              key={`${message.role}-${index}`}
            />
          ))}
          {isThinking && <p className="thinking"><span /><span /><span /> Thinking through the next step</p>}
          {error && <p className="error-message">{error}</p>}
        </div>

        <form className="composer" onSubmit={sendMessage}>
          <label htmlFor="problem">Your IT problem</label>
          <div className="composer-row">
            <input
              id="problem"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="e.g. my VPN will not connect"
              disabled={isThinking || Boolean(ticket)}
            />
            <button type="submit" disabled={isThinking || Boolean(ticket) || !input.trim()}>Send <span aria-hidden="true">↗</span></button>
          </div>
        </form>

        <button
          type="button"
          className="human-button"
          onClick={escalate}
          disabled={Boolean(ticket) || isEscalating || isThinking}
        >
          {ticket ? 'Handoff complete' : isEscalating ? 'Connecting...' : 'Talk to a human'}
          <span aria-hidden="true">→</span>
        </button>
      </section>
    </main>
  )
}
