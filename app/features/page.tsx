import type { Metadata } from 'next'
import FeatureCard from '@/components/FeatureCard'
import { getFeatures } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Features — Voxflow',
  description: 'The creative workflow that makes Voxflow different.',
}

export default async function FeaturesPage() {
  const features = await getFeatures()

  return (
    <div className="max-w-6xl mx-auto px-5 py-20">
      <header className="max-w-2xl mb-14">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Features
        </h1>
        <p className="mt-4 text-lg text-gray-400 leading-relaxed">
          Voxflow competes on the workflow around your voice — exploring
          variations and comparing by ear, instead of fiddling with settings.
        </p>
      </header>

      {features.length === 0 ? (
        <p className="text-gray-500">No features have been added yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      )}
    </div>
  )
}