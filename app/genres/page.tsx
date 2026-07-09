import type { Metadata } from 'next'
import GenreCard from '@/components/GenreCard'
import { getGenres } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Genres — Voxflow',
  description: 'Voxflow is tuned first for urban Latin styles, with more coming soon.',
}

export default async function GenresPage() {
  const genres = await getGenres()

  return (
    <div className="max-w-6xl mx-auto px-5 py-20">
      <header className="max-w-2xl mb-14">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Tuned for your sound
        </h1>
        <p className="mt-4 text-lg text-gray-400 leading-relaxed">
          Voxflow is built first for urban Latin genres — Mexican rap, Latin
          trap, corridos urbanos, reggaetón, and drill. More styles are on the
          way.
        </p>
      </header>

      {genres.length === 0 ? (
        <p className="text-gray-500">No genres have been added yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {genres.map((genre) => (
            <GenreCard key={genre.id} genre={genre} />
          ))}
        </div>
      )}
    </div>
  )
}