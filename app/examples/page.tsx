import type { Metadata } from 'next'
import ExampleCard from '@/components/ExampleCard'
import { getInstructionExamples } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Examples — Voxflow',
  description: 'Real plain-language instructions and what they produce.',
}

export default async function ExamplesPage() {
  const examples = await getInstructionExamples()

  return (
    <div className="max-w-6xl mx-auto px-5 py-20">
      <header className="max-w-2xl mb-14">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Say it plainly
        </h1>
        <p className="mt-4 text-lg text-gray-400 leading-relaxed">
          You don&apos;t need to know the words for the settings. Just say what
          you want it to feel like — these are real examples of how that works.
        </p>
      </header>

      {examples.length === 0 ? (
        <p className="text-gray-500">No examples have been added yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {examples.map((example) => (
            <ExampleCard key={example.id} example={example} />
          ))}
        </div>
      )}
    </div>
  )
}