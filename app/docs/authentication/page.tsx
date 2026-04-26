import Link from 'next/link'
import CodeBlock from '@/components/CodeBlock'

export default function AuthenticationPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Authentication</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Authentication
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg leading-relaxed">
        The NeuralDocs API uses API keys for authentication. All requests must include your API key in the request header.
      </p>

      {/* Alert */}
      <div className="flex gap-3 p-4 rounded-lg border border-yellow-500/20 bg-yellow-500/5 mb-10">
        <svg className="flex-shrink-0 mt-0.5" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#eab308" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
        <p className="text-sm text-yellow-400/90">
          <strong>Keep your API key secret.</strong> Never expose it in client-side code, public repos, or logs.
          Use environment variables in production.
        </p>
      </div>

      <div className="prose space-y-8">
        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
            Getting your API key
          </h2>
          <p className="text-[#8b949e] mb-4">
            Sign in to the NeuralDocs dashboard, navigate to <strong className="text-[#e6edf3]">Settings → API Keys</strong>,
            and click <strong className="text-[#e6edf3]">Create new secret key</strong>. Copy it immediately — it won't be shown again.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
            Using your API key
          </h2>
          <p className="text-[#8b949e] mb-4">
            Pass your API key in the <code>X-API-Key</code> header on every request:
          </p>
          <CodeBlock lang="bash" code={`curl https://api.neuraldocs.ai/v1/messages \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: nd-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" \\
  -d '{"model":"neural-3-turbo","max_tokens":100,"messages":[{"role":"user","content":"Hi"}]}'`} />
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
            Environment variables
          </h2>
          <p className="text-[#8b949e] mb-4">
            Store your key in a <code>.env.local</code> file and never commit it to source control:
          </p>
          <CodeBlock lang="bash" code={`# .env.local
NEURAL_API_KEY=nd-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`} />
          <CodeBlock lang="typescript" code={`// Usage in Next.js API route
const apiKey = process.env.NEURAL_API_KEY!

const res = await fetch('https://api.neuraldocs.ai/v1/messages', {
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': apiKey,
  },
  // ...
})`} />
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
            SDK authentication
          </h2>
          <p className="text-[#8b949e] mb-4">
            When using our official SDKs, the API key is picked up automatically from the environment:
          </p>
          <CodeBlock lang="typescript" code={`import NeuralAI from '@neuraldocs/sdk'

// Reads NEURAL_API_KEY from environment automatically
const client = new NeuralAI()

// Or pass explicitly
const client = new NeuralAI({ apiKey: 'nd-xxxx' })`} />
          <CodeBlock lang="python" code={`import neuraldocs

# Reads NEURAL_API_KEY from environment automatically
client = neuraldocs.NeuralAI()

# Or pass explicitly
client = neuraldocs.NeuralAI(api_key="nd-xxxx")`} />
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
            Error responses
          </h2>
          <p className="text-[#8b949e] mb-4">
            Invalid or missing credentials return a <code>401 Unauthorized</code> response:
          </p>
          <CodeBlock lang="json" code={`{
  "error": {
    "type": "authentication_error",
    "message": "Invalid API key provided. Check your key and try again."
  }
}`} />
        </section>
      </div>

      {/* Next steps */}
      <div className="mt-12 flex gap-4">
        <Link href="/docs/quickstart"
          className="flex-1 p-4 rounded-xl border border-[#21262d] hover:border-[#30363d] transition-all text-sm"
          style={{ background: '#0d1117' }}>
          <div className="text-[#484f58] text-xs mb-1">← Previous</div>
          <div className="text-[#e6edf3] font-medium">Quick Start</div>
        </Link>
        <Link href="/docs/chat"
          className="flex-1 p-4 rounded-xl border border-[#21262d] hover:border-[#30363d] transition-all text-sm text-right"
          style={{ background: '#0d1117' }}>
          <div className="text-[#484f58] text-xs mb-1">Next →</div>
          <div className="text-[#e6edf3] font-medium">Chat Completions</div>
        </Link>
      </div>
    </div>
  )
}
