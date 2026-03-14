import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router'
import { useDeck } from '../hooks/useDecks'
import { useCards } from '../hooks/useCards'
import { useDecks } from '../hooks/useDecks'
import { CATEGORY_COLORS, DIFFICULTY_COLORS } from '../lib/constants'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import SpeakButton from '../components/ui/SpeakButton'

export default function DeckDetailPage() {
  const { deckId } = useParams()
  const { deck, loading: deckLoading } = useDeck(deckId)
  const { cards, loading: cardsLoading } = useCards(deckId)
  const { deleteDeck } = useDecks()
  const navigate = useNavigate()
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  if (deckLoading || cardsLoading) return <LoadingSpinner />
  if (!deck) return <p className="text-gray-500">Deck not found.</p>

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{deck.title}</h1>
          {deck.description && (
            <p className="text-gray-500 mt-1">{deck.description}</p>
          )}
          <div className="flex items-center gap-2 mt-3">
            <Badge className={CATEGORY_COLORS[deck.category]}>{deck.category}</Badge>
            <Badge className={DIFFICULTY_COLORS[deck.difficulty]}>{deck.difficulty}</Badge>
            <span className="text-sm text-gray-400">{cards.length} cards</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Link to={`/decks/${deck.id}/edit`}>
            <Button variant="secondary">Edit</Button>
          </Link>
          <Button
            variant="danger"
            onClick={() => setShowDeleteModal(true)}
          >
            Delete
          </Button>
        </div>
      </div>

      {/* Cards preview */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Cards ({cards.length})</h2>
        {cards.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">No cards in this deck yet.</p>
            <Link to={`/decks/${deck.id}/edit`}>
              <Button>Add Cards</Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-2 mb-6">
              {cards.slice(0, 10).map((card, i) => (
                <div key={card.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                  <span className="text-xs text-gray-400 font-mono w-6">#{i + 1}</span>
                  {card.front_image_url && (
                    <img src={card.front_image_url} alt="" className="w-8 h-8 rounded object-cover shrink-0" />
                  )}
                  <span className="font-medium text-gray-900 flex-1 flex items-center gap-1">
                    {card.front_text}
                    <SpeakButton text={card.front_text} />
                  </span>
                  <span className="text-sm text-gray-500 flex-1">{card.back_text}</span>
                </div>
              ))}
              {cards.length > 10 && (
                <p className="text-sm text-gray-400 text-center pt-2">
                  and {cards.length - 10} more cards...
                </p>
              )}
            </div>
            <Link to={`/decks/${deck.id}/study`}>
              <Button size="lg" className="w-full">Start Studying</Button>
            </Link>
          </>
        )}
      </div>

      <Modal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Deck"
        variant="danger"
        confirmLabel="Delete"
        onConfirm={async () => {
          await deleteDeck(deck.id)
          navigate('/decks')
        }}
      >
        <p>Are you sure you want to delete "{deck.title}"? This action cannot be undone.</p>
      </Modal>
    </div>
  )
}
