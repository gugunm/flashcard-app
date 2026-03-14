import type { Deck } from '../../lib/types'
import DeckCard from './DeckCard'

interface DeckGridProps {
  decks: Deck[]
  linkPrefix?: string
}

export default function DeckGrid({ decks, linkPrefix }: DeckGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {decks.map((deck) => (
        <DeckCard key={deck.id} deck={deck} linkPrefix={linkPrefix} />
      ))}
    </div>
  )
}
