import Link from 'next/link'
import Hero from '@/components/Hero'
import FeatureCard from '@/components/FeatureCard'
import StepCard from '@/components/StepCard'
import GenreCard from '@/components/GenreCard'
import ExampleCard from '@/components/ExampleCard'
import {
  getSiteSettings,
  getFeatures,
  getSteps,
  getGenres,
  getInstructionExamples,
} from '@/lib/cosmic'

export default async function HomePage() {
  const [settings, features, steps, genres, examples] = await Promise.all([
    getSiteSettings(),
    getFeatures(),
    getSteps(),
    getGenres(),
    getInstructionExamples(),
  ])

  const previewGenres = genres.slice(0, 3)
  const previewExamples = examples.slice(0, 3)

  return (
    <div>
      <Hero settings={settings} />

      {features.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 py-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              What makes it different
            </h2>
            <p className="mt-4 text-gray-400">
              The creative workflow around your voice — not knobs and settings.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
        </section>
      )}

      {steps.length > 0 && (
        <section className="border-t border-ink-800 bg-ink-950">
          <div className="max-w-6xl mx-auto px-5 py-20">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                How it works
              </h2>
              <p className="mt-4 text-gray-400">
                Describe the feeling. Compare a few takes. Keep the one you love.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((step, index) => (
                <StepCard key={step.id} step={step} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {previewExamples.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 py-20">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Say it plainly
              </h2>
              <p className="mt-3 text-gray-400">Real instructions, real results.</p>
            </div>
            <Link
              href="/examples"
              className="text-sm font-semibold text-accent-soft hover:text-white transition-colors"
            >
              See all examples →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {previewExamples.map((example) => (
              <ExampleCard key={example.id} example={example} />
            ))}
          </div>
        </section>
      )}

      {previewGenres.length > 0 && (
        <section className="border-t border-ink-800 bg-ink-950">
          <div className="max-w-6xl mx-auto px-5 py-20">
            <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Tuned for your sound
                </h2>
                <p className="mt-3 text-gray-400">
                  Built first for urban Latin styles, with more on the way.
                </p>
              </div>
              <Link
                href="/genres"
                className="text-sm font-semibold text-accent-soft hover:text-white transition-colors"
              >
                See all genres →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {previewGenres.map((genre) => (
                <GenreCard key={genre.id} genre={genre} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}