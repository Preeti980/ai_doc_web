import Link from 'next/link'

const errors = [
  {
    code: 400,
    name: 'Bad Request',
    id: 'invalid_request_error',
    desc: 'The request body was malformed or missing required parameters.',
    examples: ['Missing required field: model', 'max_tokens must be a positive integer'],
  },
  {
    code: 401,
    name: 'Unauthorized',
    id: 'authentication_error',
    desc: 'The API key is missing, invalid, or has been revoked.',
    examples: ['Missing X-API-Key header', 'Invalid API key provided'],
  },
  {
    code: 403,
    name: 'Forbidden',
    id: 'permission_error',
    desc: 'The API key does not have permission to perform this action.',
    examples: ['Fine-tuning requires Pro plan or above', 'API key restricted to read-only'],
  },
  {
    code: 404,
    name: 'Not Found',
    id: 'not_found_error',
    desc: 'The requested resource was not found.',
    examples: ['Model neural-99-turbo does not exist', 'File upload abc123 not found'],
  },
  {
    code: 422,
    name: 'Unprocessable Entity',
    id: 'invalid_request_error',
    desc: 'The request parameters were valid JSON but semantically incorrect.',
    examples: ['Context length exceeded: 201,483 tokens > 200,000 limit'],
  },
  {
    code: 429,
    name: 'Too Many Requests',
    id: 'rate_limit_error',
    desc: 'You have exceeded your rate limit. See Retry-After header.',
    examples: ['Rate limit reached for model neural-3-turbo: 60 RPM'],
  },
  {
    code: 500,
    name: 'Internal Server Error',
    id: 'api_error',
    desc: 'An unexpected error occurred on our servers.',
    examples: ['Internal server error', 'Model inference failed'],
  },
  {
    code: 529,
    name: 'Overloaded',
    id: 'overloaded_error',
    desc: 'The API is temporarily overloaded. Retry with exponential backoff.',
    examples: ['API temporarily overloaded'],
  },
]

const codeColor: Record<number, string> = {
  400: 'text-orange-400 bg-orange-400/10',
  401: 'text-red-400 bg-red-400/10',
  403: 'text-red-400 bg-red-400/10',
  404: 'text-yellow-400 bg-yellow-400/10',
  422: 'text-orange-400 bg-orange-400/10',
  429: 'text-yellow-400 bg-yellow-400/10',
  500: 'text-red-400 bg-red-400/10',
  529: 'text-red-400 bg-red-400/10',
}

export default function ErrorsPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Error Codes</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Error Codes
      </h1>
      <p className="text-[#8b949e] mb-6 text-lg leading-relaxed">
        The API uses standard HTTP status codes. Every error response includes a structured JSON body.
      </p>

      {/* Error response format */}
      <div className="rounded-xl border border-[#21262d] overflow-hidden mb-10" style={{ background: '#0d1117' }}>
        <div className="px-4 py-2.5 border-b border-[#21262d] text-xs font-mono text-[#8b949e]" style={{ background: '#161b22' }}>
          Error response format
        </div>
        <pre className="p-4 text-xs leading-7 overflow-x-auto" style={{ background: '#080c10' }}>
          <code style={{ color: '#e6edf3' }}>{`{
  "type": "error",
  "error": {
    "type": "rate_limit_error",
    "message": "Rate limit reached for model neural-3-turbo: 60 RPM"
  }
}`}</code>
        </pre>
      </div>

      {/* Errors */}
      <div className="space-y-4">
        {errors.map(err => (
          <div key={err.code} className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117' }}>
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#21262d]" style={{ background: '#161b22' }}>
              <span className={`text-sm font-bold font-mono px-2 py-0.5 rounded ${codeColor[err.code] || 'text-gray-400 bg-gray-400/10'}`}>
                {err.code}
              </span>
              <span className="font-medium text-[#e6edf3]">{err.name}</span>
              <code className="text-xs text-[#484f58] ml-auto" style={{ background: 'none' }}>{err.id}</code>
            </div>
            <div className="px-4 py-3">
              <p className="text-sm text-[#8b949e] mb-2">{err.desc}</p>
              <div className="flex flex-wrap gap-2">
                {err.examples.map((ex, i) => (
                  <code key={i} className="text-xs px-2 py-1 rounded" style={{ background: '#161b22', color: '#8b949e' }}>
                    {ex}
                  </code>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Catching errors */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Catching errors</h2>
        <div className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117' }}>
          <div className="px-4 py-2.5 border-b border-[#21262d] text-xs font-mono text-[#8b949e]" style={{ background: '#161b22' }}>
            error-handling.ts
          </div>
          <pre className="p-4 text-xs leading-7 overflow-x-auto" style={{ background: '#080c10' }}>
            <code style={{ color: '#e6edf3' }}>{`import NeuralAI, { APIError } from '@neuraldocs/sdk'

try {
  const msg = await client.messages.create({ /* ... */ })
} catch (err) {
  if (err instanceof APIError) {
    console.error(err.status)   // 429
    console.error(err.name)     // rate_limit_error
    console.error(err.message)  // "Rate limit reached..."
    console.error(err.headers)  // { 'retry-after': '30', ... }

    if (err.status === 401) {
      console.error('Invalid API key — check your NEURAL_API_KEY')
    } else if (err.status === 429) {
      // implement backoff (see Rate Limits guide)
    } else if (err.status >= 500) {
      // transient error — safe to retry
    }
  } else {
    // Network error, timeout, etc.
    throw err
  }
}`}</code>
          </pre>
        </div>
      </section>
    </div>
  )
}
