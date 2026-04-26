import Link from 'next/link'
import CodeBlock from '@/components/CodeBlock'

export default function EmbeddingsPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Embeddings</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Embeddings
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg leading-relaxed">
        Convert text into dense vector representations for semantic search, clustering, classification, and retrieval-augmented generation (RAG).
      </p>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>What are embeddings?</h2>
        <p className="text-[#8b949e] mb-4 leading-relaxed">
          An embedding is a list of floating-point numbers that captures the semantic meaning of text. Texts with
          similar meaning have vectors that are close together in the high-dimensional embedding space.
        </p>
        <div className="grid sm:grid-cols-2 gap-3 mb-4">
          {[
            { icon: '🔍', label: 'Semantic search', desc: 'Find documents by meaning, not just keywords' },
            { icon: '🧩', label: 'Clustering', desc: 'Group similar items without labels' },
            { icon: '🤖', label: 'RAG pipelines', desc: 'Retrieve relevant context for LLMs' },
            { icon: '🏷️', label: 'Classification', desc: 'Train lightweight classifiers on embeddings' },
          ].map(({ icon, label, desc }) => (
            <div key={label} className="flex items-start gap-3 p-3 rounded-lg border border-[#21262d]" style={{ background: '#0d1117' }}>
              <span className="text-xl">{icon}</span>
              <div>
                <div className="text-sm font-medium text-[#e6edf3]">{label}</div>
                <div className="text-xs text-[#8b949e]">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Basic usage</h2>
        <CodeBlock lang="typescript" filename="embeddings.ts" code={`import NeuralAI from '@neuraldocs/sdk'

const client = new NeuralAI({ apiKey: process.env.NEURAL_API_KEY })

// Single text
const response = await client.embeddings.create({
  model: 'neural-embed-v2',
  input: 'The quick brown fox jumps over the lazy dog',
})

const vector = response.data[0].embedding
console.log(\`Vector dimension: \${vector.length}\`) // 1536

// Batch (up to 2048 texts per request)
const batchResponse = await client.embeddings.create({
  model: 'neural-embed-v2',
  input: [
    'Chocolate chip cookies',
    'Oatmeal raisin cookies',
    'Machine learning algorithms',
  ],
})

console.log(\`Got \${batchResponse.data.length} embeddings\`)`} />
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Semantic search example</h2>
        <CodeBlock lang="typescript" filename="semantic-search.ts" code={`function cosineSimilarity(a: number[], b: number[]): number {
  const dot = a.reduce((sum, val, i) => sum + val * b[i], 0)
  const magA = Math.sqrt(a.reduce((s, v) => s + v * v, 0))
  const magB = Math.sqrt(b.reduce((s, v) => s + v * v, 0))
  return dot / (magA * magB)
}

// Build a simple in-memory semantic search
const documents = [
  'How to bake sourdough bread',
  'Getting started with TypeScript',
  'Introduction to neural networks',
  'French bread recipe with poolish',
]

// Embed all documents once and store
const docsEmbedding = await client.embeddings.create({
  model: 'neural-embed-v2',
  input: documents,
})

const index = docsEmbedding.data.map((d, i) => ({
  text: documents[i],
  vector: d.embedding,
}))

// Search at query time
async function search(query: string, topK = 3) {
  const queryEmbed = await client.embeddings.create({
    model: 'neural-embed-v2',
    input: query,
  })

  const queryVec = queryEmbed.data[0].embedding

  return index
    .map(doc => ({ ...doc, score: cosineSimilarity(queryVec, doc.vector) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
}

const results = await search('bread baking tutorial')
// → [{ text: 'How to bake sourdough bread', score: 0.94 }, ...]`} />
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Models</h2>
        <div className="rounded-xl border border-[#21262d] overflow-hidden" style={{ background: '#0d1117' }}>
          {[
            { model: 'neural-embed-v2', dims: '1536', ctx: '8192', desc: 'Best quality, recommended for production' },
            { model: 'neural-embed-v2-small', dims: '512', ctx: '8192', desc: 'Faster & cheaper, lower accuracy' },
          ].map(({ model, dims, ctx, desc }, i) => (
            <div key={model} className={`px-4 py-3 ${i > 0 ? 'border-t border-[#21262d]' : ''}`}>
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <code className="text-sm text-[#22c55e]" style={{ background: 'none' }}>{model}</code>
                <span className="text-xs text-[#484f58]">{dims}-dim · {ctx} token context</span>
              </div>
              <p className="text-xs text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
