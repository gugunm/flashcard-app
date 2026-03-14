import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDecks } from '../hooks/useDecks'
import DeckForm from '../components/decks/DeckForm'

export default function CreateDeckPage() {
  const { createDeck } = useDecks()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Create New Deck</h1>
      <DeckForm
        submitLabel="Create Deck"
        loading={loading}
        onSubmit={async (data) => {
          setLoading(true)
          const { data: deck, error } = await createDeck(data)
          if (deck && !error) {
            navigate(`/decks/${deck.id}/edit`)
          }
          setLoading(false)
        }}
      />
    </div>
  )
}
