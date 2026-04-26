const endpoints = [
  { method: 'POST', path: '/v1/messages', desc: 'Create a message', badge: 'Chat' },
  { method: 'POST', path: '/v1/embeddings', desc: 'Create embeddings', badge: 'Embeddings' },
  { method: 'GET',  path: '/v1/models', desc: 'List available models', badge: 'Models' },
  { method: 'POST', path: '/v1/fine-tunes', desc: 'Create fine-tuning job', badge: 'Fine-tune' },
  { method: 'GET',  path: '/v1/fine-tunes/{id}', desc: 'Retrieve fine-tuning job', badge: 'Fine-tune' },
  { method: 'POST', path: '/v1/files', desc: 'Upload training file', badge: 'Files' },
]

const methodColor: Record<string, string> = {
  GET:  'text-blue-400 bg-blue-400/10',
  POST: 'text-green-400 bg-green-400/10',
  DELETE: 'text-red-400 bg-red-400/10',
  PATCH: 'text-yellow-400 bg-yellow-400/10',
}

export default function ApiHighlight() {
  return (
    <section className="py-20 px-4 border-t border-b border-[#21262d]" style={{ background: '#0d1117' }}>
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block px-3 py-1 rounded-full text-xs font-mono border border-[#21262d] text-[#22c55e] mb-4">
            REST API
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
            Simple, predictable API design
          </h2>
          <p className="text-[#8b949e] mb-6 leading-relaxed">
            Our RESTful API follows industry conventions, with consistent patterns
            across all endpoints. Comprehensive error codes, pagination, and
            idempotency keys for production reliability.
          </p>
          <ul className="space-y-2 text-sm text-[#8b949e]">
            {[
              'OpenAPI 3.0 specification included',
              'Consistent error response format',
              'Rate limiting with clear headers',
              'Idempotent POST requests',
            ].map(item => (
              <li key={item} className="flex items-center gap-2">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#22c55e" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#080c10' }}>
          <div className="px-4 py-3 border-b border-[#21262d] flex items-center gap-2" style={{ background: '#161b22' }}>
            <span className="text-xs font-mono text-[#8b949e]">API Endpoints</span>
          </div>
          <div className="divide-y divide-[#161b22]">
            {endpoints.map((ep, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3 hover:bg-[#161b22] transition-colors group">
                <span className={`text-xs font-mono px-2 py-0.5 rounded font-bold w-14 text-center flex-shrink-0 ${methodColor[ep.method]}`}>
                  {ep.method}
                </span>
                <code className="text-xs text-[#e6edf3] flex-1 group-hover:text-[#22c55e] transition-colors">
                  {ep.path}
                </code>
                <span className="text-xs text-[#484f58] hidden md:block">{ep.desc}</span>
              </div>
            ))}
          </div>
          <div className="px-4 py-3 border-t border-[#21262d] text-center">
            <a href="/docs/api-reference" className="text-xs text-[#22c55e] hover:underline">
              View full API reference →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
