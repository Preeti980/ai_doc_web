import Link from 'next/link'

const cards = [
  {
    icon: '⚡',
    title: 'Quick Start',
    desc: 'Make your first API call in under 5 minutes.',
    href: '/docs/quickstart',
    tag: '5 min',
  },
  {
    icon: '💬',
    title: 'Chat Completions',
    desc: 'Build conversational AI with multi-turn dialogue.',
    href: '/docs/chat',
    tag: 'Core',
  },
  {
    icon: '🔧',
    title: 'Function Calling',
    desc: 'Give models access to your tools and APIs.',
    href: '/docs/function-calling',
    tag: 'Advanced',
  },
  {
    icon: '🎯',
    title: 'Embeddings',
    desc: 'Semantic search and vector similarity at scale.',
    href: '/docs/embeddings',
    tag: 'Core',
  },
  {
    icon: '👁️',
    title: 'Vision API',
    desc: 'Analyze images with multimodal understanding.',
    href: '/docs/vision',
    tag: 'Multimodal',
  },
  {
    icon: '🎮',
    title: 'Playground',
    desc: 'Experiment with models interactively.',
    href: '/docs/playground',
    tag: 'Tool',
  },
]

export default function DocsPage() {
  return (
    <div className="max-w-3xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/" className="hover:text-[#8b949e] transition-colors">Home</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Docs</span>
      </div>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
          NeuralDocs
        </h1>
        <p className="text-lg text-[#8b949e] leading-relaxed">
          Welcome to NeuralDocs. Everything you need to integrate powerful AI capabilities
          into your applications — from your first API call to production deployment.
        </p>
      </div>

      {/* Version badge */}
      <div className="flex items-center gap-3 mb-10 p-4 rounded-lg border border-[#21262d]" style={{ background: '#0d1117' }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(34,197,94,0.15)' }}>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#22c55e" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-medium text-[#e6edf3]">API Version 2.4</p>
          <p className="text-xs text-[#8b949e]">Released April 2025. See <Link href="/docs/changelog" className="text-[#22c55e] hover:underline">changelog</Link> for updates.</p>
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid sm:grid-cols-2 gap-4 mb-12">
        {cards.map(card => (
          <Link key={card.href} href={card.href}
            className="group p-5 rounded-xl border border-[#21262d] hover:border-[#30363d] transition-all relative overflow-hidden"
            style={{ background: '#0d1117' }}>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: 'radial-gradient(ellipse at top left, rgba(34,197,94,0.04) 0%, transparent 60%)' }} />
            <div className="flex items-start justify-between mb-3 relative">
              <span className="text-2xl">{card.icon}</span>
              <span className="text-xs px-2 py-0.5 rounded-full border border-[#21262d] text-[#484f58]">{card.tag}</span>
            </div>
            <h3 className="font-semibold text-[#e6edf3] mb-1 relative group-hover:text-[#22c55e] transition-colors"
              style={{ fontFamily: 'Syne, sans-serif' }}>
              {card.title}
            </h3>
            <p className="text-sm text-[#8b949e] relative">{card.desc}</p>
          </Link>
        ))}
      </div>

      {/* Quick install */}
      <div className="rounded-xl border border-[#21262d] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#21262d] text-xs font-mono text-[#8b949e]"
          style={{ background: '#161b22' }}>
          Install
        </div>
        <div className="p-4 space-y-2">
          {[
            { label: 'npm', cmd: 'npm install @neuraldocs/sdk' },
            { label: 'pip', cmd: 'pip install neuraldocs' },
          ].map(({ label, cmd }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="text-xs font-mono text-[#484f58] w-8">{label}</span>
              <code className="text-sm text-[#22c55e] flex-1" style={{ background: 'none' }}>{cmd}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
