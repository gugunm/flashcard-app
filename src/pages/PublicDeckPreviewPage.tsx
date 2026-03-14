import { useParams, useNavigate } from 'react-router'
import { useDeck, useDecks } from '../hooks/useDecks'
import { useCards } from '../hooks/useCards'
import { CATEGORY_COLORS, DIFFICULTY_COLORS } from '../lib/constants'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { useState } from 'react'

export default function PublicDeckPreviewPage() {
  const { deckId } = useParams()
  const { deck, loading: deckLoading } = useDeck(deckId)
  const { cards, loading: cardsLoading } = useCards(deckId)
  const { cloneDeck } = useDecks()
  const navigate = useNavigate()
  const [cloning, setCloning] = useState(false)

  if (deckLoading || cardsLoading) return <LoadingSpinner />
  if (!deck) return <p className="text-gray-500">Deck not found.</p>

  async function handleClone() {
    setCloning(true)
    const { data } = await cloneDeck(deck!.id)
    if (data) {
      navigate(`/decks/${data.id}`)
    }
    setCloning(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{deck.title}</h1>
          {deck.description && <p className="text-gray-500 mt-1">{deck.description}</p>}
          <div className="flex items-center gap-2 mt-3">
            <Badge className={CATEGORY_COLORS[deck.category]}>{deck.category}</Badge>
            <Badge className={DIFFICULTY_COLORS[deck.difficulty]}>{deck.difficulty}</Badge>
            <span className="text-sm text-gray-400">{cards.length} cards</span>
          </div>
        </div>
        <Button onClick={handleClone} disabled={cloning}>
          {cloning ? 'Cloning...' : 'Clone to My Library'}
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Cards Preview</h2>
        <div className="space-y-2">
          {cards.map((card, i) => (
            <div key={card.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
              <span className="text-xs text-gray-400 font-mono w-6">#{i + 1}</span>
              {card.front_image_url && (
                <img src={card.front_image_url} alt="" className="w-8 h-8 rounded object-cover shrink-0" />
              )}
              <span className="font-medium text-gray-900 flex-1">{card.front_text}</span>
              <span className="text-sm text-gray-500 flex-1">{card.back_text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
