'use client'

import Link from 'next/link'
import { useState } from 'react'

const navLinks = [
  { label: 'Docs', href: '/docs' },
  { label: 'API Reference', href: '/docs/api-reference' },
  { label: 'Playground', href: '/docs/playground' },
  { label: 'Changelog', href: '/docs/changelog' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#21262d]"
      style={{ background: 'rgba(8,12,16,0.85)', backdropFilter: 'blur(12px)' }}>
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 font-bold text-lg no-underline"
          style={{ fontFamily: 'Syne, sans-serif' }}>
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span>NeuralDocs</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href}
              className="px-3 py-1.5 rounded-md text-sm text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#161b22] transition-all">
              {link.label}
            </Link>
          ))}
        </div>

        {/* Search trigger */}
        <button
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#21262d] text-xs text-[#484f58] hover:border-[#30363d] hover:text-[#8b949e] transition-all"
          style={{ background: '#0d1117' }}
          onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true }))}>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Search docs
          <span className="ml-1 border border-[#30363d] rounded px-1">⌘K</span>
        </button>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="https://github.com" target="_blank"
            className="text-[#8b949e] hover:text-[#e6edf3] transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
          </Link>
          <Link href="/docs" className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
            style={{ background: '#22c55e', color: '#080c10' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#4ade80')}
            onMouseLeave={e => (e.currentTarget.style.background = '#22c55e')}>
            Get Started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-[#8b949e]" onClick={() => setMobileOpen(!mobileOpen)}>
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {mobileOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#21262d] bg-[#080c10] px-4 py-3 flex flex-col gap-1">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href}
              className="px-3 py-2 rounded-md text-sm text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#161b22] transition-all"
              onClick={() => setMobileOpen(false)}>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
