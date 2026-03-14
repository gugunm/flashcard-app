import { useState } from 'react'
import type { Card } from '../../lib/types'
import Button from '../ui/Button'
import SpeakButton from '../ui/SpeakButton'
import CardEditor from './CardEditor'

interface CardListProps {
  cards: Card[]
  onUpdate: (cardId: string, updates: {
    front_text: string
    front_subtext: string | null
    back_text: string
    back_subtext: string | null
    front_image_url: string | null
    back_image_url: string | null
  }) => Promise<{ error: string | null }>
  onDelete: (cardId: string) => Promise<{ error: string | null }>
  onUploadImage?: (file: File) => Promise<string | null>
  onDeleteImage?: (url: string) => Promise<void>
}

export default function CardList({ cards, onUpdate, onDelete, onUploadImage, onDeleteImage }: CardListProps) {
  const [editingId, setEditingId] = useState<string | null>(null)

  return (
    <div className="space-y-3">
      {cards.map((card, index) => (
        <div key={card.id} className="bg-white border border-gray-200 rounded-lg p-4">
          {editingId === card.id ? (
            <CardEditor
              initialData={{
                front_text: card.front_text,
                front_subtext: card.front_subtext,
                back_text: card.back_text,
                back_subtext: card.back_subtext,
                front_image_url: card.front_image_url,
                back_image_url: card.back_image_url,
              }}
              onSave={async (data) => {
                await onUpdate(card.id, data)
                setEditingId(null)
              }}
              onUploadImage={onUploadImage}
              onDeleteImage={onDeleteImage}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                {card.front_image_url && (
                  <img src={card.front_image_url} alt="" className="w-10 h-10 rounded object-cover shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-gray-400 font-mono">#{index + 1}</span>
                    <span className="font-medium text-gray-900">{card.front_text}</span>
                    <SpeakButton text={card.front_text} />
                    {card.front_subtext && (
                      <span className="text-xs text-gray-400">({card.front_subtext})</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-600">
                    {card.back_text}
                    {card.back_subtext && (
                      <span className="text-gray-400 ml-2 italic">"{card.back_subtext}"</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-1 ml-4 shrink-0">
                <Button variant="ghost" size="sm" onClick={() => setEditingId(card.id)}>
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => onDelete(card.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
