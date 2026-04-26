import Link from 'next/link'

const endpoints = [
  {
    method: 'POST',
    path: '/v1/messages',
    title: 'Create a message',
    desc: 'Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.',
    params: [
      { name: 'model', type: 'string', required: true, desc: 'Model to use for generation' },
      { name: 'messages', type: 'array', required: true, desc: 'Input messages array' },
      { name: 'max_tokens', type: 'integer', required: true, desc: 'Maximum tokens to generate' },
      { name: 'temperature', type: 'float', required: false, desc: 'Sampling temperature (0-2)' },
      { name: 'stream', type: 'boolean', required: false, desc: 'Enable streaming responses' },
      { name: 'system', type: 'string', required: false, desc: 'System prompt' },
    ],
    example: `{
  "model": "neural-3-turbo",
  "max_tokens": 1024,
  "messages": [
    {
      "role": "user",
      "content": "Hello, Claude!"
    }
  ]
}`,
    response: `{
  "id": "msg_01XFDUDYJgAACzvnptvVoYEL",
  "type": "message",
  "role": "assistant",
  "content": [
    {
      "type": "text",
      "text": "Hello! How can I help you today?"
    }
  ],
  "model": "neural-3-turbo-20240307",
  "stop_reason": "end_turn",
  "usage": {
    "input_tokens": 10,
    "output_tokens": 25
  }
}`,
  },
  {
    method: 'POST',
    path: '/v1/embeddings',
    title: 'Create embeddings',
    desc: 'Create a vector embedding for a given text input. Useful for semantic search, clustering, and retrieval-augmented generation.',
    params: [
      { name: 'model', type: 'string', required: true, desc: 'Embedding model to use' },
      { name: 'input', type: 'string | array', required: true, desc: 'Text to embed' },
    ],
    example: `{
  "model": "neural-embed-v2",
  "input": "The quick brown fox"
}`,
    response: `{
  "object": "list",
  "data": [
    {
      "object": "embedding",
      "index": 0,
      "embedding": [0.0023064255, -0.009327292, ...]
    }
  ],
  "model": "neural-embed-v2",
  "usage": { "prompt_tokens": 5, "total_tokens": 5 }
}`,
  },
]

const methodColor: Record<string, string> = {
  GET: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  POST: 'text-green-400 bg-green-400/10 border-green-400/20',
  DELETE: 'text-red-400 bg-red-400/10 border-red-400/20',
}

export default function ApiReferencePage() {
  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/" className="hover:text-[#8b949e] transition-colors">Home</Link>
        <span>/</span>
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">API Reference</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        API Reference
      </h1>
      <p className="text-[#8b949e] mb-8 text-lg leading-relaxed">
        Complete reference documentation for the NeuralDocs REST API.
        All endpoints accept JSON bodies and return JSON responses.
      </p>

      {/* Base URL */}
      <div className="mb-10 rounded-lg border border-[#21262d] p-4" style={{ background: '#0d1117' }}>
        <p className="text-xs text-[#484f58] mb-1 uppercase tracking-wider font-semibold">Base URL</p>
        <code style={{ color: '#22c55e', background: 'none', fontSize: '0.95rem' }}>
          https://api.neuraldocs.ai
        </code>
      </div>

      {/* Endpoints */}
      <div className="space-y-12">
        {endpoints.map((ep, i) => (
          <div key={i} className="border border-[#21262d] rounded-xl overflow-hidden" style={{ background: '#0d1117' }}>
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#21262d]" style={{ background: '#161b22' }}>
              <span className={`text-xs font-bold font-mono px-2.5 py-1 rounded-md border ${methodColor[ep.method]}`}>
                {ep.method}
              </span>
              <code className="text-sm text-[#e6edf3]" style={{ background: 'none' }}>{ep.path}</code>
              <span className="ml-auto text-sm text-[#8b949e]">{ep.title}</span>
            </div>

            <div className="p-5 space-y-6">
              <p className="text-[#8b949e] text-sm leading-relaxed">{ep.desc}</p>

              {/* Parameters */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#484f58] mb-3">Parameters</h4>
                <div className="rounded-lg border border-[#21262d] overflow-hidden">
                  {ep.params.map((p, j) => (
                    <div key={j} className={`flex flex-wrap items-start gap-3 px-4 py-3 text-sm ${j > 0 ? 'border-t border-[#21262d]' : ''}`}>
                      <code className="text-[#22c55e] font-mono text-xs w-32 flex-shrink-0" style={{ background: 'none' }}>
                        {p.name}
                      </code>
                      <span className="text-xs text-[#484f58] font-mono">{p.type}</span>
                      <span className={`text-xs px-1.5 py-0.5 rounded ${p.required ? 'text-orange-400 bg-orange-400/10' : 'text-[#484f58] bg-[#161b22]'}`}>
                        {p.required ? 'required' : 'optional'}
                      </span>
                      <span className="text-[#8b949e] text-xs flex-1">{p.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Request/Response */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#484f58] mb-2">Request</h4>
                  <pre className="text-xs overflow-x-auto"><code>{ep.example}</code></pre>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#484f58] mb-2">Response</h4>
                  <pre className="text-xs overflow-x-auto"><code>{ep.response}</code></pre>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
