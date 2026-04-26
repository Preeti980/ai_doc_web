import Link from 'next/link'

const links = {
  'Documentation': [
    { label: 'Getting Started', href: '/docs' },
    { label: 'API Reference', href: '/docs/api-reference' },
    { label: 'SDK Libraries', href: '/docs/sdks' },
    { label: 'Changelog', href: '/docs/changelog' },
  ],
  'Products': [
    { label: 'Chat API', href: '/docs/chat' },
    { label: 'Embeddings', href: '/docs/embeddings' },
    { label: 'Fine-tuning', href: '/docs/fine-tuning' },
    { label: 'Vision', href: '/docs/vision' },
  ],
  'Company': [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Status', href: '#' },
    { label: 'Security', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-[#21262d] mt-auto" style={{ background: '#080c10' }}>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 font-bold text-lg mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              NeuralDocs
            </div>
            <p className="text-sm text-[#8b949e] leading-relaxed">
              Production-grade AI API documentation. Build with confidence.
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#484f58] mb-4">{section}</h4>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-[#8b949e] hover:text-[#e6edf3] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#21262d] pt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#484f58]">© 2026 NeuralDocs. Built with Next.js & TypeScript.</p>
          <div className="flex items-center gap-4 text-xs text-[#484f58]">
            <Link href="#" className="hover:text-[#8b949e] transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-[#8b949e] transition-colors">Terms</Link>
            <Link href="https://github.com" target="_blank" className="hover:text-[#8b949e] transition-colors">GitHub</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
