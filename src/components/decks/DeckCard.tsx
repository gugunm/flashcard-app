import { Link } from 'react-router'
import type { Deck } from '../../lib/types'
import { CATEGORY_COLORS, DIFFICULTY_COLORS } from '../../lib/constants'
import Badge from '../ui/Badge'
import { pluralize } from '../../lib/utils'

interface DeckCardProps {
  deck: Deck
  linkPrefix?: string
}

export default function DeckCard({ deck, linkPrefix = '/decks' }: DeckCardProps) {
  return (
    <Link
      to={`${linkPrefix}/${deck.id}`}
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-indigo-200 transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-gray-900 line-clamp-1">{deck.title}</h3>
        {deck.is_public && (
          <Badge className="bg-blue-50 text-blue-700 ml-2 shrink-0">Public</Badge>
        )}
      </div>
      {deck.description && (
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{deck.description}</p>
      )}
      <div className="flex items-center gap-2 flex-wrap">
        <Badge className={CATEGORY_COLORS[deck.category]}>{deck.category}</Badge>
        <Badge className={DIFFICULTY_COLORS[deck.difficulty]}>{deck.difficulty}</Badge>
        <span className="text-xs text-gray-400 ml-auto">
          {deck.card_count} {pluralize(deck.card_count, 'card')}
        </span>
      </div>
    </Link>
  )
}
