'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const nav = [
  {
    section: 'Getting Started',
    items: [
      { label: 'Introduction', href: '/docs' },
      { label: 'Quick Start', href: '/docs/quickstart' },
      { label: 'Authentication', href: '/docs/authentication' },
      { label: 'SDKs & Libraries', href: '/docs/sdks' },
    ],
  },
  {
    section: 'Core APIs',
    items: [
      { label: 'Chat Completions', href: '/docs/chat' },
      { label: 'Streaming', href: '/docs/streaming' },
      { label: 'Embeddings', href: '/docs/embeddings' },
      { label: 'Vision', href: '/docs/vision' },
    ],
  },
  {
    section: 'Advanced',
    items: [
      { label: 'Function Calling', href: '/docs/function-calling' },
      { label: 'Fine-tuning', href: '/docs/fine-tuning' },
      { label: 'Batch API', href: '/docs/batch' },
      { label: 'Playground', href: '/docs/playground' },
    ],
  },
  {
    section: 'Reference',
    items: [
      { label: 'API Reference', href: '/docs/api-reference' },
      { label: 'Models', href: '/docs/models' },
      { label: 'Rate Limits', href: '/docs/rate-limits' },
      { label: 'Error Codes', href: '/docs/errors' },
      { label: 'Changelog', href: '/docs/changelog' },
    ],
  },
]

export default function DocsSidebar() {
  const pathname = usePathname()
  const [search, setSearch] = useState('')

  const filtered = nav.map(s => ({
    ...s,
    items: s.items.filter(i =>
      search === '' || i.label.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter(s => s.items.length > 0)

  return (
    <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto border-r border-[#21262d] py-6 px-4">
      {/* Search */}
      <div className="relative mb-6">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#484f58]" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search docs..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-[#21262d] focus:border-[#22c55e] focus:outline-none transition-colors text-[#e6edf3] placeholder-[#484f58]"
          style={{ background: '#161b22' }}
        />
      </div>

      {/* Navigation */}
      <nav className="space-y-6">
        {filtered.map(section => (
          <div key={section.section}>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#484f58] mb-2 px-2">
              {section.section}
            </h4>
            <ul className="space-y-0.5">
              {section.items.map(item => {
                const active = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link href={item.href}
                      className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-all ${
                        active
                          ? 'text-[#22c55e] bg-[rgba(34,197,94,0.1)] font-medium'
                          : 'text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#161b22]'
                      }`}>
                      {active && <span className="w-1 h-1 rounded-full bg-[#22c55e] flex-shrink-0" />}
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom CTA */}
      <div className="mt-8 p-3 rounded-lg border border-[#21262d]" style={{ background: '#0d1117' }}>
        <p className="text-xs text-[#8b949e] mb-2">Need help?</p>
        <a href="#" className="text-xs text-[#22c55e] hover:underline">Join Discord community →</a>
      </div>
    </aside>
  )
}
