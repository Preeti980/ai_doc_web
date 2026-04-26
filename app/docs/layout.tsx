import type { Metadata } from 'next'
import DocsSidebar from '@/components/DocsSidebar'
import Navbar from '@/components/Navbar'
import SearchModal from '@/components/SearchModal'
import TableOfContents from '@/components/TableOfContents'

export const metadata: Metadata = {
  title: 'Documentation — NeuralDocs',
}

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <SearchModal />
      <div className="flex max-w-[1400px] mx-auto pt-14">
        <DocsSidebar />
        <main className="flex-1 min-w-0 px-6 py-10 lg:px-10">
          {children}
        </main>
        <TableOfContents />
      </div>
    </div>
  )
}
