import Link from 'next/link'
import CodeBlock from '@/components/CodeBlock'

export default function ChatPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Chat Completions</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Chat Completions
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg leading-relaxed">
        The core API for generating conversational responses. Send a list of messages and receive an AI-generated reply.
      </p>

      {/* Overview */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Overview</h2>
        <p className="text-[#8b949e] mb-4 leading-relaxed">
          Chat completions allow you to have multi-turn conversations with our AI models. Each request includes the full
          conversation history, and the model generates the next assistant message.
        </p>
        <div className="grid sm:grid-cols-3 gap-3 mb-6">
          {[
            { label: 'Endpoint', value: 'POST /v1/messages' },
            { label: 'Max context', value: '200K tokens' },
            { label: 'Streaming', value: 'Supported' },
          ].map(({ label, value }) => (
            <div key={label} className="p-3 rounded-lg border border-[#21262d]" style={{ background: '#0d1117' }}>
              <div className="text-xs text-[#484f58] mb-1">{label}</div>
              <div className="text-sm font-mono text-[#22c55e]">{value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Basic example */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Basic example</h2>
        <p className="text-[#8b949e] mb-4 leading-relaxed">
          The simplest way to get a response is to send a single user message:
        </p>
        <CodeBlock lang="typescript" filename="basic-chat.ts" code={`import NeuralAI from '@neuraldocs/sdk'

const client = new NeuralAI({
  apiKey: process.env.NEURAL_API_KEY,
})

const message = await client.messages.create({
  model: 'neural-3-turbo',
  max_tokens: 1024,
  messages: [
    {
      role: 'user',
      content: 'What is the capital of France?',
    },
  ],
})

console.log(message.content[0].text)
// → "The capital of France is Paris."`} />
      </section>

      {/* Multi-turn */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Multi-turn conversations</h2>
        <p className="text-[#8b949e] mb-4 leading-relaxed">
          For multi-turn conversations, include the full message history in each request. The model uses this history
          to maintain context across turns.
        </p>
        <CodeBlock lang="typescript" filename="multi-turn.ts" code={`const messages = [
  { role: 'user',      content: 'My name is Alice.' },
  { role: 'assistant', content: 'Nice to meet you, Alice!' },
  { role: 'user',      content: 'What is my name?' },
]

const response = await client.messages.create({
  model: 'neural-3-turbo',
  max_tokens: 256,
  messages,
})

console.log(response.content[0].text)
// → "Your name is Alice."`} />
      </section>

      {/* System prompts */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>System prompts</h2>
        <p className="text-[#8b949e] mb-4 leading-relaxed">
          Use the <code>system</code> parameter to give the model a persona, set constraints, or provide context that
          applies to the whole conversation.
        </p>
        <CodeBlock lang="typescript" filename="system-prompt.ts" code={`const response = await client.messages.create({
  model: 'neural-3-turbo',
  max_tokens: 512,
  system: \`You are a senior TypeScript engineer. 
Respond only with code and brief inline comments. 
Always use strict types.\`,
  messages: [
    {
      role: 'user',
      content: 'Write a function to debounce async calls.',
    },
  ],
})`} />
      </section>

      {/* Response format */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Response format</h2>
        <p className="text-[#8b949e] mb-4 leading-relaxed">
          Every response includes the generated content, model metadata, stop reason, and token usage stats.
        </p>
        <CodeBlock lang="json" filename="response.json" code={`{
  "id": "msg_01XFDUDYJgAACzvnptvVoYEL",
  "type": "message",
  "role": "assistant",
  "content": [
    {
      "type": "text",
      "text": "The capital of France is Paris."
    }
  ],
  "model": "neural-3-turbo-20240307",
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "usage": {
    "input_tokens": 14,
    "output_tokens": 9
  }
}`} />
      </section>

      {/* Stop reasons */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Stop reasons</h2>
        <div className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117' }}>
          {[
            { reason: 'end_turn', desc: 'The model reached a natural stopping point.' },
            { reason: 'max_tokens', desc: 'The response hit the max_tokens limit.' },
            { reason: 'stop_sequence', desc: 'A custom stop sequence was encountered.' },
            { reason: 'tool_use', desc: 'The model called a tool (function calling).' },
          ].map(({ reason, desc }, i) => (
            <div key={reason} className={`flex items-start gap-4 px-4 py-3 ${i > 0 ? 'border-t border-[#21262d]' : ''}`}>
              <code className="text-xs font-mono text-[#22c55e] w-36 flex-shrink-0 mt-0.5" style={{ background: 'none' }}>{reason}</code>
              <span className="text-sm text-[#8b949e]">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Next steps */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Next steps</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { label: 'Streaming responses', href: '/docs/streaming', desc: 'Stream tokens in real-time' },
            { label: 'Function Calling', href: '/docs/function-calling', desc: 'Give models access to tools' },
          ].map(item => (
            <Link key={item.href} href={item.href}
              className="p-4 rounded-xl border border-[#21262d] hover:border-[#30363d] transition-all group"
              style={{ background: '#0d1117' }}>
              <div className="font-medium text-[#e6edf3] group-hover:text-[#22c55e] transition-colors mb-1">
                {item.label} →
              </div>
              <div className="text-xs text-[#8b949e]">{item.desc}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
