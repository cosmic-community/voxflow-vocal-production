import type { HowItStep } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface StepCardProps {
  step: HowItStep
  index: number
}

export default function StepCard({ step, index }: StepCardProps) {
  const title = getMetafieldValue(step.metadata?.title) || step.title
  const description = getMetafieldValue(step.metadata?.description)
  const number = step.metadata?.step_number ?? index + 1
  const image = step.metadata?.image

  return (
    <div className="relative rounded-2xl border border-ink-700 bg-ink-900 p-7">
      <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-accent/15 border border-accent/40 text-accent-soft font-bold text-lg mb-5">
        {number}
      </div>
      {image?.imgix_url && (
        <div className="aspect-[16/9] rounded-xl overflow-hidden bg-ink-800 mb-5">
          <img
            src={`${image.imgix_url}?w=700&h=394&fit=crop&auto=format,compress`}
            alt={title}
            width={350}
            height={197}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
      )}
    </div>
  )
}