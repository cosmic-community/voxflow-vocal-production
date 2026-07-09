import type { Feature } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface FeatureCardProps {
  feature: Feature
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  const name = getMetafieldValue(feature.metadata?.name) || feature.title
  const description = getMetafieldValue(feature.metadata?.description)
  const emoji = getMetafieldValue(feature.metadata?.icon_emoji)
  const image = feature.metadata?.image

  return (
    <div className="group rounded-2xl border border-ink-700 bg-ink-900 overflow-hidden hover:border-accent/50 transition-colors">
      {image?.imgix_url && (
        <div className="aspect-[16/9] overflow-hidden bg-ink-800">
          <img
            src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={225}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-6">
        {emoji && <div className="text-3xl mb-3">{emoji}</div>}
        <h3 className="text-lg font-semibold text-white mb-2">{name}</h3>
        {description && (
          <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
        )}
      </div>
    </div>
  )
}