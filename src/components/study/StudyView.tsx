import { useState, useCallback } from 'react'
import { FlashcardArray, Flashcard, useFlashcard } from 'react-quizlet-flashcard'
import 'react-quizlet-flashcard/dist/index.css'
import type { Card, Rating } from '../../lib/types'
import FlashcardContent from './FlashcardContent'
import RatingButtons from './RatingButtons'
import Button from '../ui/Button'

interface StudyViewProps {
  cards: Card[]
  onRate: (cardId: string, rating: Rating) => Promise<void>
  onComplete: () => void
}

export default function StudyView({ cards, onRate, onComplete }: StudyViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [rated, setRated] = useState(false)
  const singleCardFlipHook = useFlashcard({ manualFlip: true })

  const deck = cards.map((card) => ({
    id: card.id,
    front: {
      html: <FlashcardContent text={card.front_text} subtext={card.front_subtext} imageUrl={card.front_image_url} />,
    },
    back: {
      html: <FlashcardContent text={card.back_text} subtext={card.back_subtext} imageUrl={card.back_image_url} />,
    },
  }))

  const handleRate = useCallback(
    async (rating: Rating) => {
      const card = cards[currentIndex]
      if (!card) return
      await onRate(card.id, rating)
      setRated(true)

      // Auto-advance after a short delay
      setTimeout(() => {
        if (currentIndex < cards.length - 1) {
          setCurrentIndex((prev) => prev + 1)
          setFlipped(false)
          setRated(false)
        } else {
          onComplete()
        }
      }, 500)
    },
    [currentIndex, cards, onRate, onComplete],
  )

  return (
    <div className="max-w-2xl mx-auto px-2 sm:px-0">
      {/* Progress indicator */}
      <div className="mb-4 sm:mb-6">
        <div className="flex justify-between text-xs sm:text-sm text-gray-500 mb-2">
          <span>Card {currentIndex + 1} of {cards.length}</span>
          <span>{Math.round(((currentIndex) / cards.length) * 100)}% complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentIndex / cards.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Flashcard - use single Flashcard for 1-card decks to avoid duplicate key warning in FlashcardArray */}
      <div
        className="flex justify-center mb-4 sm:mb-6 overflow-hidden"
        onClick={() => setFlipped(true)}
      >
        {deck.length === 1 ? (
          <Flashcard
            front={deck[0].front}
            back={deck[0].back}
            flipHook={singleCardFlipHook}
            manualFlip
            style={{ width: '100%', maxWidth: '100%' }}
          />
        ) : (
          <FlashcardArray
            deck={deck}
            style={{ width: '100%', maxWidth: '100%' }}
          />
        )}
      </div>

      {/* Rating buttons - show after flip */}
      {flipped && !rated ? (
        <RatingButtons onRate={handleRate} />
      ) : !flipped ? (
        <p className="text-center text-sm text-gray-400">Tap the card to reveal the answer</p>
      ) : null}

      {/* Navigation */}
      <div className="flex justify-between mt-6 sm:mt-8">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            if (currentIndex > 0) {
              setCurrentIndex((prev) => prev - 1)
              setFlipped(false)
              setRated(false)
            }
          }}
          disabled={currentIndex === 0}
        >
          Previous
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            if (currentIndex < cards.length - 1) {
              setCurrentIndex((prev) => prev + 1)
              setFlipped(false)
              setRated(false)
            } else {
              onComplete()
            }
          }}
        >
          {currentIndex === cards.length - 1 ? 'Finish' : 'Skip'}
        </Button>
      </div>
    </div>
  )
}
