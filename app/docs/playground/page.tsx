'use client'

import { useState, useRef, useEffect } from 'react'

type Message = {
  role: 'user' | 'assistant'
  content: string
}

const MODELS = ['neural-3-turbo', 'neural-3-opus', 'neural-2.5', 'neural-2']

export default function PlaygroundPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [model, setModel] = useState(MODELS[0])
  const [temp, setTemp] = useState(0.7)
  const [maxTokens, setMaxTokens] = useState(1024)
  const [systemPrompt, setSystemPrompt] = useState('You are a helpful AI assistant.')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async () => {
    if (!input.trim() || loading) return

    const userMsg: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          model,
          temperature: temp,
          max_tokens: maxTokens,
          system: systemPrompt,
        }),
      })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.content }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: '⚠️ Error connecting to API.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
          AI Playground
        </h1>
        <p className="text-[#8b949e]">Test and experiment with NeuralDocs models in real-time.</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_280px] gap-6">
        {/* Chat area */}
        <div className="flex flex-col rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117', minHeight: '60vh' }}>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: 'rgba(34,197,94,0.1)' }}>
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#22c55e" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                  </svg>
                </div>
                <p className="text-[#8b949e] text-sm">Start a conversation with {model}</p>
                <div className="mt-4 flex flex-wrap gap-2 justify-center">
                  {['Explain quantum computing', 'Write a Python function', 'Summarize this text'].map(s => (
                    <button key={s} onClick={() => setInput(s)}
                      className="text-xs px-3 py-1.5 rounded-full border border-[#21262d] text-[#8b949e] hover:border-[#30363d] hover:text-[#e6edf3] transition-all">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                )}
                <div className={`max-w-[80%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'text-[#e6edf3] rounded-br-sm'
                    : 'text-[#e6edf3] border border-[#21262d] rounded-bl-sm'
                }`}
                  style={{
                    background: msg.role === 'user' ? 'rgba(34,197,94,0.15)' : '#161b22',
                  }}>
                  <pre className="whitespace-pre-wrap font-sans" style={{ fontFamily: 'inherit' }}>
                    {msg.content}
                  </pre>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3 justify-start">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#21262d] rounded-bl-sm"
                  style={{ background: '#161b22' }}>
                  {[0, 1, 2].map(d => (
                    <div key={d} className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-bounce"
                      style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="border-t border-[#21262d] p-3">
            <div className="flex gap-2 items-end">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    send()
                  }
                }}
                placeholder="Send a message... (Enter to send, Shift+Enter for newline)"
                rows={1}
                className="flex-1 bg-[#161b22] border border-[#30363d] rounded-lg px-3 py-2.5 text-sm text-[#e6edf3] placeholder-[#484f58] resize-none focus:outline-none focus:border-[#22c55e] transition-colors"
                style={{ minHeight: 42, maxHeight: 200 }}
              />
              <button onClick={send} disabled={!input.trim() || loading}
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-40"
                style={{ background: '#22c55e', color: '#080c10' }}>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Settings panel */}
        <div className="space-y-4">
          <div className="rounded-xl border border-[#21262d] p-4" style={{ background: '#0d1117' }}>
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Parameters
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#8b949e] mb-1.5 block">Model</label>
                <select value={model} onChange={e => setModel(e.target.value)}
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-lg px-3 py-2 text-sm text-[#e6edf3] focus:outline-none focus:border-[#22c55e] transition-colors">
                  {MODELS.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>

              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="text-xs text-[#8b949e]">Temperature</label>
                  <span className="text-xs font-mono text-[#22c55e]">{temp}</span>
                </div>
                <input type="range" min={0} max={2} step={0.1} value={temp}
                  onChange={e => setTemp(parseFloat(e.target.value))}
                  className="w-full accent-green-500" />
              </div>

              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="text-xs text-[#8b949e]">Max tokens</label>
                  <span className="text-xs font-mono text-[#22c55e]">{maxTokens}</span>
                </div>
                <input type="range" min={64} max={4096} step={64} value={maxTokens}
                  onChange={e => setMaxTokens(parseInt(e.target.value))}
                  className="w-full accent-green-500" />
              </div>

              <div>
                <label className="text-xs text-[#8b949e] mb-1.5 block">System prompt</label>
                <textarea value={systemPrompt} onChange={e => setSystemPrompt(e.target.value)}
                  rows={3}
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-lg px-3 py-2 text-xs text-[#e6edf3] resize-none focus:outline-none focus:border-[#22c55e] transition-colors" />
              </div>

              {messages.length > 0 && (
                <button onClick={() => setMessages([])}
                  className="w-full px-3 py-2 text-xs border border-[#21262d] text-[#8b949e] rounded-lg hover:border-red-900 hover:text-red-400 transition-all">
                  Clear conversation
                </button>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-[#21262d] p-4" style={{ background: '#0d1117' }}>
            <h3 className="text-xs font-semibold text-[#484f58] mb-3 uppercase tracking-wider">Stats</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#8b949e]">Messages</span>
                <span className="font-mono text-[#e6edf3]">{messages.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8b949e]">Est. tokens</span>
                <span className="font-mono text-[#e6edf3]">
                  ~{messages.reduce((a, m) => a + m.content.split(' ').length, 0) * 1.3 | 0}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
