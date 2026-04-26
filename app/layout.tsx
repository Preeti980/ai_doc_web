import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NeuralDocs — AI Documentation Platform',
  description: 'Next-generation AI API documentation with interactive playground and real-time examples',
  keywords: ['AI', 'API', 'documentation', 'machine learning', 'LLM'],
  openGraph: {
    title: 'NeuralDocs',
    description: 'Next-generation AI documentation platform',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="noise">
        {children}
      </body>
    </html>
  )
}
