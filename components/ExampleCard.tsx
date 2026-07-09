import type { InstructionExample } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface ExampleCardProps {
  example: InstructionExample
}

export default function ExampleCard({ example }: ExampleCardProps) {
  const instruction = getMetafieldValue(example.metadata?.instruction) || example.title
  const whatHappens = getMetafieldValue(example.metadata?.what_happens)
  const relatedGenre = example.metadata?.related_genre
  const genreName = relatedGenre
    ? getMetafieldValue(relatedGenre.metadata?.name) || relatedGenre.title
    : ''

  return (
    <div className="rounded-2xl border border-ink-700 bg-ink-900 p-7">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-accent-soft text-lg">💬</span>
        <p className="text-lg font-semibold text-white italic">&ldquo;{instruction}&rdquo;</p>
      </div>
      {whatHappens && (
        <div className="pl-4 border-l-2 border-accent/40">
          <p className="text-sm text-gray-400 leading-relaxed">{whatHappens}</p>
        </div>
      )}
      {genreName && (
        <span className="inline-block mt-5 px-3 py-1 rounded-full bg-ink-800 border border-ink-700 text-xs text-gray-400">
          {genreName}
        </span>
      )}
    </div>
  )
}