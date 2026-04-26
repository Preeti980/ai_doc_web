import Link from 'next/link'
import CodeBlock from '@/components/CodeBlock'

export default function StreamingPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Streaming</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Streaming
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg leading-relaxed">
        Stream tokens as they are generated, enabling real-time, low-latency UI experiences like ChatGPT-style typewriter effects.
      </p>

      {/* How it works */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>How it works</h2>
        <p className="text-[#8b949e] mb-4 leading-relaxed">
          When <code>stream: true</code> is set, the API returns a
          <strong className="text-[#e6edf3]"> Server-Sent Events (SSE)</strong> stream instead of a single JSON response.
          Each event contains a delta with incremental text as the model generates it.
        </p>

        <div className="flex flex-col gap-3 my-6">
          {[
            { step: '1', label: 'Client sends request with stream: true' },
            { step: '2', label: 'Server opens SSE connection' },
            { step: '3', label: 'Tokens stream as delta events' },
            { step: '4', label: 'Final [DONE] event closes stream' },
          ].map(s => (
            <div key={s.step} className="flex items-center gap-4 p-3 rounded-lg border border-[#21262d]" style={{ background: '#0d1117' }}>
              <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e' }}>
                {s.step}
              </span>
              <span className="text-sm text-[#8b949e]">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Node.js example */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Node.js (SDK)</h2>
        <p className="text-[#8b949e] mb-4">The SDK handles SSE parsing automatically. Use <code>stream()</code> and iterate:</p>
        <CodeBlock lang="typescript" filename="stream.ts" code={`import NeuralAI from '@neuraldocs/sdk'

const client = new NeuralAI({ apiKey: process.env.NEURAL_API_KEY })

async function main() {
  const stream = await client.messages.stream({
    model: 'neural-3-turbo',
    max_tokens: 1024,
    messages: [{ role: 'user', content: 'Write a haiku about coding.' }],
  })

  // Print each token as it arrives
  for await (const chunk of stream) {
    if (chunk.type === 'content_block_delta') {
      process.stdout.write(chunk.delta.text)
    }
  }

  // Get the final accumulated message
  const finalMessage = await stream.finalMessage()
  console.log('\\nUsage:', finalMessage.usage)
}

main()`} />
      </section>

      {/* React / Next.js */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>React hook (Next.js)</h2>
        <p className="text-[#8b949e] mb-4">
          Use the <code>useChat</code> pattern with a Route Handler that proxies the SSE stream to the client:
        </p>
        <CodeBlock lang="typescript" filename="app/api/chat/route.ts" code={`import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  const { messages } = await req.json()

  const upstream = await fetch('https://api.neuraldocs.ai/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': process.env.NEURAL_API_KEY!,
    },
    body: JSON.stringify({
      model: 'neural-3-turbo',
      max_tokens: 2048,
      stream: true,
      messages,
    }),
  })

  // Proxy the SSE stream directly to the client
  return new Response(upstream.body, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  })
}`} />

        <CodeBlock lang="typescript" filename="hooks/useChat.ts" code={`'use client'

import { useState, useCallback } from 'react'

export function useChat() {
  const [messages, setMessages] = useState<{role:string;content:string}[]>([])
  const [streaming, setStreaming] = useState(false)

  const send = useCallback(async (userInput: string) => {
    const userMsg = { role: 'user', content: userInput }
    const updated = [...messages, userMsg]
    setMessages(updated)
    setStreaming(true)

    // Add empty assistant message to fill incrementally
    setMessages(m => [...m, { role: 'assistant', content: '' }])

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: updated }),
    })

    const reader = res.body!.getReader()
    const decoder = new TextDecoder()

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      for (const line of decoder.decode(value).split('\\n')) {
        if (!line.startsWith('data: ')) continue
        const data = line.slice(6)
        if (data === '[DONE]') break
        try {
          const { delta } = JSON.parse(data)
          if (delta?.text) {
            setMessages(m => {
              const copy = [...m]
              copy[copy.length - 1].content += delta.text
              return copy
            })
          }
        } catch { /* skip */ }
      }
    }

    setStreaming(false)
  }, [messages])

  return { messages, send, streaming }
}`} />
      </section>

      {/* SSE event format */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Event format</h2>
        <p className="text-[#8b949e] mb-4">Each SSE event has a <code>type</code> and associated data:</p>
        <CodeBlock lang="json" code={`// Stream opening
data: {"type":"message_start","message":{"id":"msg_01...","model":"neural-3-turbo"}}

// Token delta  
data: {"type":"content_block_delta","delta":{"type":"text_delta","text":"Hello"}}
data: {"type":"content_block_delta","delta":{"type":"text_delta","text":"!"}}

// Stream end
data: {"type":"message_delta","delta":{"stop_reason":"end_turn"},"usage":{"output_tokens":5}}
data: [DONE]`} />
      </section>
    </div>
  )
}
