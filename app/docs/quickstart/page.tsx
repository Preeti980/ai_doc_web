import Link from 'next/link'
import CodeBlock from '@/components/CodeBlock'

export default function QuickStartPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Quick Start</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Quick Start
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg leading-relaxed">
        Make your first API call in under 5 minutes. This guide walks you from zero to a working integration.
      </p>

      {/* Step 1 */}
      <div className="space-y-10">
        <Step num="1" title="Get your API key">
          <p className="text-[#8b949e] mb-3 text-sm">
            Sign up at <a href="#" className="text-[#22c55e] hover:underline">neuraldocs.ai</a> and go to{' '}
            <strong className="text-[#e6edf3]">Settings → API Keys → Create new key</strong>. Store it safely.
          </p>
          <CodeBlock lang="bash" code={`export NEURAL_API_KEY="nd-xxxxxxxxxxxxxxxxxxxx"`} />
        </Step>

        <Step num="2" title="Install the SDK">
          <p className="text-[#8b949e] mb-3 text-sm">Choose your language:</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <CodeBlock lang="bash" filename="Node.js" code={`npm install @neuraldocs/sdk`} />
            <CodeBlock lang="bash" filename="Python" code={`pip install neuraldocs`} />
          </div>
        </Step>

        <Step num="3" title="Make your first request">
          <p className="text-[#8b949e] mb-3 text-sm">Send a simple message and print the response:</p>
          <CodeBlock lang="typescript" filename="index.ts" code={`import NeuralAI from '@neuraldocs/sdk'

const client = new NeuralAI()
// API key read from NEURAL_API_KEY env var

const message = await client.messages.create({
  model: 'neural-3-turbo',
  max_tokens: 1024,
  messages: [
    { role: 'user', content: 'What is the capital of France?' }
  ],
})

console.log(message.content[0].text)
// → "The capital of France is Paris."`} />
          <CodeBlock lang="python" filename="main.py" code={`import neuraldocs

client = neuraldocs.NeuralAI()

message = client.messages.create(
    model="neural-3-turbo",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "What is the capital of France?"}
    ]
)

print(message.content[0].text)
# → "The capital of France is Paris."`} />
        </Step>

        <Step num="4" title="Stream the response">
          <p className="text-[#8b949e] mb-3 text-sm">
            For a better UX, stream tokens as they are generated:
          </p>
          <CodeBlock lang="typescript" filename="stream.ts" code={`import NeuralAI from '@neuraldocs/sdk'

const client = new NeuralAI()

const stream = client.messages.stream({
  model: 'neural-3-turbo',
  max_tokens: 1024,
  messages: [{ role: 'user', content: 'Tell me a short story.' }],
})

for await (const chunk of stream) {
  if (chunk.type === 'content_block_delta') {
    process.stdout.write(chunk.delta.text)
  }
}

console.log() // newline at end`} />
        </Step>

        <Step num="5" title="Handle errors">
          <p className="text-[#8b949e] mb-3 text-sm">
            Always wrap API calls in try/catch to handle rate limits and server errors gracefully:
          </p>
          <CodeBlock lang="typescript" code={`import NeuralAI, { APIError, RateLimitError } from '@neuraldocs/sdk'

const client = new NeuralAI()

try {
  const message = await client.messages.create({ /* ... */ })
  return message.content[0].text
} catch (err) {
  if (err instanceof RateLimitError) {
    console.error('Rate limited — retry after', err.headers['retry-after'], 'seconds')
  } else if (err instanceof APIError) {
    console.error('API error:', err.status, err.message)
  } else {
    throw err
  }
}`} />
        </Step>
      </div>

      {/* What's next */}
      <div className="mt-12 rounded-xl border border-[#21262d] p-6" style={{ background: '#0d1117' }}>
        <h3 className="font-semibold text-[#e6edf3] mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
          What's next?
        </h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { href: '/docs/chat', title: 'Chat Completions', desc: 'Build multi-turn conversations' },
            { href: '/docs/streaming', title: 'Streaming', desc: 'Stream tokens in real time' },
            { href: '/docs/function-calling', title: 'Function Calling', desc: 'Give the AI tools to use' },
            { href: '/docs/embeddings', title: 'Embeddings', desc: 'Semantic search & RAG' },
          ].map(item => (
            <Link key={item.href} href={item.href}
              className="flex items-start gap-2 p-3 rounded-lg border border-[#21262d] hover:border-[#30363d] transition-all group"
              style={{ background: '#161b22' }}>
              <svg className="mt-0.5 flex-shrink-0 text-[#22c55e]" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
              <div>
                <div className="text-sm font-medium text-[#e6edf3] group-hover:text-[#22c55e] transition-colors">{item.title}</div>
                <div className="text-xs text-[#484f58]">{item.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <Link href="/docs"
          className="flex-1 p-4 rounded-xl border border-[#21262d] hover:border-[#30363d] transition-all text-sm"
          style={{ background: '#0d1117' }}>
          <div className="text-[#484f58] text-xs mb-1">← Previous</div>
          <div className="text-[#e6edf3] font-medium">Introduction</div>
        </Link>
        <Link href="/docs/authentication"
          className="flex-1 p-4 rounded-xl border border-[#21262d] hover:border-[#30363d] transition-all text-sm text-right"
          style={{ background: '#0d1117' }}>
          <div className="text-[#484f58] text-xs mb-1">Next →</div>
          <div className="text-[#e6edf3] font-medium">Authentication</div>
        </Link>
      </div>
    </div>
  )
}

function Step({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col items-center">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
          style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e', fontFamily: 'Syne, sans-serif' }}>
          {num}
        </div>
        <div className="flex-1 w-px bg-[#21262d] mt-2" />
      </div>
      <div className="pb-2 flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
          {title}
        </h3>
        {children}
      </div>
    </div>
  )
}
