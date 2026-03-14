import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Deck, Category, Difficulty } from '../lib/types'
import { useAuth } from './useAuth'

export function useDecks() {
  const { user } = useAuth()
  const [decks, setDecks] = useState<Deck[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDecks = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data, error } = await supabase
      .from('decks')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false })
    if (error) setError(error.message)
    else setDecks(data ?? [])
    setLoading(false)
  }, [user])

  useEffect(() => {
    fetchDecks()
  }, [fetchDecks])

  async function createDeck(deck: {
    title: string
    description: string | null
    category: Category
    difficulty: Difficulty
    is_public: boolean
  }) {
    if (!user) return { data: null, error: 'Not authenticated' }
    const { data, error } = await supabase
      .from('decks')
      .insert({ ...deck, user_id: user.id, cloned_from: null })
      .select()
      .single()
    if (!error && data) setDecks((prev) => [data, ...prev])
    return { data, error: error?.message ?? null }
  }

  async function updateDeck(id: string, updates: Partial<Pick<Deck, 'title' | 'description' | 'category' | 'difficulty' | 'is_public'>>) {
    const { error } = await supabase
      .from('decks')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
    if (!error) {
      setDecks((prev) =>
        prev.map((d) => (d.id === id ? { ...d, ...updates } : d)),
      )
    }
    return { error: error?.message ?? null }
  }

  async function deleteDeck(id: string) {
    const { error } = await supabase.from('decks').delete().eq('id', id)
    if (!error) setDecks((prev) => prev.filter((d) => d.id !== id))
    return { error: error?.message ?? null }
  }

  async function cloneDeck(deckId: string) {
    if (!user) return { data: null, error: 'Not authenticated' }

    const { data: sourceDeck } = await supabase
      .from('decks')
      .select('*')
      .eq('id', deckId)
      .single()
    if (!sourceDeck) return { data: null, error: 'Deck not found' }

    const { data: newDeck, error: deckError } = await supabase
      .from('decks')
      .insert({
        user_id: user.id,
        title: sourceDeck.title,
        description: sourceDeck.description,
        category: sourceDeck.category,
        difficulty: sourceDeck.difficulty,
        is_public: false,
        cloned_from: deckId,
      })
      .select()
      .single()
    if (deckError || !newDeck) return { data: null, error: deckError?.message ?? 'Failed to clone' }

    const { data: sourceCards } = await supabase
      .from('cards')
      .select('*')
      .eq('deck_id', deckId)
      .order('sort_order')
    if (sourceCards && sourceCards.length > 0) {
      const newCards = sourceCards.map((c) => ({
        deck_id: newDeck.id,
        front_text: c.front_text,
        front_subtext: c.front_subtext,
        back_text: c.back_text,
        back_subtext: c.back_subtext,
        sort_order: c.sort_order,
      }))
      await supabase.from('cards').insert(newCards)
    }

    setDecks((prev) => [newDeck, ...prev])
    return { data: newDeck, error: null }
  }

  return { decks, loading, error, fetchDecks, createDeck, updateDeck, deleteDeck, cloneDeck }
}

export function usePublicDecks(category?: Category, difficulty?: Difficulty) {
  const [decks, setDecks] = useState<(Deck & { profiles: { username: string } | null })[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetch() {
      setLoading(true)
      let query = supabase
        .from('decks')
        .select('*, profiles(username)')
        .eq('is_public', true)
        .order('created_at', { ascending: false })

      if (category) query = query.eq('category', category)
      if (difficulty) query = query.eq('difficulty', difficulty)

      const { data } = await query
      setDecks((data as typeof decks) ?? [])
      setLoading(false)
    }
    fetch()
  }, [category, difficulty])

  return { decks, loading }
}

export function useDeck(id: string | undefined) {
  const [deck, setDeck] = useState<Deck | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    supabase
      .from('decks')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        setDeck(data)
        setLoading(false)
      })
  }, [id])

  return { deck, loading, setDeck }
}
