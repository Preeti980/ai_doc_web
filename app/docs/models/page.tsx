import Link from 'next/link'

const models = [
  {
    id: 'neural-3-opus',
    name: 'Neural 3 Opus',
    desc: 'Most capable model for highly complex tasks. Best for in-depth research, nuanced content generation, and complex reasoning.',
    context: '200K',
    output: '4096',
    speed: 'Moderate',
    tier: 'Premium',
    badge: 'Most Capable',
    badgeColor: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  },
  {
    id: 'neural-3-turbo',
    name: 'Neural 3 Turbo',
    desc: 'Best balance of speed and intelligence. Ideal for most production use cases including chat, analysis, and code generation.',
    context: '200K',
    output: '4096',
    speed: 'Fast',
    tier: 'Standard',
    badge: 'Recommended',
    badgeColor: 'text-green-400 bg-green-400/10 border-green-400/20',
  },
  {
    id: 'neural-3-haiku',
    name: 'Neural 3 Haiku',
    desc: 'Fastest model in the Neural 3 family. Optimized for high-throughput, low-latency tasks that require instant responses.',
    context: '200K',
    output: '4096',
    speed: 'Fastest',
    tier: 'Economy',
    badge: 'Low Latency',
    badgeColor: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  },
  {
    id: 'neural-embed-v2',
    name: 'Neural Embed v2',
    desc: 'State-of-the-art text embedding model producing 1536-dimensional vectors. Excels at semantic search and RAG.',
    context: '8192',
    output: '1536-dim',
    speed: 'Fast',
    tier: 'Standard',
    badge: 'Embeddings',
    badgeColor: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  },
]

export default function ModelsPage() {
  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Models</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Models
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg leading-relaxed">
        NeuralDocs provides access to multiple AI models with different capability and cost tradeoffs.
      </p>

      <div className="space-y-4">
        {models.map(m => (
          <div key={m.id} className="rounded-xl border border-[#21262d] p-6 hover:border-[#30363d] transition-all"
            style={{ background: '#0d1117' }}>
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {m.name}
                  </h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${m.badgeColor}`}>
                    {m.badge}
                  </span>
                </div>
                <code className="text-xs text-[#484f58]" style={{ background: 'none' }}>{m.id}</code>
              </div>
              <span className="text-xs px-2 py-1 rounded border border-[#21262d] text-[#8b949e]">{m.tier}</span>
            </div>

            <p className="text-sm text-[#8b949e] mb-4 leading-relaxed">{m.desc}</p>

            <div className="flex flex-wrap gap-4 text-xs">
              <div>
                <span className="text-[#484f58]">Context window</span>
                <span className="ml-2 font-mono text-[#e6edf3]">{m.context} tokens</span>
              </div>
              <div>
                <span className="text-[#484f58]">Max output</span>
                <span className="ml-2 font-mono text-[#e6edf3]">{m.output}</span>
              </div>
              <div>
                <span className="text-[#484f58]">Speed</span>
                <span className="ml-2 font-mono text-[#22c55e]">{m.speed}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
