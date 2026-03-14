import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDecks } from '../hooks/useDecks'
import DeckGrid from '../components/decks/DeckGrid'
import Button from '../components/ui/Button'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import EmptyState from '../components/ui/EmptyState'
import type { Category } from '../lib/types'
import { CATEGORIES } from '../lib/constants'

export default function MyDecksPage() {
  const { decks, loading } = useDecks()
  const navigate = useNavigate()
  const [filter, setFilter] = useState<Category | ''>('')

  const filtered = filter ? decks.filter((d) => d.category === filter) : decks

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">My Decks</h1>
        <Button onClick={() => navigate('/decks/new')}>Create Deck</Button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setFilter('')}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
            filter === '' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          All ({decks.length})
        </button>
        {CATEGORIES.map((cat) => {
          const count = decks.filter((d) => d.category === cat.value).length
          return (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                filter === cat.value
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.label} ({count})
            </button>
          )
        })}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No decks yet"
          description="Create your first flashcard deck to start learning English."
          actionLabel="Create Deck"
          onAction={() => navigate('/decks/new')}
        />
      ) : (
        <DeckGrid decks={filtered} />
      )}
    </div>
  )
}
