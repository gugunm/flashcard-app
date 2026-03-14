import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { compressImage } from '../lib/image-utils'
import type { Card } from '../lib/types'
import { useAuth } from './useAuth'

export function useCards(deckId: string | undefined) {
  const { user } = useAuth()
  const [cards, setCards] = useState<Card[]>([])
  const [loading, setLoading] = useState(true)

  const fetchCards = useCallback(async () => {
    if (!deckId) return
    setLoading(true)
    const { data } = await supabase
      .from('cards')
      .select('*')
      .eq('deck_id', deckId)
      .order('sort_order')
    setCards(data ?? [])
    setLoading(false)
  }, [deckId])

  useEffect(() => {
    fetchCards()
  }, [fetchCards])

  async function uploadImage(file: File): Promise<string | null> {
    if (!user || !deckId) return null
    const compressed = await compressImage(file)
    const ext = 'jpg'
    const path = `${user.id}/${deckId}/${crypto.randomUUID()}.${ext}`
    const { error } = await supabase.storage
      .from('card-images')
      .upload(path, compressed, { contentType: 'image/jpeg' })
    if (error) return null
    const { data } = supabase.storage.from('card-images').getPublicUrl(path)
    return data.publicUrl
  }

  async function deleteImage(url: string) {
    const match = url.match(/card-images\/(.+)$/)
    if (!match) return
    await supabase.storage.from('card-images').remove([match[1]])
  }

  async function addCard(card: {
    front_text: string
    front_subtext: string | null
    back_text: string
    back_subtext: string | null
    front_image_url: string | null
    back_image_url: string | null
  }) {
    if (!deckId) return { error: 'No deck ID' }
    const { data, error } = await supabase
      .from('cards')
      .insert({
        deck_id: deckId,
        ...card,
        sort_order: cards.length,
      })
      .select()
      .single()
    if (!error && data) setCards((prev) => [...prev, data])
    return { error: error?.message ?? null }
  }

  async function updateCard(cardId: string, updates: Partial<Pick<Card, 'front_text' | 'front_subtext' | 'back_text' | 'back_subtext' | 'front_image_url' | 'back_image_url'>>) {
    const { error } = await supabase
      .from('cards')
      .update(updates)
      .eq('id', cardId)
    if (!error) {
      setCards((prev) =>
        prev.map((c) => (c.id === cardId ? { ...c, ...updates } : c)),
      )
    }
    return { error: error?.message ?? null }
  }

  async function deleteCard(cardId: string) {
    const card = cards.find((c) => c.id === cardId)
    if (card?.front_image_url) await deleteImage(card.front_image_url)
    if (card?.back_image_url) await deleteImage(card.back_image_url)
    const { error } = await supabase.from('cards').delete().eq('id', cardId)
    if (!error) setCards((prev) => prev.filter((c) => c.id !== cardId))
    return { error: error?.message ?? null }
  }

  async function reorderCards(reorderedCards: Card[]) {
    setCards(reorderedCards)
    const updates = reorderedCards.map((c, i) => ({
      id: c.id,
      deck_id: c.deck_id,
      front_text: c.front_text,
      back_text: c.back_text,
      sort_order: i,
    }))
    await supabase.from('cards').upsert(updates)
  }

  return { cards, loading, fetchCards, addCard, updateCard, deleteCard, reorderCards, uploadImage, deleteImage }
}
