import type { Metadata } from 'next'
import StepCard from '@/components/StepCard'
import { getSteps } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'How It Works — Voxflow',
  description: 'Describe the feeling, compare a few takes, and keep your favorite.',
}

export default async function HowItWorksPage() {
  const steps = await getSteps()

  return (
    <div className="max-w-6xl mx-auto px-5 py-20">
      <header className="max-w-2xl mb-14">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          How it works
        </h1>
        <p className="mt-4 text-lg text-gray-400 leading-relaxed">
          You give an instruction in plain words. Voxflow gives you back a few
          takes to compare side by side. You pick the one you love — and your
          past sessions stay grouped together.
        </p>
      </header>

      {steps.length === 0 ? (
        <p className="text-gray-500">No steps have been added yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <StepCard key={step.id} step={step} index={index} />
          ))}
        </div>
      )}
    </div>
  )
}