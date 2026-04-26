import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center"
      style={{ background: '#080c10' }}>
      <div className="relative mb-8">
        <div className="text-[10rem] font-bold leading-none select-none"
          style={{ fontFamily: 'Syne, sans-serif', color: 'rgba(34,197,94,0.08)' }}>
          404
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-4xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#e6edf3' }}>
            Page not found
          </div>
        </div>
      </div>

      <p className="text-[#8b949e] mb-8 max-w-md leading-relaxed">
        The page you're looking for doesn't exist or has been moved.
        Try searching the docs or navigating from the home page.
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        <Link href="/" className="px-5 py-2.5 rounded-lg text-sm font-medium transition-all"
          style={{ background: '#22c55e', color: '#080c10' }}>
          Go home
        </Link>
        <Link href="/docs" className="px-5 py-2.5 rounded-lg text-sm border border-[#21262d] text-[#e6edf3] hover:border-[#30363d] transition-all">
          View docs
        </Link>
      </div>
    </div>
  )
}
