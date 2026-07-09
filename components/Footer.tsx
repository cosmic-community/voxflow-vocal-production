import Link from 'next/link'
import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface FooterProps {
  settings: SiteSettings | null
}

export default function Footer({ settings }: FooterProps) {
  const brandName = getMetafieldValue(settings?.metadata?.brand_name) || 'Voxflow'
  const tagline = getMetafieldValue(settings?.metadata?.tagline)
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ink-700/60 bg-ink-950">
      <div className="max-w-6xl mx-auto px-5 py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🎤</span>
              <span className="text-lg font-bold text-white">{brandName}</span>
            </div>
            {tagline && <p className="text-sm text-gray-400 leading-relaxed">{tagline}</p>}
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/features" className="text-sm text-gray-400 hover:text-white transition-colors">
              Features
            </Link>
            <Link href="/how-it-works" className="text-sm text-gray-400 hover:text-white transition-colors">
              How It Works
            </Link>
            <Link href="/genres" className="text-sm text-gray-400 hover:text-white transition-colors">
              Genres
            </Link>
            <Link href="/examples" className="text-sm text-gray-400 hover:text-white transition-colors">
              Examples
            </Link>
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-ink-800 text-xs text-gray-500">
          © {year} {brandName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}