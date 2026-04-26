import Link from 'next/link'
import CodeBlock from '@/components/CodeBlock'

const sdks = [
  {
    lang: 'Node.js / TypeScript',
    icon: '⬡',
    color: '#68a063',
    install: 'npm install @neuraldocs/sdk',
    repo: 'github.com/neuraldocs/neuraldocs-node',
    version: '1.4.2',
    features: ['Full TypeScript types', 'Streaming support', 'Auto-retry & backoff', 'Edge runtime compatible'],
  },
  {
    lang: 'Python',
    icon: '🐍',
    color: '#4584b6',
    install: 'pip install neuraldocs',
    repo: 'github.com/neuraldocs/neuraldocs-python',
    version: '0.28.0',
    features: ['Sync & async clients', 'Type hints (mypy)', 'Streaming generator', 'Pydantic models'],
  },
  {
    lang: 'Go',
    icon: '🐹',
    color: '#00acd7',
    install: 'go get github.com/neuraldocs/neuraldocs-go',
    repo: 'github.com/neuraldocs/neuraldocs-go',
    version: '0.6.1',
    features: ['Context cancellation', 'Streaming support', 'Zero dependencies', 'Idiomatic Go API'],
  },
  {
    lang: 'Ruby',
    icon: '💎',
    color: '#cc342d',
    install: 'gem install neuraldocs',
    repo: 'github.com/neuraldocs/neuraldocs-ruby',
    version: '0.3.0',
    features: ['Sync & async support', 'Faraday-based', 'Rails integration', 'RSpec helpers'],
  },
]

export default function SDKsPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">SDKs & Libraries</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        SDKs & Libraries
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg leading-relaxed">
        Official client libraries for the most popular languages. All SDKs are open source and maintained by NeuralDocs.
      </p>

      <div className="space-y-6 mb-12">
        {sdks.map(sdk => (
          <div key={sdk.lang} className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117' }}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#21262d]" style={{ background: '#161b22' }}>
              <div className="flex items-center gap-3">
                <span className="text-xl">{sdk.icon}</span>
                <h3 className="font-semibold text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>{sdk.lang}</h3>
                <span className="text-xs px-2 py-0.5 rounded-full border border-[#21262d] text-[#484f58] font-mono">
                  v{sdk.version}
                </span>
              </div>
              <a href={`https://${sdk.repo}`} target="_blank"
                className="text-xs text-[#8b949e] hover:text-[#e6edf3] transition-colors font-mono">
                {sdk.repo} →
              </a>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg mb-4" style={{ background: '#161b22' }}>
                <span className="text-[#484f58] text-xs">$</span>
                <code className="text-sm font-mono text-[#22c55e]" style={{ background: 'none' }}>{sdk.install}</code>
              </div>
              <div className="flex flex-wrap gap-2">
                {sdk.features.map(f => (
                  <span key={f} className="text-xs px-2 py-1 rounded-md border border-[#21262d] text-[#8b949e]">
                    ✓ {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Node.js quickstart</h2>
        <CodeBlock lang="typescript" filename="index.ts" code={`import NeuralAI from '@neuraldocs/sdk'

const client = new NeuralAI({
  apiKey: process.env.NEURAL_API_KEY, // or pass directly
  maxRetries: 3,       // auto-retry on 429/500
  timeout: 60_000,     // 60s default
})

const msg = await client.messages.create({
  model: 'neural-3-turbo',
  max_tokens: 1024,
  messages: [{ role: 'user', content: 'Hello!' }],
})

console.log(msg.content[0].text)`} />
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Python quickstart</h2>
        <CodeBlock lang="python" filename="main.py" code={`import neuraldocs

# Uses NEURAL_API_KEY env var automatically
client = neuraldocs.NeuralAI()

# Sync
message = client.messages.create(
    model="neural-3-turbo",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Hello!"}],
)
print(message.content[0].text)

# Async
import asyncio

async def main():
    async with neuraldocs.AsyncNeuralAI() as async_client:
        msg = await async_client.messages.create(
            model="neural-3-turbo",
            max_tokens=1024,
            messages=[{"role": "user", "content": "Hello async!"}],
        )
        print(msg.content[0].text)

asyncio.run(main())`} />
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Community libraries</h2>
        <p className="text-[#8b949e] mb-4">
          The following are community-maintained libraries. Not officially supported by NeuralDocs.
        </p>
        <div className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117' }}>
          {[
            { lang: 'Java / Kotlin', lib: 'neuraldocs-jvm', author: '@user123' },
            { lang: 'C# / .NET', lib: 'NeuralDocs.NET', author: '@devteam' },
            { lang: 'Rust', lib: 'neuraldocs-rs', author: '@rustacean' },
            { lang: 'PHP', lib: 'neuraldocs-php', author: '@phpdev' },
          ].map(({ lang, lib, author }, i) => (
            <div key={lang} className={`flex items-center justify-between px-4 py-3 text-sm ${i > 0 ? 'border-t border-[#21262d]' : ''}`}>
              <span className="text-[#8b949e]">{lang}</span>
              <code className="text-[#22c55e] text-xs" style={{ background: 'none' }}>{lib}</code>
              <span className="text-[#484f58] text-xs">{author}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
