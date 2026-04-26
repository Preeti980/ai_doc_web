import { NextRequest, NextResponse } from 'next/server'

function generateDemoResponse(lastMessage: string, model: string, system: string): string {
  const msg = lastMessage.toLowerCase()

  if (msg.includes('hello') || msg.includes('hi ') || msg.startsWith('hi')) {
    return `Hello! I'm **${model}** running in demo mode on NeuralDocs. 👋\n\nI'm here to help you explore the API capabilities. You can ask me about:\n- Code examples and debugging\n- Explanations of AI concepts\n- Writing and summarization\n- API integration questions\n\nWhat can I help you with today?`
  }

  if (msg.includes('stream') || msg.includes('streaming')) {
    return `Streaming with NeuralDocs works via Server-Sent Events:\n\n\`\`\`typescript\nconst stream = await client.messages.stream({\n  model: '${model}',\n  max_tokens: 1024,\n  messages: [{ role: 'user', content: 'Write me a story' }],\n})\n\nfor await (const chunk of stream) {\n  if (chunk.type === 'content_block_delta') {\n    process.stdout.write(chunk.delta.text)\n  }\n}\n\`\`\`\n\nCheck out the Streaming docs for React integration patterns!`
  }

  if (msg.includes('code') || msg.includes('function') || msg.includes('python') || msg.includes('typescript')) {
    return `Here's a quick example using the NeuralDocs Node.js SDK:\n\n\`\`\`typescript\nimport NeuralAI from '@neuraldocs/sdk'\n\nconst client = new NeuralAI({\n  apiKey: process.env.NEURAL_API_KEY,\n})\n\nconst response = await client.messages.create({\n  model: '${model}',\n  max_tokens: 1024,\n  messages: [\n    { role: 'user', content: 'Your prompt here' }\n  ],\n})\n\nconsole.log(response.content[0].text)\n\`\`\`\n\nThis is demo mode — set your NEURAL_API_KEY to get live AI responses!`
  }

  if (msg.includes('model') || msg.includes('which model')) {
    return `Available models on NeuralDocs:\n\n• **neural-3-opus** — Most capable, complex reasoning\n• **neural-3-turbo** — Best balance of speed & quality ✓\n• **neural-3-haiku** — Fastest, high-throughput tasks\n• **neural-embed-v2** — Text embeddings (1536-dim)\n\nYou're currently using: \`${model}\`\n\nSee the Models page for full specs and pricing.`
  }

  return `You asked: "${lastMessage}"\n\nI'm **${model}** running in **demo mode** on the NeuralDocs playground. This is a simulated response.\n\nTo connect a real AI model:\n1. Get an API key from the dashboard\n2. Add \`NEURAL_API_KEY=your_key\` to \`.env.local\`\n3. Uncomment the real API call in \`app/api/chat/route.ts\`\n\n**Active parameters:** model=${model}, system="${system.slice(0, 60)}${system.length > 60 ? '...' : ''}"`
}

export async function POST(req: NextRequest) {
  try {
    const { messages, model, temperature, max_tokens, system } = await req.json()

    // --- Production: uncomment and replace with real API call ---
    // const res = await fetch('https://api.neuraldocs.ai/v1/messages', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'X-API-Key': process.env.NEURAL_API_KEY!,
    //   },
    //   body: JSON.stringify({ model, messages, max_tokens, system, temperature }),
    // })
    // if (!res.ok) {
    //   const err = await res.json()
    //   return NextResponse.json({ error: err.error?.message }, { status: res.status })
    // }
    // const data = await res.json()
    // return NextResponse.json({ content: data.content[0].text })
    // -----------------------------------------------------------

    const lastMsg = messages[messages.length - 1]?.content || ''
    const content = generateDemoResponse(lastMsg, model || 'neural-3-turbo', system || '')

    await new Promise(r => setTimeout(r, 600 + Math.random() * 700))

    return NextResponse.json({
      content,
      usage: {
        input_tokens: Math.floor(messages.reduce((a: number, m: { content: string }) => a + m.content.length / 4, 0)),
        output_tokens: Math.floor(content.length / 4),
      },
    })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
