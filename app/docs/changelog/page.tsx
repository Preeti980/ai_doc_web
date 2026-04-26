import Link from 'next/link'

const entries = [
  {
    version: '2.4.0',
    date: 'April 15, 2025',
    type: 'minor',
    changes: [
      { type: 'new', text: 'Function calling now supports parallel tool use' },
      { type: 'new', text: 'Added neural-3-haiku model for ultra-fast inference' },
      { type: 'improved', text: 'Streaming latency reduced by 40% globally' },
      { type: 'improved', text: 'Embeddings API now returns cosine similarity scores' },
    ],
  },
  {
    version: '2.3.0',
    date: 'March 22, 2025',
    type: 'minor',
    changes: [
      { type: 'new', text: 'Batch API for processing large request volumes asynchronously' },
      { type: 'new', text: 'Vision API supports PDF document analysis' },
      { type: 'fixed', text: 'Fixed race condition in streaming endpoint under high load' },
      { type: 'deprecated', text: 'neural-2 models scheduled for deprecation July 2025' },
    ],
  },
  {
    version: '2.0.0',
    date: 'January 10, 2025',
    type: 'major',
    changes: [
      { type: 'new', text: 'Neural 3 model family with 200K context windows' },
      { type: 'new', text: 'Vision multimodal input support' },
      { type: 'new', text: 'Function calling / tool use capability' },
      { type: 'breaking', text: 'New messages API format — see migration guide' },
      { type: 'improved', text: '2x throughput increase across all endpoints' },
    ],
  },
]

const typeConfig: Record<string, { label: string; color: string }> = {
  new: { label: 'New', color: 'text-green-400 bg-green-400/10' },
  improved: { label: 'Improved', color: 'text-blue-400 bg-blue-400/10' },
  fixed: { label: 'Fixed', color: 'text-yellow-400 bg-yellow-400/10' },
  deprecated: { label: 'Deprecated', color: 'text-orange-400 bg-orange-400/10' },
  breaking: { label: 'Breaking', color: 'text-red-400 bg-red-400/10' },
}

const versionBadge: Record<string, string> = {
  major: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  minor: 'text-green-400 bg-green-400/10 border-green-400/20',
  patch: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
}

export default function ChangelogPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Changelog</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Changelog
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg">
        All notable changes to the NeuralDocs API and SDKs.
      </p>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[#21262d]" />

        <div className="space-y-10">
          {entries.map((entry, i) => (
            <div key={i} className="pl-8 relative">
              {/* Dot */}
              <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#22c55e]"
                style={{ background: '#080c10' }} />

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <h2 className="text-xl font-bold text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>
                  v{entry.version}
                </h2>
                <span className={`text-xs px-2 py-0.5 rounded-full border font-medium capitalize ${versionBadge[entry.type]}`}>
                  {entry.type}
                </span>
                <span className="text-sm text-[#484f58]">{entry.date}</span>
              </div>

              <div className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117' }}>
                {entry.changes.map((change, j) => (
                  <div key={j} className={`flex items-start gap-3 px-4 py-3 ${j > 0 ? 'border-t border-[#21262d]' : ''}`}>
                    <span className={`text-xs px-2 py-0.5 rounded font-medium flex-shrink-0 mt-0.5 ${typeConfig[change.type].color}`}>
                      {typeConfig[change.type].label}
                    </span>
                    <span className="text-sm text-[#8b949e]">{change.text}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
