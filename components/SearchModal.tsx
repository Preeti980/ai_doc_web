'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

const searchIndex = [
  { title: 'Introduction', href: '/docs', section: 'Getting Started', desc: 'Welcome to NeuralDocs' },
  { title: 'Quick Start', href: '/docs/quickstart', section: 'Getting Started', desc: 'Make your first API call' },
  { title: 'Authentication', href: '/docs/authentication', section: 'Getting Started', desc: 'API keys and security' },
  { title: 'SDKs & Libraries', href: '/docs/sdks', section: 'Getting Started', desc: 'Node.js, Python, Go, Ruby' },
  { title: 'Chat Completions', href: '/docs/chat', section: 'Core APIs', desc: 'Generate conversational responses' },
  { title: 'Streaming', href: '/docs/streaming', section: 'Core APIs', desc: 'Real-time token streaming with SSE' },
  { title: 'Embeddings', href: '/docs/embeddings', section: 'Core APIs', desc: 'Semantic search and vector similarity' },
  { title: 'Vision API', href: '/docs/vision', section: 'Core APIs', desc: 'Analyze images with AI' },
  { title: 'Function Calling', href: '/docs/function-calling', section: 'Advanced', desc: 'Give models access to your tools' },
  { title: 'Fine-tuning', href: '/docs/fine-tuning', section: 'Advanced', desc: 'Train custom model checkpoints' },
  { title: 'Batch API', href: '/docs/batch', section: 'Advanced', desc: 'Process large volumes at 50% off' },
  { title: 'Playground', href: '/docs/playground', section: 'Advanced', desc: 'Interactive AI playground' },
  { title: 'API Reference', href: '/docs/api-reference', section: 'Reference', desc: 'Full REST API reference' },
  { title: 'Models', href: '/docs/models', section: 'Reference', desc: 'Available models and capabilities' },
  { title: 'Rate Limits', href: '/docs/rate-limits', section: 'Reference', desc: 'Limits and retry strategies' },
  { title: 'Error Codes', href: '/docs/errors', section: 'Reference', desc: 'HTTP status codes and error types' },
  { title: 'Changelog', href: '/docs/changelog', section: 'Reference', desc: 'Recent API updates' },
]

export default function SearchModal() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const results = query.trim()
    ? searchIndex.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.desc.toLowerCase().includes(query.toLowerCase()) ||
        item.section.toLowerCase().includes(query.toLowerCase())
      )
    : searchIndex.slice(0, 8)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen(o => !o)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelected(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => {
    setSelected(0)
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)) }
    if (e.key === 'Enter' && results[selected]) {
      router.push(results[selected].href)
      setOpen(false)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4"
      style={{ background: 'rgba(8,12,16,0.8)', backdropFilter: 'blur(8px)' }}
      onClick={() => setOpen(false)}>
      <div className="w-full max-w-xl rounded-xl border border-[#30363d] overflow-hidden shadow-2xl"
        style={{ background: '#0d1117' }}
        onClick={e => e.stopPropagation()}>

        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#21262d]">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#484f58" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search documentation..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-sm text-[#e6edf3] placeholder-[#484f58] outline-none"
          />
          <kbd className="text-xs text-[#484f58] border border-[#21262d] rounded px-1.5 py-0.5">Esc</kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto py-2">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[#484f58]">No results for "{query}"</div>
          ) : (
            results.map((item, i) => (
              <button key={item.href}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                  i === selected ? 'bg-[#161b22]' : 'hover:bg-[#161b22]'
                }`}
                onMouseEnter={() => setSelected(i)}
                onClick={() => { router.push(item.href); setOpen(false) }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: i === selected ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.04)' }}>
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24"
                    stroke={i === selected ? '#22c55e' : '#484f58'} strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-[#e6edf3] truncate">{item.title}</div>
                  <div className="text-xs text-[#484f58] truncate">{item.section} · {item.desc}</div>
                </div>
                {i === selected && (
                  <kbd className="text-xs text-[#484f58] border border-[#21262d] rounded px-1.5 py-0.5 flex-shrink-0">↵</kbd>
                )}
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-4 px-4 py-2 border-t border-[#21262d] text-xs text-[#484f58]"
          style={{ background: '#080c10' }}>
          <span className="flex items-center gap-1"><kbd className="border border-[#21262d] rounded px-1">↑↓</kbd> navigate</span>
          <span className="flex items-center gap-1"><kbd className="border border-[#21262d] rounded px-1">↵</kbd> select</span>
          <span className="flex items-center gap-1"><kbd className="border border-[#21262d] rounded px-1">Esc</kbd> close</span>
        </div>
      </div>
    </div>
  )
}
