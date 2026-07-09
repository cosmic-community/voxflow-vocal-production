import type { Genre } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface GenreCardProps {
  genre: Genre
}

export default function GenreCard({ genre }: GenreCardProps) {
  const name = getMetafieldValue(genre.metadata?.name) || genre.title
  const description = getMetafieldValue(genre.metadata?.description)
  const availability = getMetafieldValue(genre.metadata?.availability)
  const image = genre.metadata?.image

  const isAvailable = availability.toLowerCase().includes('available')

  return (
    <div className="rounded-2xl border border-ink-700 bg-ink-900 overflow-hidden">
      {image?.imgix_url && (
        <div className="aspect-[3/2] overflow-hidden bg-ink-800">
          <img
            src={`${image.imgix_url}?w=700&h=467&fit=crop&auto=format,compress`}
            alt={name}
            width={350}
            height={233}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-lg font-semibold text-white">{name}</h3>
          {availability && (
            <span
              className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-medium ${
                isAvailable
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
              }`}
            >
              {availability}
            </span>
          )}
        </div>
        {description && (
          <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
        )}
      </div>
    </div>
  )
}