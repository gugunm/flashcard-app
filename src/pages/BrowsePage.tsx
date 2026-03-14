import { useState } from 'react'
import { usePublicDecks } from '../hooks/useDecks'
import type { Category, Difficulty } from '../lib/types'
import DeckGrid from '../components/decks/DeckGrid'
import BrowseFilters from '../components/browse/BrowseFilters'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import EmptyState from '../components/ui/EmptyState'

export default function BrowsePage() {
  const [category, setCategory] = useState<Category | ''>('')
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('')
  const { decks, loading } = usePublicDecks(
    category || undefined,
    difficulty || undefined,
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Browse Public Decks</h1>
        <p className="text-gray-500 mt-1">Discover and clone decks created by the community</p>
      </div>

      <BrowseFilters
        category={category}
        difficulty={difficulty}
        onCategoryChange={setCategory}
        onDifficultyChange={setDifficulty}
      />

      {loading ? (
        <LoadingSpinner />
      ) : decks.length === 0 ? (
        <EmptyState
          title="No public decks found"
          description="No decks match your filters. Try adjusting your search criteria."
        />
      ) : (
        <DeckGrid decks={decks} linkPrefix="/browse" />
      )}
    </div>
  )
}
