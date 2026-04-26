import Link from 'next/link'
import CodeBlock from '@/components/CodeBlock'

export default function VisionPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-[#484f58] mb-8 font-mono">
        <Link href="/docs" className="hover:text-[#8b949e] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[#8b949e]">Vision</span>
      </div>

      <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
        Vision API
      </h1>
      <p className="text-[#8b949e] mb-10 text-lg leading-relaxed">
        Send images alongside text in your messages. The model can analyze, describe, extract text, and reason about visual content.
      </p>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Supported formats</h2>
        <div className="grid grid-cols-4 gap-3">
          {['JPEG', 'PNG', 'GIF', 'WEBP'].map(fmt => (
            <div key={fmt} className="text-center p-3 rounded-lg border border-[#21262d] text-sm font-mono text-[#22c55e]"
              style={{ background: '#0d1117' }}>
              .{fmt.toLowerCase()}
            </div>
          ))}
        </div>
        <p className="text-xs text-[#484f58] mt-3">Max image size: 20MB. Images are not stored after processing.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Send a URL</h2>
        <CodeBlock lang="typescript" filename="vision-url.ts" code={`const response = await client.messages.create({
  model: 'neural-3-turbo', // must be a vision-capable model
  max_tokens: 1024,
  messages: [
    {
      role: 'user',
      content: [
        {
          type: 'image',
          source: {
            type: 'url',
            url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/PNG_transparency_demonstration_1.png/280px-PNG_transparency_demonstration_1.png',
          },
        },
        {
          type: 'text',
          text: 'What is in this image? Describe in detail.',
        },
      ],
    },
  ],
})`} />
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Send base64 image</h2>
        <CodeBlock lang="typescript" filename="vision-base64.ts" code={`import { readFileSync } from 'fs'

const imageData = readFileSync('screenshot.png')
const base64 = imageData.toString('base64')

const response = await client.messages.create({
  model: 'neural-3-turbo',
  max_tokens: 1024,
  messages: [
    {
      role: 'user',
      content: [
        {
          type: 'image',
          source: {
            type: 'base64',
            media_type: 'image/png',
            data: base64,
          },
        },
        {
          type: 'text',
          text: 'Extract all text from this screenshot.',
        },
      ],
    },
  ],
})`} />
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Multiple images</h2>
        <CodeBlock lang="typescript" filename="vision-multi.ts" code={`// Compare two images in a single message
const response = await client.messages.create({
  model: 'neural-3-turbo',
  max_tokens: 512,
  messages: [
    {
      role: 'user',
      content: [
        { type: 'image', source: { type: 'url', url: 'https://example.com/before.jpg' } },
        { type: 'image', source: { type: 'url', url: 'https://example.com/after.jpg' } },
        { type: 'text', text: 'What changed between these two images?' },
      ],
    },
  ],
})`} />
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-[#e6edf3]" style={{ fontFamily: 'Syne, sans-serif' }}>Common use cases</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { icon: '📄', title: 'Document OCR', desc: 'Extract text from scanned documents, invoices, forms' },
            { icon: '🖼️', title: 'Image captioning', desc: 'Generate alt text and accessibility descriptions' },
            { icon: '📊', title: 'Chart analysis', desc: 'Interpret graphs, charts, and data visualizations' },
            { icon: '🔍', title: 'Visual QA', desc: 'Answer questions about image content' },
            { icon: '🏷️', title: 'Classification', desc: 'Categorize products, defects, or scenes' },
            { icon: '🏗️', title: 'UI review', desc: 'Analyze screenshots for design and accessibility' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3 p-3 rounded-lg border border-[#21262d]" style={{ background: '#0d1117' }}>
              <span className="text-xl">{icon}</span>
              <div>
                <div className="text-sm font-medium text-[#e6edf3]">{title}</div>
                <div className="text-xs text-[#8b949e]">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
