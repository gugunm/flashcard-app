import { useState } from 'react'
import { useParams, Link } from 'react-router'
import { useDeck, useDecks } from '../hooks/useDecks'
import { useCards } from '../hooks/useCards'
import DeckForm from '../components/decks/DeckForm'
import CardEditor from '../components/decks/CardEditor'
import CardList from '../components/decks/CardList'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import Button from '../components/ui/Button'

export default function EditDeckPage() {
  const { deckId } = useParams()
  const { deck, loading: deckLoading } = useDeck(deckId)
  const { updateDeck } = useDecks()
  const { cards, loading: cardsLoading, addCard, updateCard, deleteCard, uploadImage, deleteImage } = useCards(deckId)
  const [deckSaved, setDeckSaved] = useState(false)

  if (deckLoading || cardsLoading) return <LoadingSpinner />
  if (!deck) return <p className="text-gray-500">Deck not found.</p>

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Edit Deck</h1>
        <Link to={`/decks/${deck.id}`}>
          <Button variant="secondary">Back to Deck</Button>
        </Link>
      </div>

      {/* Deck metadata */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Deck Details</h2>
        {deckSaved && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">
            Deck updated successfully!
          </div>
        )}
        <DeckForm
          initialData={deck}
          submitLabel="Save Changes"
          onSubmit={async (data) => {
            await updateDeck(deck.id, data)
            setDeckSaved(true)
            setTimeout(() => setDeckSaved(false), 3000)
          }}
        />
      </div>

      {/* Cards */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Cards ({cards.length})
        </h2>

        {/* Add new card */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Add New Card</h3>
          <CardEditor
            onSave={async (card) => {
              await addCard(card)
            }}
            onUploadImage={uploadImage}
            onDeleteImage={deleteImage}
          />
        </div>

        {/* Existing cards */}
        {cards.length > 0 && (
          <CardList
            cards={cards}
            onUpdate={async (cardId, updates) => {
              return await updateCard(cardId, updates)
            }}
            onDelete={async (cardId) => {
              return await deleteCard(cardId)
            }}
            onUploadImage={uploadImage}
            onDeleteImage={deleteImage}
          />
        )}
      </div>
    </div>
  )
}
