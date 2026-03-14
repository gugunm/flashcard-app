import { Link } from 'react-router'
import type { Deck } from '../../lib/types'
import { CATEGORY_COLORS } from '../../lib/constants'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

interface DueDecksGridProps {
  decks: (Deck & { dueCount: number })[]
}

export default function DueDecksGrid({ decks }: DueDecksGridProps) {
  if (decks.length === 0) {
    return (
      <p className="text-sm text-gray-500 py-4">No cards due for review. Great work!</p>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {decks.map((deck) => (
        <div key={deck.id} className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between">
          <div>
            <h4 className="font-medium text-gray-900 text-sm">{deck.title}</h4>
            <div className="flex items-center gap-2 mt-1">
              <Badge className={CATEGORY_COLORS[deck.category]}>{deck.category}</Badge>
              <span className="text-xs text-gray-500">{deck.dueCount} cards due</span>
            </div>
          </div>
          <Link to={`/decks/${deck.id}/study`}>
            <Button size="sm">Study</Button>
          </Link>
        </div>
      ))}
    </div>
  )
}
