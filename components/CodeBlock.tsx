'use client'

import { useState } from 'react'

interface CodeBlockProps {
  code: string
  lang?: string
  filename?: string
}

const langLabels: Record<string, string> = {
  bash: 'Bash',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  python: 'Python',
  json: 'JSON',
  curl: 'cURL',
}

// Minimal syntax highlighter (no external deps)
function highlight(code: string, lang: string): string {
  if (lang === 'json') {
    return code
      .replace(/("[\w-]+")\s*:/g, '<span style="color:#7ee787">$1</span>:')
      .replace(/:\s*(".*?")/g, ': <span style="color:#a5d6ff">$1</span>')
      .replace(/:\s*(true|false|null)/g, ': <span style="color:#ff7b72">$1</span>')
      .replace(/:\s*(\d+\.?\d*)/g, ': <span style="color:#79c0ff">$1</span>')
  }
  if (lang === 'bash' || lang === 'curl') {
    return code
      .replace(/(#.*$)/gm, '<span style="color:#8b949e">$1</span>')
      .replace(/\b(export|curl|npm|pip|node|npx)\b/g, '<span style="color:#ff7b72">$1</span>')
      .replace(/(-H|-d|--data|--header|-X)\b/g, '<span style="color:#d2a8ff">$1</span>')
      .replace(/(".*?")/g, '<span style="color:#a5d6ff">$1</span>')
  }
  if (lang === 'typescript' || lang === 'javascript') {
    return code
      .replace(/(\/\/.*$)/gm, '<span style="color:#8b949e">$1</span>')
      .replace(/\b(import|from|export|const|let|var|async|await|return|new|function|class|interface|type|extends|implements)\b/g,
        '<span style="color:#ff7b72">$1</span>')
      .replace(/\b(true|false|null|undefined)\b/g, '<span style="color:#79c0ff">$1</span>')
      .replace(/(".*?"|'.*?'|`.*?`)/gs, '<span style="color:#a5d6ff">$1</span>')
      .replace(/\b(\d+)\b/g, '<span style="color:#79c0ff">$1</span>')
  }
  if (lang === 'python') {
    return code
      .replace(/(#.*$)/gm, '<span style="color:#8b949e">$1</span>')
      .replace(/\b(import|from|def|class|return|async|await|with|as|for|in|if|else|True|False|None)\b/g,
        '<span style="color:#ff7b72">$1</span>')
      .replace(/(".*?"|'.*?')/g, '<span style="color:#a5d6ff">$1</span>')
      .replace(/\b(\d+)\b/g, '<span style="color:#79c0ff">$1</span>')
  }
  return code
}

export default function CodeBlock({ code, lang = 'bash', filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const highlighted = highlight(code, lang)

  return (
    <div className="rounded-xl border border-[#21262d] overflow-hidden my-4">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#21262d]"
        style={{ background: '#161b22' }}>
        <div className="flex items-center gap-2">
          {filename && (
            <span className="text-xs font-mono text-[#8b949e]">{filename}</span>
          )}
          {!filename && (
            <span className="text-xs font-mono text-[#484f58]">{langLabels[lang] || lang}</span>
          )}
        </div>
        <button onClick={copy}
          className="flex items-center gap-1.5 text-xs text-[#484f58] hover:text-[#8b949e] transition-colors px-2 py-0.5 rounded">
          {copied ? (
            <>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Copied
            </>
          ) : (
            <>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>
      {/* Code */}
      <pre className="p-4 overflow-x-auto text-sm leading-7 !border-0 !rounded-none m-0"
        style={{ background: '#080c10' }}>
        <code
          className="font-mono"
          style={{ background: 'none', color: '#e6edf3', fontSize: '0.82rem' }}
          dangerouslySetInnerHTML={{ __html: highlighted }}
        />
      </pre>
    </div>
  )
}
