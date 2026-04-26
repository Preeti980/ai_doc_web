import Link from 'next/link'
import CodeBlock from '@/components/CodeBlock'

export default function FunctionCallingPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Function Calling</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Function Calling
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg leading-relaxed">
        Give models the ability to call your functions. Define tools in JSON Schema and let the AI decide when and how to use them.
      </p>

      {/* Concept */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>How it works</h2>

        <div className="grid grid-cols-1 gap-3 mb-6">
          {[
            { n: '1', t: 'You define tools', d: 'Describe your functions with JSON Schema — name, description, and parameters.' },
            { n: '2', t: 'Model decides to call', d: 'Based on the user message, the model decides if and which tool to invoke.' },
            { n: '3', t: 'You execute the tool', d: 'Your code runs the actual function and returns the result to the model.' },
            { n: '4', t: 'Model synthesizes', d: 'The model uses the tool result to form a final natural language response.' },
          ].map(s => (
            <div key={s.n} className="flex items-start gap-4 p-4 rounded-lg border border-[#21262d]" style={{ background: '#0d1117' }}>
              <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e' }}>
                {s.n}
              </span>
              <div>
                <div className="font-medium text-[#e6edf3] text-sm mb-0.5">{s.t}</div>
                <div className="text-xs text-[#8b949e]">{s.d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Define a tool */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Defining tools</h2>
        <CodeBlock lang="typescript" filename="tools.ts" code={`const tools = [
  {
    name: 'get_weather',
    description: 'Get the current weather for a given location.',
    input_schema: {
      type: 'object',
      properties: {
        location: {
          type: 'string',
          description: 'City and country, e.g. "London, UK"',
        },
        unit: {
          type: 'string',
          enum: ['celsius', 'fahrenheit'],
          description: 'Temperature unit to return',
        },
      },
      required: ['location'],
    },
  },
]`} />
      </section>

      {/* Full agentic loop */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Agentic loop</h2>
        <p className="text-[#8b949e] mb-4">
          A full tool-use loop: send tools, detect <code>tool_use</code> stop reason, execute, return results:
        </p>
        <CodeBlock lang="typescript" filename="agent-loop.ts" code={`import NeuralAI from '@neuraldocs/sdk'

const client = new NeuralAI({ apiKey: process.env.NEURAL_API_KEY })

// Your actual implementation
function get_weather(location: string, unit = 'celsius') {
  return { location, temperature: 22, unit, condition: 'Sunny' }
}

async function runAgent(userMessage: string) {
  const messages = [{ role: 'user', content: userMessage }]

  while (true) {
    const response = await client.messages.create({
      model: 'neural-3-turbo',
      max_tokens: 1024,
      tools,
      messages,
    })

    // Add assistant message to history
    messages.push({ role: 'assistant', content: response.content })

    if (response.stop_reason === 'end_turn') {
      // Final text response
      const text = response.content.find(b => b.type === 'text')
      return text?.text
    }

    if (response.stop_reason === 'tool_use') {
      const toolResults = []

      for (const block of response.content) {
        if (block.type !== 'tool_use') continue

        // Execute the tool
        let result
        if (block.name === 'get_weather') {
          result = get_weather(block.input.location, block.input.unit)
        }

        toolResults.push({
          type: 'tool_result',
          tool_use_id: block.id,
          content: JSON.stringify(result),
        })
      }

      // Return tool results
      messages.push({ role: 'user', content: toolResults })
    }
  }
}

const answer = await runAgent("What's the weather like in Tokyo?")
console.log(answer)
// → "The current weather in Tokyo is 22°C and Sunny."`} />
      </section>

      {/* Parallel tool calls */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Parallel tool calls</h2>
        <p className="text-[#8b949e] mb-4 leading-relaxed">
          The model can invoke multiple tools in a single turn. Your code should handle all <code>tool_use</code> blocks
          in the response and return all results together before the next model call.
        </p>
        <div className="p-4 rounded-lg border border-yellow-900/40 bg-yellow-950/20">
          <p className="text-sm text-yellow-200/70">
            <strong className="text-yellow-400">Tip:</strong> Run parallel tool calls concurrently with{' '}
            <code>Promise.all()</code> to minimize latency before resuming the loop.
          </p>
        </div>
      </section>

      {/* Tips */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Best practices</h2>
        <ul className="space-y-2 text-sm text-[#8b949e]">
          {[
            'Write clear, specific tool descriptions — they directly influence model decision-making.',
            'Use JSON Schema validation on tool inputs before executing to prevent unexpected calls.',
            'Add a max_iterations guard to your agent loop to prevent infinite recursion.',
            'Log all tool calls and results for debugging and observability.',
            'Consider tool_choice: "any" to force the model to always call a tool.',
          ].map((t, i) => (
            <li key={i} className="flex items-start gap-2">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#22c55e" strokeWidth={2.5} className="flex-shrink-0 mt-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {t}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
