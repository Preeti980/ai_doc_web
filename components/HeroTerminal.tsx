'use client'

import { useState, useEffect } from 'react'

const lines = [
  { text: '$ npm install @neuraldocs/sdk', type: 'cmd' },
  { text: '✓ Installed 1 package', type: 'success' },
  { text: '', type: 'blank' },
  { text: '$ node', type: 'cmd' },
  { text: "const { NeuralAI } = require('@neuraldocs/sdk')", type: 'code' },
  { text: "const ai = new NeuralAI({ apiKey: process.env.NEURAL_KEY })", type: 'code' },
  { text: '', type: 'blank' },
  { text: 'const response = await ai.chat.complete({', type: 'code' },
  { text: "  model: 'neural-3-turbo',", type: 'code' },
  { text: "  messages: [{ role: 'user', content: 'Hello!' }]", type: 'code' },
  { text: '})', type: 'code' },
  { text: '', type: 'blank' },
  { text: "// → { id: 'msg_01X...', content: 'Hello! How can I help?' }", type: 'comment' },
]

const typeColors: Record<string, string> = {
  cmd: '#22c55e',
  success: '#4ade80',
  code: '#e6edf3',
  comment: '#8b949e',
  blank: 'transparent',
}

export default function HeroTerminal() {
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(v => {
        if (v >= lines.length) {
          clearInterval(timer)
          return v
        }
        return v + 1
      })
    }, 120)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="rounded-xl overflow-hidden border border-[#21262d]"
      style={{ background: '#0d1117', boxShadow: '0 0 60px rgba(34,197,94,0.08), 0 20px 60px rgba(0,0,0,0.5)' }}>
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#21262d]"
        style={{ background: '#161b22' }}>
        <div className="w-3 h-3 rounded-full bg-red-500 opacity-80" />
        <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-80" />
        <div className="w-3 h-3 rounded-full bg-green-500 opacity-80" />
        <span className="ml-3 text-xs text-[#484f58] font-mono">terminal</span>
        <div className="ml-auto flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs text-[#484f58]">live</span>
        </div>
      </div>

      <div className="p-6 font-mono text-sm leading-7 min-h-[300px]">
        {lines.slice(0, visible).map((line, i) => (
          <div key={i} style={{ color: typeColors[line.type] }}>
            {line.text || '\u00a0'}
          </div>
        ))}
        {visible < lines.length && (
          <span className="cursor-blink" />
        )}
      </div>
    </div>
  )
}
