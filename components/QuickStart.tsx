'use client'

import { useState } from 'react'

type Lang = 'node' | 'python' | 'curl'

const examples: Record<Lang, { label: string; code: string }> = {
  node: {
    label: 'Node.js',
    code: `import NeuralAI from '@neuraldocs/sdk'

const client = new NeuralAI({
  apiKey: process.env.NEURAL_API_KEY,
})

async function main() {
  const message = await client.chat.completions.create({
    model: 'neural-3-turbo',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: 'Explain quantum computing in simple terms',
      },
    ],
  })

  console.log(message.content[0].text)
}

main()`,
  },
  python: {
    label: 'Python',
    code: `import neuraldocs

client = neuraldocs.NeuralAI()

message = client.messages.create(
    model="neural-3-turbo",
    max_tokens=1024,
    messages=[
        {
            "role": "user",
            "content": "Explain quantum computing simply"
        }
    ]
)

print(message.content[0].text)`,
  },
  curl: {
    label: 'cURL',
    code: `curl https://api.neuraldocs.ai/v1/messages \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: $NEURAL_API_KEY" \\
  -d '{
    "model": "neural-3-turbo",
    "max_tokens": 1024,
    "messages": [
      {
        "role": "user",
        "content": "Explain quantum computing"
      }
    ]
  }'`,
  },
}

const steps = [
  { num: '01', title: 'Get your API key', desc: 'Sign up and generate an API key from the dashboard.' },
  { num: '02', title: 'Install the SDK', desc: 'npm install @neuraldocs/sdk or pip install neuraldocs' },
  { num: '03', title: 'Make your first call', desc: 'Use the examples below to send your first message.' },
]

export default function QuickStart() {
  const [lang, setLang] = useState<Lang>('node')
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(examples[lang].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-8">
      {/* Steps */}
      <div className="grid md:grid-cols-3 gap-4">
        {steps.map((s) => (
          <div key={s.num} className="p-5 rounded-xl border border-[#21262d]" style={{ background: '#0d1117' }}>
            <div className="text-3xl font-bold mb-3" style={{ color: 'rgba(34,197,94,0.3)', fontFamily: 'Syne, sans-serif' }}>
              {s.num}
            </div>
            <h3 className="font-semibold mb-1 text-[#e6edf3]">{s.title}</h3>
            <p className="text-sm text-[#8b949e]">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Code example */}
      <div className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117' }}>
        {/* Tab bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-[#21262d]" style={{ background: '#161b22' }}>
          <div className="flex gap-1">
            {(Object.keys(examples) as Lang[]).map(l => (
              <button key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
                  lang === l
                    ? 'text-[#22c55e] bg-[rgba(34,197,94,0.1)]'
                    : 'text-[#8b949e] hover:text-[#e6edf3]'
                }`}>
                {examples[l].label}
              </button>
            ))}
          </div>
          <button onClick={copy}
            className="flex items-center gap-1.5 text-xs text-[#8b949e] hover:text-[#e6edf3] transition-colors px-2 py-1 rounded">
            {copied ? (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>

        <pre className="p-5 overflow-x-auto text-sm leading-7 !border-0 !rounded-none">
          <code style={{ color: '#e6edf3', background: 'none' }}>{examples[lang].code}</code>
        </pre>
      </div>
    </div>
  )
}
