import Link from 'next/link'
import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface HeaderProps {
  settings: SiteSettings | null
}

export default function Header({ settings }: HeaderProps) {
  const brandName = getMetafieldValue(settings?.metadata?.brand_name) || 'Voxflow'
  const logo = settings?.metadata?.logo

  const links = [
    { href: '/features', label: 'Features' },
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/genres', label: 'Genres' },
    { href: '/examples', label: 'Examples' },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-ink-700/60 bg-ink-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          {logo?.imgix_url ? (
            <img
              src={`${logo.imgix_url}?w=72&h=72&fit=crop&auto=format,compress`}
              alt={brandName}
              width={36}
              height={36}
              className="w-9 h-9 rounded-lg object-cover"
            />
          ) : (
            <span className="text-2xl">🎤</span>
          )}
          <span className="text-lg font-bold tracking-tight text-white">{brandName}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}