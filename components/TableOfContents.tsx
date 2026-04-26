'use client'

import { useEffect, useState } from 'react'

interface Heading {
  id: string
  text: string
  level: number
}

export default function TableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [active, setActive] = useState('')

  useEffect(() => {
    const els = document.querySelectorAll('main h2, main h3')
    const found: Heading[] = []

    els.forEach(el => {
      const text = el.textContent || ''
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      el.id = id
      found.push({ id, text, level: parseInt(el.tagName[1]) })
    })

    setHeadings(found)
  }, [])

  useEffect(() => {
    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.find(e => e.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '0px 0px -70% 0px', threshold: 0 }
    )

    headings.forEach(h => {
      const el = document.getElementById(h.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [headings])

  if (headings.length < 2) return null

  return (
    <aside className="hidden xl:block w-52 flex-shrink-0 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto py-6 pl-4">
      <p className="text-[10px] font-bold uppercase tracking-widest text-[#484f58] mb-3 px-2">On this page</p>
      <nav className="space-y-0.5">
        {headings.map(h => (
          <a key={h.id} href={`#${h.id}`}
            className={`block py-1 text-xs transition-colors rounded-sm ${h.level === 3 ? 'pl-6' : 'pl-2'} ${
              active === h.id
                ? 'text-[#22c55e]'
                : 'text-[#484f58] hover:text-[#8b949e]'
            }`}>
            {h.text}
          </a>
        ))}
      </nav>
    </aside>
  )
}
