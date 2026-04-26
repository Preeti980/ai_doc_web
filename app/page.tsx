'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import HeroTerminal from '@/components/HeroTerminal'
import FeatureGrid from '@/components/FeatureGrid'
import QuickStart from '@/components/QuickStart'
import Footer from '@/components/Footer'
import ApiHighlight from '@/components/ApiHighlight'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <main className="flex-1">
        <section className="relative pt-32 pb-24 px-4 overflow-hidden">
          {/* Background grid */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: `linear-gradient(rgba(34,197,94,0.03) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(34,197,94,0.03) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }} />
          {/* Radial glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, rgba(34,197,94,0.08) 0%, transparent 70%)' }} />

          <div className="max-w-6xl mx-auto text-center relative">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#21262d] bg-[#0d1117] mb-8 text-xs font-mono text-[#8b949e]">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              v2.4.0 — Now with streaming responses & function calling
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"
              style={{ fontFamily: 'Syne, sans-serif' }}>
              <span className="text-[#e6edf3]">Build with</span>
              <br />
              <span className="text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(135deg, #22c55e, #4ade80)' }}>
                Neural APIs
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10 leading-relaxed">
              Production-ready documentation for the world's most capable AI APIs.
              Interactive examples, real-time playground, and everything you need
              to ship AI-powered products.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
              <Link href="/docs" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm transition-all"
                style={{ background: '#22c55e', color: '#080c10' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#4ade80')}
                onMouseLeave={e => (e.currentTarget.style.background = '#22c55e')}>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Read the Docs
              </Link>
              <Link href="/docs/playground" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm border border-[#30363d] text-[#e6edf3] hover:border-[#484f58] transition-all">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Try Playground
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm">
              {[
                { value: '99.9%', label: 'Uptime SLA' },
                { value: '<50ms', label: 'Avg latency' },
                { value: '180+', label: 'Countries' },
                { value: '10M+', label: 'Requests/day' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-bold" style={{ color: '#22c55e', fontFamily: 'Syne, sans-serif' }}>{s.value}</div>
                  <div className="text-[#8b949e]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Terminal demo */}
        <section className="py-8 px-4">
          <div className="max-w-4xl mx-auto">
            <HeroTerminal />
          </div>
        </section>

        {/* Features */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                Everything you need to build
              </h2>
              <p className="text-[#8b949e] text-lg">
                Comprehensive documentation, SDKs, and tools for every use case.
              </p>
            </div>
            <FeatureGrid />
          </div>
        </section>

        {/* API highlight */}
        <ApiHighlight />

        {/* Quick start */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                Get started in minutes
              </h2>
              <p className="text-[#8b949e]">Follow these steps to make your first API call.</p>
            </div>
            <QuickStart />
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="rounded-2xl border border-[#21262d] p-12 relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #0d1117, #161b22)' }}>
              <div className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(34,197,94,0.1) 0%, transparent 60%)' }} />
              <h2 className="text-3xl font-bold mb-4 relative" style={{ fontFamily: 'Syne, sans-serif' }}>
                Start building today
              </h2>
              <p className="text-[#8b949e] mb-8 relative">
                Free tier includes 100K tokens/month. No credit card required.
              </p>
              <div className="flex flex-wrap gap-3 justify-center relative">
                <Link href="/docs" className="px-6 py-3 rounded-lg font-medium text-sm transition-all"
                  style={{ background: '#22c55e', color: '#080c10' }}>
                  Get API Key
                </Link>
                <Link href="/docs" className="px-6 py-3 rounded-lg font-medium text-sm border border-[#30363d] text-[#e6edf3] hover:border-[#484f58] transition-all">
                  Read Docs
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
