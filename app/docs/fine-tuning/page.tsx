import Link from 'next/link'
import CodeBlock from '@/components/CodeBlock'

export default function FineTuningPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Fine-tuning</span>
      </div>

      {/* Enterprise badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-900/50 bg-purple-950/30 text-xs text-purple-400 mb-6">
        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Available on Pro and Enterprise plans
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Fine-tuning
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg leading-relaxed">
        Train custom model checkpoints on your data to improve performance on specialized tasks, enforce consistent style, or reduce prompt length.
      </p>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>When to fine-tune</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-green-900/40 bg-green-950/20">
            <h4 className="text-sm font-semibold text-green-400 mb-2">✓ Good use cases</h4>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>Consistent response format / tone</li>
              <li>Domain-specific terminology</li>
              <li>Reducing long prompt boilerplate</li>
              <li>Classification with custom categories</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl border border-red-900/40 bg-red-950/20">
            <h4 className="text-sm font-semibold text-red-400 mb-2">✗ Consider alternatives</h4>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>Teaching new facts (use RAG instead)</li>
              <li>Only a handful of examples (&lt; 50)</li>
              <li>Tasks solvable with a good system prompt</li>
              <li>Real-time knowledge requirements</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>1. Prepare your dataset</h2>
        <p className="text-[#8b949e] mb-4">
          Training data must be JSONL format — one JSON object per line.
          Each object is a <code>messages</code> array with <code>user</code> and <code>assistant</code> turns:
        </p>
        <CodeBlock lang="json" filename="train.jsonl" code={`{"messages": [{"role": "user", "content": "Translate to French: Hello"}, {"role": "assistant", "content": "Bonjour"}]}
{"messages": [{"role": "user", "content": "Translate to French: Good morning"}, {"role": "assistant", "content": "Bonjour matin"}]}
{"messages": [{"role": "user", "content": "Translate to French: Thank you"}, {"role": "assistant", "content": "Merci"}]}`} />
        <p className="text-xs text-[#484f58] mt-2">Minimum 50 examples recommended. 1,000+ for best results.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>2. Upload training file</h2>
        <CodeBlock lang="typescript" filename="upload.ts" code={`import { readFileSync } from 'fs'
import NeuralAI from '@neuraldocs/sdk'

const client = new NeuralAI({ apiKey: process.env.NEURAL_API_KEY })

const file = await client.files.create({
  file: new Blob([readFileSync('train.jsonl')], { type: 'application/jsonl' }),
  purpose: 'fine-tune',
})

console.log('Uploaded file:', file.id)
// → file_abc123xyz`} />
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>3. Create fine-tuning job</h2>
        <CodeBlock lang="typescript" filename="fine-tune.ts" code={`const job = await client.fineTuning.jobs.create({
  training_file: 'file_abc123xyz',
  model: 'neural-3-haiku', // base model to fine-tune
  hyperparameters: {
    n_epochs: 3,           // 1-10, auto if omitted
  },
  validation_file: 'file_val789', // optional
  suffix: 'my-translator',        // → neural-3-haiku:ft:my-translator
})

console.log('Job ID:', job.id)
console.log('Status:', job.status) // 'queued'`} />
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>4. Monitor & use your model</h2>
        <CodeBlock lang="typescript" filename="monitor.ts" code={`// Poll job status
const poll = setInterval(async () => {
  const job = await client.fineTuning.jobs.retrieve(jobId)
  console.log('Status:', job.status, '| Step:', job.trained_tokens)

  if (job.status === 'succeeded') {
    clearInterval(poll)
    console.log('✓ Fine-tuned model:', job.fine_tuned_model)
    // → "neural-3-haiku:ft:my-translator:abc123"
  }
  if (job.status === 'failed') {
    clearInterval(poll)
    console.error('Failed:', job.error)
  }
}, 10_000)

// Use your fine-tuned model
const response = await client.messages.create({
  model: 'neural-3-haiku:ft:my-translator:abc123',
  max_tokens: 100,
  messages: [{ role: 'user', content: 'Translate: See you later' }],
})
// → "À bientôt"`} />
      </section>
    </div>
  )
}
