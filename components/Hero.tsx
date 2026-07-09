import Link from 'next/link'
import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface HeroProps {
  settings: SiteSettings | null
}

export default function Hero({ settings }: HeroProps) {
  const headline =
    getMetafieldValue(settings?.metadata?.hero_headline) ||
    'Say what you want your voice to feel like.'
  const subheadline =
    getMetafieldValue(settings?.metadata?.hero_subheadline) ||
    'Describe the feeling in plain words. Get back a few takes to compare by ear and choose your favorite.'
  const ctaLabel = getMetafieldValue(settings?.metadata?.cta_label) || 'See how it works'
  const comingSoon = getMetafieldValue(settings?.metadata?.coming_soon_notice)

  return (
    <section className="section-glow relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-5 pt-24 pb-20 text-center">
        <span className="inline-block mb-6 px-4 py-1.5 rounded-full border border-accent/40 bg-accent/10 text-accent-soft text-xs font-medium tracking-wide">
          Vocal production, in plain language
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
          {headline}
        </h1>

        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
          {subheadline}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/how-it-works"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-accent text-white font-semibold hover:bg-accent-soft transition-colors"
          >
            {ctaLabel}
          </Link>
          <Link
            href="/examples"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl border border-ink-600 text-gray-200 font-semibold hover:border-ink-600 hover:bg-ink-800 transition-colors"
          >
            See examples
          </Link>
        </div>

        {comingSoon && (
          <p className="mt-8 text-sm text-gray-500 max-w-xl mx-auto">{comingSoon}</p>
        )}

        <div className="mt-16 flex flex-wrap items-center justify-center gap-3 text-sm text-gray-400">
          {['"make it warmer"', '"más agresiva"', '"more intimate"'].map((phrase) => (
            <span
              key={phrase}
              className="px-4 py-2 rounded-lg bg-ink-800/70 border border-ink-700 font-medium"
            >
              {phrase}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}