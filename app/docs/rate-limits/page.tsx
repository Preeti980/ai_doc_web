import Link from 'next/link'

const tiers = [
  {
    name: 'Free',
    rpm: 5,
    tpm: 20_000,
    rpd: 100,
    badge: 'text-gray-400 bg-gray-400/10 border-gray-400/20',
  },
  {
    name: 'Developer',
    rpm: 60,
    tpm: 100_000,
    rpd: 10_000,
    badge: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  },
  {
    name: 'Pro',
    rpm: 500,
    tpm: 800_000,
    rpd: null,
    badge: 'text-green-400 bg-green-400/10 border-green-400/20',
  },
  {
    name: 'Enterprise',
    rpm: null,
    tpm: null,
    rpd: null,
    badge: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  },
]

const headers = [
  { name: 'X-RateLimit-Limit-RPM', desc: 'Requests per minute limit for your tier' },
  { name: 'X-RateLimit-Remaining-RPM', desc: 'Remaining requests this minute' },
  { name: 'X-RateLimit-Limit-TPM', desc: 'Tokens per minute limit' },
  { name: 'X-RateLimit-Remaining-TPM', desc: 'Remaining tokens this minute' },
  { name: 'X-RateLimit-Reset-RPM', desc: 'Unix timestamp when the RPM window resets' },
  { name: 'Retry-After', desc: 'Seconds to wait before retrying (only on 429)' },
]

export default function RateLimitsPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Rate Limits</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Rate Limits
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg leading-relaxed">
        Rate limits protect API reliability. Understand your limits and how to handle them gracefully.
      </p>

      {/* Limits by tier */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Limits by tier</h2>
        <div className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117' }}>
          <div className="grid grid-cols-4 px-4 py-2 border-b border-[#21262d] text-xs text-[#484f58] uppercase tracking-wider"
            style={{ background: '#161b22' }}>
            <span>Tier</span><span>RPM</span><span>TPM</span><span>RPD</span>
          </div>
          {tiers.map((t, i) => (
            <div key={t.name} className={`grid grid-cols-4 px-4 py-3 text-sm items-center ${i > 0 ? 'border-t border-[#21262d]' : ''}`}>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full border w-fit ${t.badge}`}>{t.name}</span>
              <span className="font-mono text-[#e6edf3]">{t.rpm?.toLocaleString() ?? '∞'}</span>
              <span className="font-mono text-[#e6edf3]">{t.tpm?.toLocaleString() ?? '∞'}</span>
              <span className="font-mono text-[#e6edf3]">{t.rpd?.toLocaleString() ?? '∞'}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#484f58] mt-2">RPM = Requests/min · TPM = Tokens/min · RPD = Requests/day</p>
      </section>

      {/* Headers */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Rate limit headers</h2>
        <p className="text-[#8b949e] mb-4">Every API response includes these headers so you can track your usage:</p>
        <div className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117' }}>
          {headers.map(({ name, desc }, i) => (
            <div key={name} className={`flex items-start gap-4 px-4 py-3 ${i > 0 ? 'border-t border-[#21262d]' : ''}`}>
              <code className="text-xs font-mono text-[#22c55e] flex-shrink-0 w-60" style={{ background: 'none' }}>{name}</code>
              <span className="text-sm text-[#8b949e]">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Handling 429s */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Handling 429 errors</h2>
        <p className="text-[#8b949e] mb-4">
          When you exceed your rate limit, the API returns a <code>429 Too Many Requests</code>. Implement
          exponential backoff to handle this gracefully:
        </p>
        <div className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117' }}>
          <div className="px-4 py-2.5 border-b border-[#21262d] text-xs font-mono text-[#8b949e]" style={{ background: '#161b22' }}>
            retry-with-backoff.ts
          </div>
          <pre className="p-4 text-xs leading-7 overflow-x-auto" style={{ background: '#080c10' }}>
            <code style={{ color: '#e6edf3' }}>{`async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries = 5,
): Promise<T> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn()
    } catch (err: any) {
      if (err.status !== 429 || attempt === maxRetries) throw err
      const retryAfter = err.headers?.['retry-after']
      const delay = retryAfter
        ? parseInt(retryAfter) * 1000
        : Math.min(1000 * 2 ** attempt + Math.random() * 100, 32000)
      console.log(\`Rate limited. Retrying in \${delay}ms…\`)
      await new Promise(r => setTimeout(r, delay))
    }
  }
  throw new Error('Max retries exceeded')
}`}</code>
          </pre>
        </div>
      </section>

      {/* Tips */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Tips for staying under limits</h2>
        <ul className="space-y-2 text-sm text-[#8b949e]">
          {[
            'Use the Batch API for large offline workloads — it has separate, higher limits.',
            'Cache embedding results — the same text always produces the same vector.',
            'Set max_tokens appropriately — don\'t request 4096 when you need 100.',
            'Monitor X-RateLimit-Remaining-TPM and throttle your request rate proactively.',
            'Contact us to discuss higher limits for production workloads.',
          ].map((t, i) => (
            <li key={i} className="flex items-start gap-2">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#22c55e" strokeWidth={2.5} className="flex-shrink-0 mt-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {t}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
