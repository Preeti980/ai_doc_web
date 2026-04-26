import Link from 'next/link'
import CodeBlock from '@/components/CodeBlock'

export default function BatchPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Batch API</span>
      </div>

      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-900/50 bg-blue-950/30 text-xs text-blue-400 mb-6">
        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
        </svg>
        50% cheaper than synchronous API
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Batch API
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg leading-relaxed">
        Process large volumes of requests asynchronously at half the cost. Ideal for data processing, evaluations, and offline workflows.
      </p>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Key differences</h2>
        <div className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117' }}>
          <div className="grid grid-cols-3 px-4 py-2 border-b border-[#21262d] text-xs text-[#484f58] uppercase tracking-wider" style={{ background: '#161b22' }}>
            <span></span><span>Sync API</span><span>Batch API</span>
          </div>
          {[
            ['Turnaround', 'Seconds', 'Up to 24h'],
            ['Price', 'Full price', '50% off'],
            ['Rate limits', 'Standard RPM', 'Separate pool'],
            ['Max requests', '1 per call', '50,000 per batch'],
            ['Streaming', 'Yes', 'No'],
          ].map(([label, sync, batch], i) => (
            <div key={label} className={`grid grid-cols-3 px-4 py-3 text-sm ${i > 0 ? 'border-t border-[#21262d]' : ''}`}>
              <span className="text-[#484f58]">{label}</span>
              <span className="text-[#8b949e]">{sync}</span>
              <span className="text-[#22c55e]">{batch}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Create a batch</h2>
        <CodeBlock lang="typescript" filename="create-batch.ts" code={`const batch = await client.batches.create({
  requests: [
    {
      custom_id: 'req-001',
      params: {
        model: 'neural-3-turbo',
        max_tokens: 256,
        messages: [{ role: 'user', content: 'Summarize: "The quick brown fox..."' }],
      },
    },
    {
      custom_id: 'req-002',
      params: {
        model: 'neural-3-turbo',
        max_tokens: 256,
        messages: [{ role: 'user', content: 'Translate to Spanish: "Hello world"' }],
      },
    },
    // Up to 50,000 requests per batch
  ],
})

console.log('Batch ID:', batch.id)
console.log('Status:', batch.processing_status) // 'in_progress'`} />
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Poll & retrieve results</h2>
        <CodeBlock lang="typescript" filename="retrieve-batch.ts" code={`// Check status
const batch = await client.batches.retrieve(batchId)
// .processing_status: 'in_progress' | 'ended'
// .request_counts: { processing, succeeded, errored, canceled }

// When ended, stream results
if (batch.processing_status === 'ended') {
  for await (const result of client.batches.results(batchId)) {
    if (result.result.type === 'succeeded') {
      console.log(result.custom_id, result.result.message.content[0].text)
    } else {
      console.error(result.custom_id, result.result.error)
    }
  }
}`} />
      </section>
    </div>
  )
}
